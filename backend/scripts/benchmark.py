"""Measure average response time of the listing endpoint against a running server.

Start the API first:  uvicorn app.main:app
Then run:             python scripts/benchmark.py --runs 200
"""
import argparse
import statistics
import time

import httpx

QUERIES = [
    {},
    {"q": "tech"},
    {"sector": ["FinTech", "EdTech"]},
    {"location": "Hyderabad", "sort_by": "funding-high"},
    {"min_raised": 5_000_000, "max_raised": 40_000_000, "page": 2},
]


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--base-url", default="http://127.0.0.1:8000")
    parser.add_argument("--runs", type=int, default=200)
    args = parser.parse_args()

    timings = []
    with httpx.Client(base_url=args.base_url) as client:
        for i in range(args.runs):
            params = QUERIES[i % len(QUERIES)]
            start = time.perf_counter()
            res = client.get("/startups", params=params)
            timings.append((time.perf_counter() - start) * 1000)
            res.raise_for_status()

    timings.sort()
    p95 = timings[int(len(timings) * 0.95) - 1]
    print(f"Requests: {len(timings)}")
    print(f"Average:  {statistics.mean(timings):.1f} ms")
    print(f"Median:   {statistics.median(timings):.1f} ms")
    print(f"p95:      {p95:.1f} ms")


if __name__ == "__main__":
    main()
