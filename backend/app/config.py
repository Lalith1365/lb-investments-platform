import os


class Settings:
    database_url: str = os.getenv("DATABASE_URL", "sqlite:///./lb_investments.db")
    secret_key: str = os.getenv("SECRET_KEY", "dev-only-secret-change-me-in-production-0000")
    algorithm: str = "HS256"
    access_token_expire_minutes: int = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "60"))
    cors_origins: list[str] = os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")


settings = Settings()
