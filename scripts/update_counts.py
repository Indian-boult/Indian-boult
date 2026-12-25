"""Refresh the merged PR counts in the README table and keep the rows sorted by count."""

import json
import re
import subprocess
import sys
from collections import Counter
from pathlib import Path
from urllib.parse import unquote_plus

USER = "Indian-boult"
README = Path(__file__).resolve().parent.parent / "README.md"
HEADER = "|---|:---:|---|"
ROW = re.compile(r"^(\| .*?\]\((https://github\.com/[^)]+)\) \| )(\d+)( \| .* \|)$")
QUERY = """
query($q: String!, $endCursor: String) {
  search(query: $q, type: ISSUE, first: 100, after: $endCursor) {
    issueCount
    pageInfo { hasNextPage endCursor }
    nodes { ... on PullRequest { repository { nameWithOwner } } }
  }
}
"""


def merged_by_repo():
    out = subprocess.run(
        ["gh", "api", "graphql", "--paginate", "--slurp", "-f", f"query={QUERY}",
         "-f", f"q=is:pr author:{USER} is:merged is:public -user:{USER}"],
        check=True, capture_output=True, text=True,
    ).stdout
    pages = [page["data"]["search"] for page in json.loads(out)]
    repos = [n["repository"]["nameWithOwner"].lower() for page in pages for n in page["nodes"]]
    # A short answer from the search API must not lower the counts on the page.
    if len(repos) != pages[0]["issueCount"]:
        sys.exit(f"search returned {len(repos)} of {pages[0]['issueCount']} PRs, README not changed")
    return Counter(repos)


def count_for(url, repos):
    org = re.search(r"org:([\w.-]+)", unquote_plus(url))
    if org:
        prefix = org.group(1).lower() + "/"
        names = [name for name in repos if name.startswith(prefix)]
    else:
        names = ["/".join(url.split("/")[3:5]).lower()]
    return sum(repos.get(name, 0) for name in names), names


def main():
    repos = merged_by_repo()
    lines = README.read_text().split("\n")
    start = lines.index(HEADER) + 1
    end = start
    while lines[end].startswith("|"):
        end += 1

    rows, covered = [], set()
    for line in lines[start:end]:
        match = ROW.match(line)
        if not match:
            sys.exit(f"cannot read this table row: {line[:120]}")
        count, names = count_for(match.group(2), repos)
        covered.update(names)
        if count < int(match.group(3)):
            sys.exit(f"count fell from {match.group(3)} to {count}, README not changed: {match.group(2)}")
        rows.append((count, f"{match.group(1)}{count}{match.group(4)}"))

    rows.sort(key=lambda row: -row[0])
    lines[start:end] = [row for _, row in rows]
    README.write_text("\n".join(lines))

    for name in sorted(set(repos) - covered):
        print(f"no table row for {name} ({repos[name]} merged)")


if __name__ == "__main__":
    main()
