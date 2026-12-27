"""E-Piano-Klang als Prüfklavier für mitspielen.js und warten.js (26.12.2026).
Erfundener Tastenklang aus hoer_ki.py (keyboard), als Proben <Midi>_1.f32 (Mono, 48 kHz) in einen Ordner geschrieben.
  python3 tests/mitspielen/epiano_bank.py <zielordner> [keim]      danach: KT_KLAVIER=<zielordner> node tests/mitspielen/mitspielen.js
Jeder Keim gibt einen anderen Klang (FM oder Teiltöne, mit und ohne Glocke). Die Hör-KI hat Klänge dieser Art gelernt, aber nicht mit diesen Keimen:
zum Prüfen Keime ab 9000 nehmen. Kein echtes E-Piano, nur ein Hinweis. Braucht numpy und torch (hoer_ki.py lädt es)."""
import sys, os
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hoer_ki as H  # noqa: E402

ziel = sys.argv[1]; keim = int(sys.argv[2]) if len(sys.argv) > 2 else 9001
os.makedirs(ziel, exist_ok=True)
d = H.keyboard(np.random.default_rng(keim))[1]
g = max(float(np.abs(x).max()) for x in d.values())
for p, x in d.items(): (x / g * 0.7).astype(np.float32).tofile(os.path.join(ziel, '%d_1.f32' % p))
print(len(d), 'Proben in', ziel, 'Keim', keim)
