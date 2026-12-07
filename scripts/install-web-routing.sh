#!/bin/sh
# Run on the web host, using the existing deployment user's permissions.
# Refuse to overwrite site configuration maintained outside this repository.
set -eu
candidate=${1:?routing candidate is required}
document_root=${2:?document root is required}
target="$document_root/.htaccess"
temporary="$document_root/.bkg-routing.$$"
trap 'rm -f "$candidate" "$temporary"' EXIT HUP INT TERM
test -f "$candidate"
test -d "$document_root"
if test -e "$target" || test -L "$target"; then
  if test ! -L "$target" && cmp -s "$candidate" "$target"; then
    echo 'Website routing is already installed.'
    exit 0
  fi
  echo 'Existing .htaccess differs; preserve it and review before deploying routing.' >&2
  exit 1
fi
install -m 644 "$candidate" "$temporary"
# A hard link creates the destination atomically and cannot replace a file
# created by another administrator between the check and installation.
ln "$temporary" "$target"
echo 'Installed website routing without replacing existing configuration.'
