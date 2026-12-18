"""HL03 Too complex. Cues follow T in src/HL3.tsx."""
from sfx import *
m = Mix(145, seed=23)
place_pans(m, [(0, 16), (127, 143)])
m.add(clip('Paper_Falling_Off_Desk_1', 0.58, 0.5), 14, -30)
place_word(m, 'Too complex?', 20, 12, 1.0)
place_real_stamp(m, 40, -0.1)
m.add(scribble(m, 8), 78, -26)
place_real_stamp(m, 102, 0.1)
place_focus(m, [60])
m.write('sound/HL3_sound.wav'); print('ok')
