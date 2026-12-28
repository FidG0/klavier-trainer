"""Gewichte der genauen Ton-KI für die App packen (28.12.2026).

Quelle: Transkun V2 (Yujia Yan, Frank Cwitkowitz, Zhiyao Duan), MIT-Lizenz, Paket transkun 2.0.1 von PyPI, Datei transkun/pretrained/2.0.pt.
Aufruf:  python3 src/ohr/gewichte.py <2.0.pt> klavier-ohr.bin        (braucht torch und numpy)
Matrizen werden auf ganze Zahlen mit 10 Bit gerundet (-511 bis 511), mit einem Faktor je Spalte. Aus 56 MB werden 17 MB, die Töne bleiben gleich.
Mit 8 Bit (14 MB) kamen an zwei echten Aufnahmen 24 und 26 falsche Töne dazu, deshalb nicht.
Aufbau der Datei: Länge des Kopfs (4 Bytes), Kopf als JSON {m: [[Zeilen, Spalten] oder [Länge] ...], nf}, Kommazahlen, dann alle ganzen Zahlen
hintereinander plus 512, je vier in fünf Bytes (niedrigste Stelle zuerst).
Die Reihenfolge muss zu den Nummern in ohr.c passen."""
import json, sys
import numpy as np, torch

c = torch.load(sys.argv[1], map_location='cpu', weights_only=False)
s = {k: v.float().numpy() for k, v in c.get('best_state_dict', c['state_dict']).items()}
L = []


def mat(a): L.append(np.ascontiguousarray(a))
def vek(k): L.append(s[k].reshape(-1))


def falt(k):
    w = s[k + '.weight']; mat(w.transpose(2, 3, 1, 0).reshape(-1, w.shape[0])); vek(k + '.bias')


def lin(k): mat(s[k + '.weight'].T); vek(k + '.bias')


falt('backbone.inputConv')
for a, b in ((1, 2), (5, 6), (9, 10), (13, 14)):
    falt(f'backbone.downConv.{a}'); vek(f'backbone.downConv.{b}.weight'); vek(f'backbone.downConv.{b}.bias')
u = s['backbone.upConv1dSkip.weight']; mat(u.transpose(0, 2, 1).reshape(u.shape[0], -1)); L.append(np.tile(s['backbone.upConv1dSkip.bias'], 1))
lin('scorer.map.0')
for k in ('refinedOFPredictor', 'velocityPredictor'): lin(k + '.0'); lin(k + '.3')
for k in ('posEmbedBuilder', 'posEmbedBuilderAttnTF', 'posEmbedBuilderAttnTE'): lin(f'backbone.{k}.mlp.0'); lin(f'backbone.{k}.mlp.3')
assert len(L) == 42, len(L)
for i in range(6):
    for r in 'FT':
        p = f'backbone.encoderLayers.{i}.'
        vek(p + f'mhaBlock{r}.scale')
        for n in 'qkv': mat(s[p + f'mhaBlock{r}.module.{n}_proj_weight'])
        lin(p + f'mhaBlock{r}.module.out_proj')
        vek(p + f'fnnBlock{r}.scale'); lin(p + f'fnnBlock{r}.module.0'); lin(p + f'fnnBlock{r}.module.3')
assert len(L) == 42 + 132, len(L)
fl, by, m = [], [], []
for a in L:
    m.append(list(a.shape))
    if a.ndim == 1: fl.append(a.astype('<f4')); continue
    f = np.maximum(np.abs(a).max(0), 1e-9) / 511
    by.append(np.round(a / f).astype(np.int32).reshape(-1) + 512); fl.append(f.astype('<f4'))
extra = {}
for n, k in (('phiF', 'posEmbedBuilder'), ('phiT', 'posEmbedBuilderAttnTF'), ('phiE', 'posEmbedBuilderAttnTE')):
    extra[n] = len(m); m += [[s[f'backbone.{k}.proj.weight'].size], [s[f'backbone.{k}.proj.bias'].size]]
    fl += [s[f'backbone.{k}.proj.weight'].reshape(-1).astype('<f4'), s[f'backbone.{k}.proj.bias'].astype('<f4')]
w = 'framewiseFeatureExtractor.spectrogramExtractor.winGen.'
extra['fenster'] = len(m); m += [[5], [5]]; fl += [s[w + 'sigma'].astype('<f4'), s[w + 'center'].astype('<f4')]
F = np.concatenate(fl); B = np.concatenate(by).astype(np.uint64); n = B.size; B = np.concatenate([B, np.zeros(-n % 4, np.uint64)]).reshape(-1, 4)
B = B[:, 0] | B[:, 1] << np.uint64(10) | B[:, 2] << np.uint64(20) | B[:, 3] << np.uint64(30); B = np.stack([(B >> np.uint64(8 * i) & np.uint64(255)).astype(np.uint8) for i in range(5)], 1)
k = json.dumps({'m': m, 'n': 174, 'nf': int(F.size), **extra}).encode(); k += b' ' * (-len(k) % 4)
open(sys.argv[2], 'wb').write(np.uint32(len(k)).tobytes() + k + F.tobytes() + B.tobytes())
print(len(m), 'Teile,', F.size, 'Kommazahlen,', n, 'ganze Zahlen')
