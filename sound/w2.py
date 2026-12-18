"""W02 Round trip. Cues follow T in src/W2.tsx."""
from sfx import *
m = Mix(272, seed=32)
place_pans(m, [(0, 16), (254, 270)])
place_word(m, 'Round trip', 18, 12, 1.0)
land(m, 24, -0.2, -28)
m.add(clip('Paper_Falling_Off_Desk_1', 0.58, 0.45), 46, -30, pan=0.3)
m.add(typed(m, 20), 48, -38, pan=0.3)
for s in [60, 150, 235]: m.add(pencil(m, 16), s, -28)
m.add(clip('Paper_Falling_Off_Desk_1', 0.58, 0.45), 137, -30, pan=-0.3)
m.add(ui_ping(m, 1250), 153, -36, pan=-0.3)
m.add(typed(m, 18), 240, -37)
place_focus(m, [110])
m.write('sound/W2_sound.wav'); print('ok')
