#!/bin/bash
# render each scene, mux its sound, name it for delivery
cd "$(dirname "$0")/.."
for pair in "S01-VideoAdLeads S01_Video_Ad_Leads s01" "S02-GoesNowhere S02_Goes_Nowhere s02" "S03-PaulAds S03_Paul_Ads s03" "S04-NathanDesign S04_Nathan_Design s04" "S05-SteveEnquiries S05_Steve_Enquiries s05" "S06-CustomApp S06_Custom_App s06"; do
  set -- $pair
  [ -f "out/${2}_v1.mp4" ] && continue
  if ./scripts/render.sh $1 ${2}_video; then
    S=$(echo $3 | tr a-z A-Z)
    ./scripts/mux.sh out/${2}_video.mp4 sound/${S}_sound.wav ${2}_v1 && echo "DONE $2 $(date +%T)"
  else echo "FAIL $2"; fi
done
echo ALLDONE
