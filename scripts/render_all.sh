#!/bin/bash
# Render every scene one at a time, mux with its sound, and keep going if one fails.
# usage: render_all.sh [scene codes...]   e.g. render_all.sh S03 S01   (default: all seven)
cd "$(dirname "$0")/.."
declare -A COMP=([S01]="S01-TwoCompanies" [S02]="S02-QuoteForm" [S03]="S03-SiteMeeting" [S04]="S04-POApproval" [S05]="S05-ShortMidPour" [S06]="S06-MoreWork-Inbox" [S07]="S07-Agent-Automations")
declare -A NAME=([S01]="S01_Two_Perth_Companies_v3" [S02]="S02_Quote_Form_9pm_v3" [S03]="S03_Site_Meeting_Proposal_v5" [S04]="S04_PO_One_Tap_Approval_v3" [S05]="S05_Short_Mid_Pour_v3" [S06]="S06_More_Work_Dave_Inbox_v3" [S07]="S07_Agent_Automations_Monday_Numbers_v3")
scenes=("$@")
[ ${#scenes[@]} -eq 0 ] && scenes=(S03 S01 S02 S04 S05 S06 S07)
for s in "${scenes[@]}"; do
  start=$(date +%s)
  n=${s:1}
  python3 sound/s${n,,}.py >/dev/null || { echo "FAIL sound $s"; continue; }
  rm -f out/${s}_video.mp4
  if ./scripts/render.sh ${COMP[$s]} ${s}_video && [ -f out/${s}_video.mp4 ]; then
    ./scripts/mux.sh out/${s}_video.mp4 sound/${s}_sound.wav ${NAME[$s]} && echo "DONE ${NAME[$s]} $(( $(date +%s) - start ))s"
  else
    echo "FAIL render $s $(( $(date +%s) - start ))s"
  fi
done
echo ALLDONE
