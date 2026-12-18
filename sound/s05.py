"""S05 Steve enquiries. Cues follow T in src/Scene5.tsx."""
from sfx import *
m = Mix(208, seed=15)
place_pans(m, [(0, 16), (190, 206)])
land(m, 14, -0.2)
m.add(clip('Paper_Falling_Off_Desk_1', 0.58, 0.45), 18, -31, pan=0.3)
m.add(typed(m, 40), 22, -38, pan=0.3)
m.add(typed(m, 14), 26, -37)
place_word(m, 'Expert dev', 40, 12, 1.0)
m.add(curve_whoosh(m, 14, 10), 66, -25)
m.add(clip('Paper_Falling_Off_Desk_1', 0.58, 0.5), 78, -30)
m.add(phone_tap(m), 112, -29)
m.add(ui_ping(m, 1180), 118, -35)
for i, s in enumerate([124, 134, 142, 150, 157, 163]):
    m.add(ui_ping(m, 1200 + i * 60), s, -36, pan=0.35)
    m.add(swish(m, 6), s - 2, -34, pan=0.4)
m.add(ratchet(m, 60, 12), 126, -36)
place_focus(m, [60])
m.write('sound/S05_sound.wav'); print('ok')
