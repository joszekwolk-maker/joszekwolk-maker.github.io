#!/bin/sh
# Run before every commit: sh stamp.sh
# Adds a fingerprint to each css, js and picture link, so browsers never mix old files with a new page.
cd "$(dirname "$0")" || exit 1
for page in *.html demo/*.html; do
  for link in $(grep -oE '(\.\./|/)?assets/[A-Za-z0-9_/.-]+\.(css|js|jpg|png|svg|webp)' "$page" | sort -u); do
    file="${link#../}"; file="${file#/}"
    [ -f "$file" ] || continue
    mark=$(tr -d '\r' < "$file" | cksum | cut -d' ' -f1)
    sed -i -E "s#\"$link(\?v=[0-9]+)?\"#\"$link?v=$mark\"#g" "$page"
  done
done
