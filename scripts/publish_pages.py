"""Publish a committed Yellow Rain snapshot and its Pages build in one push."""
import os
from pathlib import Path
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory

REPO = "https://github.com/Pannic17/GD-YellowRain.git"
ROOT = Path.cwd()


def git(*args, cwd=ROOT, env=None):
    return subprocess.check_output(
        ["git", *args], cwd=cwd, env=env, encoding="utf-8"
    ).strip()


def publish():
    if git("branch", "--show-current") != "main":
        print("Pages: only main is published.")
        return
    if git("remote", "get-url", "--push", "--all", "origin") != REPO or git("remote", "get-url", "origin") != REPO:
        raise RuntimeError("Unexpected remote. Check origin before publishing.")
    sha = git("rev-parse", "HEAD")
    git_dir = Path(git("rev-parse", "--absolute-git-dir"))
    npm = shutil.which("npm.cmd" if os.name == "nt" else "npm")
    if not npm:
        raise RuntimeError("Node.js and npm are required.")

    with TemporaryDirectory(prefix="yellowrain-pages-") as temp:
        # Export exactly HEAD, even if another file is modified during the build.
        base = Path(temp).resolve()
        source = base / "site"
        source.mkdir()
        snapshot = dict(os.environ, GIT_INDEX_FILE=str(base / "source.index"))
        git("read-tree", sha, env=snapshot)
        git("checkout-index", "--all", "--prefix=" + source.as_posix() + "/", env=snapshot)
        print(f"Pages: building main {sha[:12]} in isolation.", flush=True)
        subprocess.run([npm, "ci", "--prefer-offline", "--no-audit", "--no-fund"], cwd=source, check=True)
        subprocess.run([npm, "run", "build"], cwd=source, check=True)
        subprocess.run([sys.executable, "scripts/verify-document-sources.py"], cwd=source, check=True)
        dist = source / "dist"
        if dist.is_symlink() or dist.resolve() != source / "dist" or (dist / ".git").exists():
            raise RuntimeError("Unexpected output directory.")
        for file in ["index.html", "LICENSE.txt", "THIRD_PARTY_NOTICES.txt"]:
            if not (dist / file).stat().st_size:
                raise RuntimeError("Missing or empty file: " + file)
        if (source / "LICENSE").read_bytes() != (dist / "LICENSE.txt").read_bytes():
            raise RuntimeError("Published license differs from LICENSE.")
        (dist / "revision.txt").write_bytes((sha + "\n").encode("ascii"))

        # Use a separate index. No branch switches, recursive hooks or force pushes.
        git("fetch", "--no-write-fetch-head", "--no-tags", "origin",
            "refs/heads/gh-pages:refs/remotes/origin/gh-pages")
        parent = git("rev-parse", "refs/remotes/origin/gh-pages")
        output = dict(os.environ, GIT_INDEX_FILE=str(base / "pages.index"),
                      GIT_DIR=str(git_dir), GIT_WORK_TREE=str(dist))
        git("read-tree", "--empty", cwd=dist, env=output)
        git("-c", "core.autocrlf=false", "add", "-f", "-A", "--", ".", cwd=dist, env=output)
        tree = git("write-tree", cwd=dist, env=output)
        release = parent
        if tree != git("rev-parse", parent + "^{tree}"):
            release = git("commit-tree", tree, "-p", parent, "-m", "Publish Yellow Rain archive from " + sha[:12])
        if git("rev-parse", "refs/heads/main") != sha:
            raise RuntimeError("Main changed during the build. Use the latest commit.")
        git("push", "--atomic", "origin", sha + ":refs/heads/main", release + ":refs/heads/gh-pages")
        print(f"Pages: pushed main {sha[:12]} and gh-pages {release[:12]}.")
        print("Verify deployment at https://pannic17.github.io/GD-YellowRain/revision.txt")


if __name__ == "__main__":
    try:
        publish()
    except (OSError, RuntimeError, subprocess.CalledProcessError) as error:
        print(f"Pages publication failed: {error}", file=sys.stderr)
        print("The local commit is retained. Retry with python scripts/publish_pages.py.", file=sys.stderr)
        sys.exit(1)
