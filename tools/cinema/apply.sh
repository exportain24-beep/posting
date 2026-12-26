#!/usr/bin/env bash
# Adds the cinema pass (lit surfaces, smooth entrances, depth) to a 9:16 project. Run once after new_project.sh, before build.sh.
# Usage: bash tools/cinema/apply.sh <project_dir> <prefix>
set -e; H="$(cd "$(dirname "$0")" && pwd)"
sed "s/PFX_/$2_/g" "$H/zz_cinema.js" > "$1/js/zz_cinema.js"; echo "cinema pass added to $1"
