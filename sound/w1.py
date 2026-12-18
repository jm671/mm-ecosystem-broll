"""W01 Reprompting. Cues follow T in src/W1.tsx."""
from sfx import *
m = Mix(250, seed=31)
place_pans(m, [(0, 16), (232, 248)])
land(m, 14, 0.0)
m.add(typed(m, 14), 22, -37)
place_word(m, 'Looks great', 38, 12, 1.0)
m.add(curve_whoosh(m, 14, 10), 66, -25)
m.add(scribble(m, 10), 90, -27)
land(m, 110, 0.3, -29)
for i, s in enumerate([112, 128, 144, 160, 176, 192]):
    m.add(glass_tap(m), s - 3, -36, pan=0.3); m.add(ui_ping(m, 1100 + i * 50), s, -36, pan=0.3)
place_real_stamp(m, 216, 0.0)
place_focus(m, [150])
m.write('sound/W1_sound.wav'); print('ok')
