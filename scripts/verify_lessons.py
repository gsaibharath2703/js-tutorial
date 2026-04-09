from pathlib import Path
import sys


EXPECTED_LESSONS = [
    "lessons/01-intro-and-running-js.js",
    "lessons/02-attaching-javascript.js",
    "lessons/03-variables-declaration-and-assignment.js",
    "lessons/04-data-types-primitives.js",
    "lessons/05-objects-and-arrays-overview.js",
    "lessons/06-type-conversion-and-operators.js",
    "lessons/07-conditionals-and-truthy-falsy.js",
    "lessons/08-loops.js",
    "lessons/09-functions-basics.js",
    "lessons/10-function-expressions-and-arrow-functions.js",
    "lessons/11-callbacks-and-higher-order-functions.js",
    "lessons/12-returning-functions-and-closures.js",
    "lessons/13-timer-functions.js",
    "lessons/14-arrays-basics.js",
    "lessons/15-array-iteration-and-higher-order-methods.js",
    "lessons/16-objects-basics.js",
    "lessons/17-object-copying-and-object-methods.js",
    "lessons/18-dom-introduction.js",
    "lessons/19-dom-selection-and-content-updates.js",
    "lessons/20-dom-styling-and-structure-updates.js",
    "lessons/21-events-basics.js",
    "lessons/22-forms-and-validation.js",
    "lessons/23-browser-object-model.js",
    "lessons/24-date-library.js",
    "lessons/25-local-storage.js",
    "lessons/26-object-oriented-javascript.js",
    "lessons/27-asynchronous-javascript.js",
    "lessons/28-es6-core-features.js",
    "lessons/29-es6-destructuring-and-spread.js",
    "lessons/30-misc-tools-and-debugging.js",
    "lessons/31-advanced-javascript-concepts.js",
    "lessons/32-mini-project-thinking-in-javascript.js",
]

REQUIRED_MARKERS = [
    "// Goal:",
    "// Common mistake:",
    "// Practice:",
    "W3Schools",
]


def main() -> int:
    root = Path(".")
    expected = set(EXPECTED_LESSONS)
    actual = {str(path) for path in sorted(root.glob("lessons/*.js"))}
    failures = []

    missing = sorted(expected - actual)
    extra = sorted(actual - expected)

    if missing:
        failures.append("Missing lessons:")
        failures.extend(f"  - {item}" for item in missing)

    if extra:
        failures.append("Unexpected lessons:")
        failures.extend(f"  - {item}" for item in extra)

    for lesson in EXPECTED_LESSONS:
        path = root / lesson
        if not path.exists():
            continue
        text = path.read_text()
        for marker in REQUIRED_MARKERS:
            if marker not in text:
                failures.append(f"{lesson} missing marker: {marker}")

    if failures:
        print("verify_lessons.py: FAIL")
        for failure in failures:
            print(failure)
        return 1

    print("verify_lessons.py: PASS")
    print(f"Verified {len(EXPECTED_LESSONS)} lessons.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
