from pathlib import Path
import sys


EXPECTED_LABS = [
    "labs/01-dom-basics",
    "labs/02-dom-select-and-update",
    "labs/03-events",
    "labs/04-forms-and-validation",
    "labs/05-local-storage",
    "labs/06-mini-app",
]

REQUIRED_FILES = ["index.html", "style.css", "script.js", "README.md"]


def main() -> int:
    root = Path(".")
    failures = []

    for lab in EXPECTED_LABS:
        lab_path = root / lab
        if not lab_path.exists():
            failures.append(f"Missing lab folder: {lab}")
            continue
        for name in REQUIRED_FILES:
            file_path = lab_path / name
            if not file_path.exists():
                failures.append(f"Missing file: {lab}/{name}")

    if failures:
        print("verify_labs.py: FAIL")
        for failure in failures:
            print(failure)
        return 1

    print("verify_labs.py: PASS")
    print(f"Verified {len(EXPECTED_LABS)} labs.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
