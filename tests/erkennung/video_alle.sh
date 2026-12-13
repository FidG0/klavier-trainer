#!/bin/sh
# Alle Testvideos messen: sh tests/erkennung/video_alle.sh <testsatz-ordner> [modus] [ktvideo.js]
D=${1:-/tmp/kt-erk-set}; M=${2:-browser}; K=${3:-ktvideo.js}
HIER=$(dirname "$0")
ls "$D"/*__video-*.mp4 | xargs -P 4 -I{} sh -c 'f="{}"; id=$(basename "$f" | sed "s/__video-.*//"); node "'"$HIER"'/video_messen.js" "$f" "'"$D"'/$id.json" "'"$M"'" "'"$K"'"'
