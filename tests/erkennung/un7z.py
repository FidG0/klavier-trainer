# Kleiner 7z-Entpacker (nur LZMA, LZMA2, Deflate, Copy; ein Coder je Ordner) für das Prüfklavier Upright Piano KW, falls kein 7z installiert ist. Aufruf: python3 un7z.py <archiv.7z> <zielordner>
import sys, os, struct, lzma
def num(b, i):
    f = b[i]; i += 1; mask = 0x80; v = 0
    for k in range(8):
        if not (f & mask):
            v |= (f & (mask - 1)) << (8 * k); return v, i
        v |= b[i] << (8 * k); i += 1; mask >>= 1
    return v, i
def streams(b, i):
    packpos = 0; packs = []; folders = []; unp = []; nsub = None; subsizes = None
    while True:
        t = b[i]; i += 1
        if t == 0: break
        if t == 6:
            packpos, i = num(b, i); n, i = num(b, i)
            while True:
                t2 = b[i]; i += 1
                if t2 == 0: break
                if t2 == 9:
                    for _ in range(n): v, i = num(b, i); packs.append(v)
                elif t2 == 10:
                    alld = b[i]; i += 1; assert alld; i += 4 * n
        elif t == 7:
            assert b[i] == 11; i += 1; nf, i = num(b, i); assert b[i] == 0; i += 1
            for _ in range(nf):
                nc, i = num(b, i); cod = []; tot_out = 0
                for _ in range(nc):
                    fl = b[i]; i += 1; ids = fl & 15; cid = bytes(b[i:i + ids]); i += ids; props = b''
                    if fl & 0x10: nin, i = num(b, i); nout, i = num(b, i)
                    else: nin = nout = 1
                    if fl & 0x20: ps, i = num(b, i); props = bytes(b[i:i + ps]); i += ps
                    cod.append((cid, props)); tot_out += nout
                assert nc == 1, 'mehrere Coder: ' + str(cod)
                folders.append(cod[0])
            assert b[i] == 12; i += 1
            for _ in range(len(folders)): v, i = num(b, i); unp.append(v)
            t2 = b[i]; i += 1
            if t2 == 10:
                alld = b[i]; i += 1; assert alld; i += 4 * len(folders); t2 = b[i]; i += 1
            assert t2 == 0
        elif t == 8:
            nsub = [1] * len(folders); subsizes = []
            while True:
                t2 = b[i]; i += 1
                if t2 == 0: break
                if t2 == 13:
                    nsub = []
                    for _ in folders: v, i = num(b, i); nsub.append(v)
                elif t2 == 9:
                    for fi, n in enumerate(nsub):
                        s = 0; L = []
                        for _ in range(n - 1): v, i = num(b, i); L.append(v); s += v
                        if n: L.append(unp[fi] - s)
                        subsizes.append(L)
                elif t2 == 10:
                    alld = b[i]; i += 1; n = sum(nsub)
                    if not alld:
                        bits = b[i:i + (n + 7) // 8]; i += (n + 7) // 8; n = sum(bin(x).count('1') for x in bits)
                    i += 4 * n
            if not subsizes: subsizes = [[u] for u in unp]
    return i, packpos, packs, folders, unp, nsub, subsizes
def dec(cod, data, size):
    cid, props = cod
    if cid == b'\x00': return data[:size]
    if cid == b'\x03\x01\x01':
        d = props[0]; lc = d % 9; d //= 9; lp = d % 5; pb = d // 5; ds = struct.unpack('<I', props[1:5])[0]
        return lzma.LZMADecompressor(lzma.FORMAT_RAW, filters=[{'id': lzma.FILTER_LZMA1, 'lc': lc, 'lp': lp, 'pb': pb, 'dict_size': max(ds, 4096)}]).decompress(data, size)
    if cid == b'\x21':
        p = props[0]; ds = 0xFFFFFFFF if p == 40 else (2 | (p & 1)) << (p // 2 + 11)
        return lzma.LZMADecompressor(lzma.FORMAT_RAW, filters=[{'id': lzma.FILTER_LZMA2, 'dict_size': ds}]).decompress(data, size)
    if cid == b'\x04\x01\x08':
        import zlib; return zlib.decompressobj(-15).decompress(data)
    raise Exception('Coder ' + cid.hex())
def main(arch, out):
    b = open(arch, 'rb').read(); off, size = struct.unpack('<QQ', b[12:28]); h = b[32 + off:32 + off + size]
    if h[0] == 0x17:
        i, pp, packs, folders, unp, _, _ = streams(h, 1); h = dec(folders[0], b[32 + pp:32 + pp + packs[0]], unp[0])
    assert h[0] == 1; i = 1
    while h[i] != 4:
        assert h[i] == 2 or h[i] == 3, h[i]; raise Exception('unerwartet')
    i, pp, packs, folders, unp, nsub, subs = streams(h, i + 1)
    assert h[i] == 5; i += 1; nfiles, i = num(h, i); names = []; empty = None
    while True:
        t = h[i]; i += 1
        if t == 0: break
        sz, i = num(h, i); d = h[i:i + sz]; i += sz
        if t == 0x11:
            assert d[0] == 0; s = d[1:].decode('utf-16-le'); names = s.split('\0')[:-1]
        elif t == 0x0E: empty = [(d[k // 8] >> (7 - k % 8)) & 1 for k in range(nfiles)]
    files = [n for k, n in enumerate(names) if not (empty and empty[k])]
    pos = 32 + pp; fi = 0; pk = 0
    for f, cod in enumerate(folders):
        data = dec(cod, b[pos:pos + packs[pk]], unp[f]); pos += packs[pk]; pk += 1; o = 0
        for sz in subs[f]:
            p = os.path.join(out, files[fi]); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'wb').write(data[o:o + sz]); o += sz; fi += 1
    print(fi, 'Dateien entpackt nach', out)
main(sys.argv[1], sys.argv[2])
