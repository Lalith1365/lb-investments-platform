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
    with httpx.Client(base_url=args.base_url, timeout=30.0) as client:
        for i in range(args.runs):
            params = QUERIES[i % len(QUERIES)]
            start = time.perf_counter()
            try:
                res = client.get("/startups", params=params)
                res.raise_for_status()
                timings.append((time.perf_counter() - start) * 1000)
            except httpx.HTTPError as exc:
                print(f"Request {i + 1} failed: {type(exc).__name__}")

    print(f"Total requests: {args.runs}")
    print(f"Successful requests: {len(timings)}")
    print(f"Failed requests: {args.runs - len(timings)}")
    print(f"Success rate: {len(timings) / args.runs * 100:.2f}%")

    if not timings:
        print("No successful requests to analyse.")
        return

    timings.sort()
    p95 = statistics.quantiles(timings, n=100, method="inclusive")[94] if len(timings) > 1 else timings[0]

    print(f"Average: {statistics.mean(timings):.1f} ms")
    print(f"Median: {statistics.median(timings):.1f} ms")
    print(f"p95: {p95:.1f} ms")

if __name__ == "__main__":
    main()
