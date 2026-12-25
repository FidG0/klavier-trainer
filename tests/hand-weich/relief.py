#!/usr/bin/env python3
"""Wölbung der gemalten Hand (ref/hand-weich-relief.webp) für kthandweich.js, seit 25.12.2026 (Marvin: „es wirkt zu flach“).
   python3 tests/hand-weich/relief.py        aus ref/hand-weich.webp, rein gerechnet, keine neuen Bilder.
Rot, Grün: Neigung der Oberfläche nach rechts und oben (128 = eben), Blau: Höhe über dem Rand (255 = HMAX Handeinheiten)."""
import os
import numpy as np
from PIL import Image
from scipy import ndimage as nd
O = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../ref/'); HMAX = 0.40; U0 = 138 * 2
J = np.array([[[728, 388], [668, 318], [639, 276], [599, 233]], [[738, 250], [716, 148], [704, 106], [697, 76]], [[795, 248], [783, 136], [774, 88], [771, 51]],
              [[838, 253], [836, 156], [836, 111], [834, 73]], [[868, 258], [886, 205], [896, 172], [904, 138]]], float)
J = (J - [586, 40]) * 2
a = np.asarray(Image.open(O + 'hand-weich.webp').convert('RGBA'))[..., 3] > 128
H, W = a.shape; P = 300; a = np.vstack([np.pad(a, ((P, 0), (P, P))), np.repeat(np.pad(a[-1:], ((0, 0), (P, P))), P, 0)])   # unten geht der Arm weiter
d = nd.distance_transform_edt(a); y, x = np.mgrid[0:a.shape[0], 0:a.shape[1]].astype(float); x -= P; y -= P
rund = lambda R: np.sqrt(np.maximum(0, R * R - (R - np.minimum(d, R)) ** 2))
h = nd.gaussian_filter(rund(33) * 0.92, 3) + nd.gaussian_filter(rund(140) * 0.30, 9)
def huegel(p, s, k):
    global h; h = h + k * np.exp(-((x - p[0]) ** 2 + (y - p[1]) ** 2) / (2 * s * s))
def sehne(p, q, s, k):
    global h; v = q - p; t = np.clip(((x - p[0]) * v[0] + (y - p[1]) * v[1]) / (v @ v), 0, 1); e = (x - p[0] - v[0] * t) ** 2 + (y - p[1] - v[1] * t) ** 2; h = h + k * (1 - t) ** 1.2 * np.exp(-e / (2 * s * s))
hg = np.array([360., 700.])
for f in range(1, 5): huegel(J[f][0], 25, 11); sehne(J[f][0], J[f][0] + (hg - J[f][0]) * 0.80, 16, 9); huegel(J[f][1], 15, 5); huegel(J[f][2], 12, 3)
huegel(J[0][1], 24, 9); huegel(J[0][2], 17, 6)
h = np.where(a, h, 0); hs = nd.gaussian_filter(h, 2.2)[P:P + H, P:P + W]; gy, gx = np.gradient(nd.gaussian_filter(np.where(a, h, nd.gaussian_filter(h, 4)), 2.2)); gx, gy = gx[P:P + H, P:P + W], gy[P:P + H, P:P + W]
n = np.sqrt(gx * gx + gy * gy + 1); out = np.dstack([128 - 127 * gx / n, 128 + 127 * gy / n, hs / U0 / HMAX * 255]).round().clip(0, 255).astype('uint8')
Image.fromarray(out).resize((W // 2, H // 2), Image.BOX).save(O + 'hand-weich-relief.webp', lossless=True, method=6); print('Höhe max', (hs / U0).max().round(3))
