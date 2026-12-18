#!/bin/bash
# v2: content plates at CONTENT_SCALE so all type sits inside the text-safe guides
cd "$(dirname "$0")/.."
for pair in "HL01-FrontEnd HL01_Front_End_Your_Way hl1" "HL02-Messenger HL02_Claude_The_Messenger hl2" "HL03-TooComplex HL03_Too_Complex_Built hl3" "W01-Reprompting W01_Stuck_Reprompting w1" "W02-RoundTrip W02_Round_Trip w2" "W03-TweaksLast W03_Tweaks_Last w3" "S01-VideoAdLeads S01_Video_Ad_Leads s01" "S02-GoesNowhere S02_Goes_Nowhere s02" "S03-PaulAds S03_Paul_Ads s03" "S04-NathanDesign S04_Nathan_Design s04" "S05-SteveEnquiries S05_Steve_Enquiries s05" "S06-CustomApp S06_Custom_App s06"; do
  set -- $pair
  [ -f "out/${2}_v2.mp4" ] && continue
  if ./scripts/render.sh $1 ${2}_video; then
    S=$(echo $3 | tr a-z A-Z)
    ./scripts/mux.sh out/${2}_video.mp4 sound/${S}_sound.wav ${2}_v2 && echo "DONE $2 $(date +%T)"
  else echo "FAIL $2"; fi
done
echo ALLDONE
