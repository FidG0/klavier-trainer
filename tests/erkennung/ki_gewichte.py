"""Gewichte der Klavier-KI (Onsets and Frames, Magenta, Apache 2.0) für die App packen (22.12.2026).

Quelle: https://storage.googleapis.com/magentadata/js/checkpoints/transcription/onsets_frames_uni/  (weights_manifest.json und 15 Teile, 63 MB)
Aufruf: python3 tests/erkennung/ki_gewichte.py <ordner mit den Teilen> klavier-ki.bin
Der Zweig für die Anschlagstärke bleibt weg, BatchNorm steckt in den Faltungen, große Tabellen liegen als int8 mit einem Faktor je Spalte vor.
Aufbau: uint32 Länge, JSON-Verzeichnis, auf 4 aufgefüllt, dann erst alle float32, danach alle int8.
"""
import json, os, struct, sys
import numpy as np

quelle, ziel = sys.argv[1:3]
teile = json.load(open(os.path.join(quelle, 'weights_manifest.json')))
buf = b''.join(open(os.path.join(quelle, p), 'rb').read() for g in teile for p in g['paths'])
V, o = {}, 0
for g in teile:
    for w in g['weights']:
        n = int(np.prod(w['shape']))
        V[w['name']] = np.frombuffer(buf, np.float32, n, o).reshape(w['shape'])
        o += 4 * n

T = {}
for zweig, k in (('onsets', 'o'), ('frame', 'f')):
    for i in range(3):
        b = f'{zweig}/conv{i}/BatchNorm/'
        f = 1 / np.sqrt(V[b + 'moving_variance'] + 1e-3)
        T[f'{k}c{i}w'] = V[f'{zweig}/conv{i}/weights'] * f
        T[f'{k}c{i}b'] = V[b + 'beta'] - V[b + 'moving_mean'] * f
    T[k + 'dw'], T[k + 'db'] = V[zweig + '/fc_end/weights'], V[zweig + '/fc_end/biases']
    p = zweig + '/cudnn_lstm/rnn/multi_rnn_cell/cell_0/cudnn_compatible_lstm_cell/'
    kern, bias = V[p + 'kernel'], V[p + 'bias'].copy()      # Tore in der Reihenfolge i, j, f, o
    bias[768:1152] += 1                                     # fester Zuschlag des Vergiss-Tors
    T[k + 'lx'], T[k + 'lh'], T[k + 'lb'] = kern[:-384], kern[-384:], bias
    aus = 'onset_probs' if k == 'o' else 'frame_probs'
    T[k + 'aw'], T[k + 'ab'] = V[f'{zweig}/{aus}/weights'], V[f'{zweig}/{aus}/biases']
T['fpw'], T['fpb'] = V['frame/activation_probs/weights'], V['frame/activation_probs/biases']

verz, fl, by = [], [], []
nf = nb = 0
for name, x in T.items():
    e = {'n': name, 's': list(x.shape)}
    if x.size > 20000:
        s = np.abs(x).reshape(-1, x.shape[-1]).max(0) / 127
        s[s == 0] = 1
        q = np.clip(np.round(x / s), -127, 127).astype(np.int8)
        e['f'], e['q'] = nf, nb
        fl.append(s.astype(np.float32).tobytes()); nf += x.shape[-1]
        by.append(q.tobytes()); nb += q.size
    else:
        e['f'] = nf
        fl.append(x.astype(np.float32).tobytes()); nf += x.size
    verz.append(e)
kopf = json.dumps({'t': verz, 'nf': nf}, separators=(',', ':')).encode()
kopf += b' ' * (-len(kopf) % 4)
with open(ziel, 'wb') as f:
    f.write(struct.pack('<I', len(kopf)) + kopf + b''.join(fl) + b''.join(by))
print(ziel, os.path.getsize(ziel), 'Bytes')
