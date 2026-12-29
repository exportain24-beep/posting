#!/usr/bin/env bash
# Adds the cinema pass (lit surfaces, smooth entrances, depth), the people rig, the real places and the close-ups to a 9:16 project. Run once after new_project.sh, before build.sh.
# Usage: bash tools/cinema/apply.sh <project_dir> <prefix>
set -e; H="$(cd "$(dirname "$0")" && pwd)"
cp "$H/za_people.js" "$1/js/za_people.js"   # living people: human() / humanUpd()
cp "$H/zb_places.js" "$1/js/zb_places.js"   # real places: place()
cp "$H/zc_closeups.js" "$1/js/zc_closeups.js" # close-ups: closeup() / closeUpd()
sed "s/PFX_/$2_/g" "$H/zz_cinema.js" > "$1/js/zz_cinema.js"; echo "cinema pass added to $1"
