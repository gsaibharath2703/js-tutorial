from pathlib import Path
import sys


def main() -> int:
    root = Path(".")
    failures = []

    readme = root / "README.md"
    refs_index = root / "references/w3schools-index.md"
    lesson_map = root / "references/lesson-map.md"

    if not readme.exists():
        failures.append("Missing README.md")
    else:
        text = readme.read_text()
        if "lessons/" not in text:
            failures.append("README.md does not mention lessons/")
        if "labs/" not in text:
            failures.append("README.md does not mention labs/")

    if not refs_index.exists():
        failures.append("Missing references/w3schools-index.md")

    if not lesson_map.exists():
        failures.append("Missing references/lesson-map.md")

    if failures:
        print("verify_course_links.py: FAIL")
        for failure in failures:
            print(failure)
        return 1

    print("verify_course_links.py: PASS")
    return 0


if __name__ == "__main__":
    sys.exit(main())
