"""S06 Custom app. Cues follow T in src/Scene6.tsx."""
from sfx import *
m = Mix(116, seed=16)
place_pans(m, [(0, 16), (98, 114)])
for s in [8, 12, 16, 20, 24, 28]:
    m.add(clip('Paper_Falling_Off_Desk_1', 0.58, 0.3), s, -34, pan=m.u(-0.4, 0.4))
m.add(swish(m, 10), 40, -26)
land(m, 44, 0.0, -26)
for i in range(6): m.add(glass_tap(m), 50 + i * 3, -36, pan=0.1)
place_word(m, 'Sorted.', 66, 10, 1.2)
m.add(typed(m, 12), 56, -37)
place_focus(m, [80])
m.write('sound/S06_sound.wav'); print('ok')
