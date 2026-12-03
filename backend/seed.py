"""Fill the database with demo data: 1 admin, 1 investor, 1 startup owner and 50 startups.

Usage:  python seed.py          (skips if data already exists)
        python seed.py --reset  (drops and recreates all tables first)
"""
import random
import sys

from app import models
from app.constants import SECTORS
from app.database import Base, SessionLocal, engine
from app.security import hash_password

STARTUP_COUNT = 50
random.seed(42)

PREFIXES = ["Nova", "Apex", "Zen", "Bright", "Quantum", "Urban", "Green", "Swift", "Pixel", "Terra",
            "Vertex", "Orbit", "Lumen", "Pulse", "Atlas", "Cobalt", "Ember", "Fable", "Helix", "Indigo"]
SUFFIXES = ["Labs", "Works", "Systems", "Technologies", "Solutions", "Ventures", "Dynamics", "Robotics", "Networks", "Studios"]
CITIES = ["Hyderabad", "Bangalore", "Mumbai", "Delhi", "Chennai", "Pune", "Kolkata", "Ahmedabad"]
FIRST = ["Aarav", "Priya", "Rohan", "Neha", "Vikram", "Ananya", "Karthik", "Meera", "Arjun", "Sneha", "Rahul", "Divya"]
LAST = ["Sharma", "Reddy", "Patel", "Singh", "Iyer", "Gupta", "Nair", "Rao", "Mehta", "Das"]
BLURBS = {
    "EdTech": "Personalised learning tools that help students and teachers work faster.",
    "FinTech": "Digital financial services that make payments and credit simpler.",
    "HealthTech": "Healthcare technology that improves access and patient outcomes.",
    "AI & ML": "Applied machine learning products that optimise business operations.",
    "SaaS": "Subscription software that streamlines workflows for growing companies.",
    "E-commerce": "Online marketplace tools that help small brands sell more.",
    "Food & Beverage": "Consumer food brands built around quality ingredients and fresh supply chains.",
    "Entertainment": "Media and gaming products for a fast growing audience.",
    "Defense Tech": "Security and defense technology for modern challenges.",
    "Clean Energy": "Renewable energy and storage solutions for homes and industry.",
    "Logistics": "Supply chain and delivery platforms that cut cost and transit time.",
    "Real Estate": "Property technology that makes buying, renting and managing easier.",
}


def run(reset: bool) -> None:
    if reset:
        Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        if db.query(models.Startup).count():
            print("Database already has startups. Use --reset to recreate.")
            return

        admin = models.User(name="Admin", email="admin@lbinvestments.dev", hashed_password=hash_password("Admin@12345"), role="admin")
        investor = models.User(name="Demo Investor", email="investor@lbinvestments.dev", hashed_password=hash_password("Investor@123"), role="investor")
        owner = models.User(name="Demo Founder", email="founder@lbinvestments.dev", hashed_password=hash_password("Founder@123"), role="startup")
        db.add_all([admin, investor, owner])
        db.flush()

        used = set()
        for i in range(STARTUP_COUNT):
            while True:
                name = f"{random.choice(PREFIXES)} {random.choice(SUFFIXES)}"
                if name not in used:
                    used.add(name)
                    break
            sector = SECTORS[i % len(SECTORS)]
            goal = random.choice([20, 30, 40, 50, 75, 100]) * 1_000_000
            raised = int(goal * random.uniform(0.1, 0.8) // 100_000 * 100_000)
            startup = models.Startup(
                name=name, sector=sector, description=BLURBS[sector], location=random.choice(CITIES),
                founded_year=random.randint(2015, 2024), raised=raised, goal=goal,
                website=f"https://example.com/{name.lower().replace(' ', '-')}",
                featured=i < 6, owner_id=owner.id if i == 0 else None,
            )
            startup.team = [
                models.TeamMember(name=f"{random.choice(FIRST)} {random.choice(LAST)}", role="CEO"),
                models.TeamMember(name=f"{random.choice(FIRST)} {random.choice(LAST)}", role="CTO"),
            ]
            db.add(startup)
        db.commit()
        print(f"Seeded {STARTUP_COUNT} startups and 3 demo users.")
        print("Logins: admin@lbinvestments.dev / Admin@12345, investor@lbinvestments.dev / Investor@123, founder@lbinvestments.dev / Founder@123")
    finally:
        db.close()


if __name__ == "__main__":
    run(reset="--reset" in sys.argv)
