#!/usr/bin/env bash
# Build the site into _site/ the way GitHub Pages does, then check it.
set -euo pipefail
cd "$(dirname "$0")/../.."
export BUNDLE_GEMFILE="$PWD/code/studio/Gemfile" PAGES_REPO_NWO=otakar-smrz/otakar-smrz.github.io LANG=C.UTF-8
bundle check >/dev/null 2>&1 || bundle install --jobs 8 --quiet
bundle exec jekyll build --quiet
node code/studio/check.mjs
