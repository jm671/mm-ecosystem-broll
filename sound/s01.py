"""S01 Video ad leads. Cues follow T in src/Scene1.tsx."""
from sfx import *
m = Mix(266, seed=11)
place_pans(m, [(0, 16), (248, 264)])
land(m, 14, 0.0)
place_word(m, 'Video works', 22, 12, 1.0)
for i, s in enumerate([44, 58, 72, 86, 100]):
    m.add(clip('Paper_Falling_Off_Desk_1', 0.58, 0.35), s, -33, pan=m.u(-0.4, 0.4))
    m.add(ui_ping(m, 1180 + i * 40), s + 2, -38)
m.add(ratchet(m, 94, 12), 46, -36)
m.add(curve_whoosh(m, 14, 10), 142, -25)
for s in [150, 160, 170]: land(m, s, m.u(-0.3, 0.3), -29)
place_word(m, 'Heavy lifting', 196, 14, 1.2)
m.add(crunch(m), 226, -24)
m.add(pencil(m, 6), 229, -30)
m.add(typed(m, 12), 172, -37)
place_focus(m, [126])
m.write('sound/S01_sound.wav'); print('ok')
