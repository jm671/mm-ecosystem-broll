#!/bin/bash
cd "$(dirname "$0")/.."
for pair in "HL01-FrontEnd HL01_Front_End_Your_Way HL1" "HL02-Messenger HL02_Claude_The_Messenger HL2" "HL03-TooComplex HL03_Too_Complex_Built HL3" "W01-Reprompting W01_Stuck_Reprompting W1" "W02-RoundTrip W02_Round_Trip W2" "W03-TweaksLast W03_Tweaks_Last W3"; do
  set -- $pair
  [ -f "out/${2}_v1.mp4" ] && continue
  if ./scripts/render.sh $1 ${2}_video; then
    ./scripts/mux.sh out/${2}_video.mp4 sound/${3}_sound.wav ${2}_v1 && echo "DONE $2 $(date +%T)"
  else echo "FAIL $2"; fi
done
echo ALLDONE
