# Paket C, Weg 3: Vorschaubilder neuer Spielhaende aus der MakeHuman-Hand von Paket D.
# Aufruf (Blender 5.2, im Hintergrund):
#   blender -b KT-Paket-C/haende_c.blend --python KT-Paket-C/haende_c.py -- alle
#   Modus: "analyse" (nur Szene bauen + Testbild klein) oder "alle" (vier Varianten rendern)
# Arbeitet nur auf der Kopie haende_c.blend. Paket D bleibt unberuehrt.
import bpy, sys, math, os
from mathutils import Vector, Matrix

OUT = os.path.dirname(bpy.data.filepath).replace("\\", "/")   # Ordner von haende_c.blend
VOR = OUT + "/vorschau"
BLEND = OUT + "/haende_c.blend"
RES = (1024, 1280)
FUELLUNG = 0.80          # Hand fuellt etwa 80 % der Bildhoehe
SAMPLES = 64

ARGS = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
MODUS = ARGS[0] if ARGS else "alle"
LICHT = float(ARGS[1]) if len(ARGS) > 1 else 1.0

O = bpy.data.objects
RIG, HAND, HALTER = O["MHrigR"], O["MHHandR"], O["HalterR"]


def lin(h):
    """Hex (sRGB) -> lineares RGBA fuer Blender-Farbfelder."""
    h = h.lstrip("#")
    out = []
    for i in (0, 2, 4):
        c = int(h[i:i + 2], 16) / 255.0
        out.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
    return (*out, 1.0)


# ---------------------------------------------------------------- Szene
def szene():
    sc = bpy.data.scenes.get("KT_C") or bpy.data.scenes.new("KT_C")
    for o in (HALTER, RIG, HAND):
        if o.name not in sc.collection.objects:
            sc.collection.objects.link(o)
    # 1. Aufloesung zuerst
    r = sc.render
    r.resolution_x, r.resolution_y, r.resolution_percentage = RES[0], RES[1], 100
    r.engine = 'CYCLES'
    r.film_transparent = True
    r.image_settings.file_format = 'PNG'
    r.image_settings.color_mode = 'RGBA'
    r.use_freestyle = False
    sc.cycles.samples = SAMPLES
    sc.cycles.use_denoising = True
    sc.cycles.transparent_max_bounces = 16
    sc.view_settings.view_transform = 'Standard'
    sc.view_settings.look = 'None'
    sc.view_settings.exposure = 0.0
    sc.view_settings.gamma = 1.0
    w = bpy.data.worlds.get("KTC_welt") or bpy.data.worlds.new("KTC_welt")
    w.use_nodes = True
    bg = w.node_tree.nodes.get("Background")
    bg.inputs[0].default_value = (0.5, 0.5, 0.5, 1)
    bg.inputs[1].default_value = 0.08
    sc.world = w
    return sc


def upd(sc):
    sc.view_layers[0].update()


# ---------------------------------------------------------------- Haltung
def pose_reset(sc):
    for pb in RIG.pose.bones:
        pb.rotation_mode = 'QUATERNION'
        pb.rotation_quaternion = (1, 0, 0, 0)
        pb.location = (0, 0, 0)
        pb.scale = (1, 1, 1)
    upd(sc)


def kopf(bn):
    return RIG.matrix_world @ RIG.pose.bones[bn].head


def handrahmen(sc):
    """Achsen der Hand in Weltkoordinaten: oben (Fingerrichtung), rechts (Zeige- -> kleiner Finger),
    n (aus dem Handruecken heraus, zur Kamera)."""
    w = kopf("wrist.R")
    kn = sum((kopf("finger%d-1.R" % f) for f in (2, 3, 4, 5)), Vector()) / 4
    oben = (kn - w).normalized()
    quer = kopf("finger5-1.R") - kopf("finger2-1.R")
    rechts = (quer - quer.dot(oben) * oben).normalized()
    n = rechts.cross(oben).normalized()
    return oben, rechts, n


def richte(sc, bn, d_welt):
    """Knochen so drehen, dass er in Weltrichtung d_welt zeigt (kleinste Drehung, Rolle bleibt)."""
    pb = RIG.pose.bones[bn]
    d = (RIG.matrix_world.to_3x3().inverted() @ d_welt).normalized()
    ist = (pb.tail - pb.head).normalized()
    q = ist.rotation_difference(d)
    M = pb.matrix.copy()
    R = q.to_matrix().to_4x4() @ Matrix(M.to_3x3()).to_4x4()
    R.translation = M.to_translation()
    pb.matrix = R
    upd(sc)


def richtung(rahmen, spreiz, beug):
    """spreiz: Grad Richtung kleiner Finger (+) / Daumen (-) in der Handebene.
    beug: Grad zur Handflaeche hin (weg von der Kamera)."""
    oben, rechts, n = rahmen
    a, b = math.radians(spreiz), math.radians(beug)
    p = math.cos(a) * oben + math.sin(a) * rechts
    return (math.cos(b) * p - math.sin(b) * n).normalized()


SPREIZ = {2: -6.0, 3: 0.0, 4: 6.0, 5: 18.0}   # Nachbarn 6 Grad, kleiner Finger 12 Grad zum Ringfinger
DAUMEN = [("finger1-1.R", -50.0, 30.0), ("finger1-2.R", -47.0, 20.0), ("finger1-3.R", -44.0, 18.0)]   # Bildwinkel = Spreizwert (Kamera senkrecht, orthografisch)


def haltung(sc, mittel_beuge=0.0):
    pose_reset(sc)
    rahmen = handrahmen(sc)
    rel = [7.0, 5.0 + mittel_beuge, 4.0]          # fast gestreckt; V3: +25 Grad im Mittelgelenk
    for f, s in SPREIZ.items():
        kum = 0.0
        for j in (1, 2, 3):
            kum += rel[j - 1]
            richte(sc, "finger%d-%d.R" % (f, j), richtung(rahmen, s, kum))
    for bn, s, b in DAUMEN:
        richte(sc, bn, richtung(rahmen, s, b))
    # Daumen nicht zu lang: Glieder leicht kuerzen
    for bn in ("finger1-2.R", "finger1-3.R"):
        RIG.pose.bones[bn].scale = (1.0, 0.86, 1.0)
    upd(sc)
    return rahmen


# ---------------------------------------------------------------- Kamera + Licht
def kamera(sc, rahmen):
    oben, rechts, n = rahmen
    dg = sc.view_layers[0].depsgraph
    ev = HAND.evaluated_get(dg)
    me = ev.to_mesh()
    mw = HAND.matrix_world
    # Einpassen: Fingerspitze bis knapp unter das Handgelenk (Unterarm laeuft unten aus dem Bild)
    pts = [mw @ v.co for v in me.vertices if v.co.dot(ACHSE_OBJ) > TW - 0.012]
    ev.to_mesh_clear()
    xs = [p.dot(rechts) for p in pts]
    ys = [p.dot(oben) for p in pts]
    zs = [p.dot(n) for p in pts]
    hoehe = max(ys) - min(ys)
    breite = max(xs) - min(xs)
    cam_d = bpy.data.cameras.get("KTCcam") or bpy.data.cameras.new("KTCcam")
    cam = O.get("KTCcam") or O.new("KTCcam", cam_d)
    if cam.name not in sc.collection.objects:
        sc.collection.objects.link(cam)
    cam_d.type = 'ORTHO'
    cam_d.sensor_fit = 'AUTO'
    cam_d.ortho_scale = max(hoehe / FUELLUNG, breite / 0.9 * RES[1] / RES[0])
    mitte = ((max(xs) + min(xs)) / 2) * rechts + ((max(ys) + min(ys)) / 2) * oben + max(zs) * n
    R = Matrix((rechts, oben, n)).transposed()
    M = R.to_4x4()
    M.translation = mitte + n * 0.5
    cam.matrix_world = M
    cam_d.clip_start, cam_d.clip_end = 0.01, 2.0
    sc.camera = cam
    info = dict(hoehe=round(hoehe, 4), breite=round(breite, 4), ortho=round(cam_d.ortho_scale, 4))
    print("KAMERA", info)
    return info


def licht(sc, rahmen, staerke=1.0):
    oben, rechts, n = rahmen
    mitte = sc.camera.matrix_world.translation - n * 0.5
    def lampe(name, pos, energie, groesse, farbe):
        ld = bpy.data.lights.get(name) or bpy.data.lights.new(name, 'AREA')
        lo = O.get(name) or O.new(name, ld)
        if lo.name not in sc.collection.objects:
            sc.collection.objects.link(lo)
        ld.energy, ld.size, ld.color = energie, groesse, farbe
        z = (mitte - pos).normalized()              # Lampe schaut zur Hand
        x = z.cross(oben).normalized() if abs(z.dot(oben)) < 0.99 else rechts
        y = z.cross(x)
        Rm = Matrix((x, y, -z)).transposed().to_4x4()
        Rm.translation = pos
        lo.matrix_world = Rm
        return lo
    # Hauptlicht weich von links oben (im Bild links), Fuelllicht schwach rechts
    lampe("KTC_haupt", mitte + (-0.30 * rechts + 0.22 * oben + 0.35 * n), 9.0 * staerke, 0.35, (1.0, 0.96, 0.9))
    lampe("KTC_fuell", mitte + (0.35 * rechts - 0.05 * oben + 0.25 * n), 1.6 * staerke, 0.4, (0.92, 0.95, 1.0))


# ---------------------------------------------------------------- Stoffe
def fade_info():
    """Liest aus dem Paket-D-Stoff, ab welcher Objekt-Hoehe der Unterarm ausgeblendet wird."""
    nt = bpy.data.materials["KThautL"].node_tree
    mr = nt.nodes["Map Range.002"]
    lo, hi = mr.inputs["From Min"].default_value, mr.inputs["From Max"].default_value
    ms = nt.nodes["Mix Shader"]
    tr_slot = [l.to_socket for l in nt.links if l.from_node.type == 'BSDF_TRANSPARENT' and l.to_node == ms][0]
    tr_oben = tr_slot == ms.inputs[2]            # Transparenz bei Faktor 1 -> oberhalb ausgeblendet
    return lo, hi, tr_oben


ZLO, ZHI, TR_OBEN = fade_info()
ACHSE_OBJ, T_WEG, T_DA, TW = Vector((0, 0, 1)), 0.0, 0.0, 0.0   # werden in vorbereiten() gesetzt


def stoff_natur():
    m = bpy.data.materials.get("KTC_natur")
    if m is None:
        m = bpy.data.materials["KThautL"].copy()
        m.name = "KTC_natur"
    nt = m.node_tree
    nt.nodes["Mix"].inputs[6].default_value = lin("#F2AE77")       # A
    nt.nodes["Mix"].inputs[7].default_value = lin("#E9A06C")       # B
    nt.nodes["Emission"].inputs["Color"].default_value = lin("#FFC896")
    nt.nodes["KTpte"].inputs["Color"].default_value = lin("#FFD2A8")
    for i in nt.nodes["Math.002"].inputs[:2]:                      # Randgluehen dezenter als im Spiel-Look
        if not i.is_linked:
            i.default_value = 3.0
    nt.nodes["Map Range.001"].inputs["To Max"].default_value = 0.6 # Handgelenk weniger abdunkeln
    # Ausblenden nicht mehr nach Objekt-Z (Paket D: Unterarm unter der Klaviatur), sondern kurz unter dem Handgelenk
    mr = nt.nodes["Map Range.002"]
    for l in list(nt.links):
        if l.to_node == mr and l.to_socket.name == "Value":
            nt.links.remove(l)
    tc = nt.nodes.new("ShaderNodeTexCoord")
    dot = nt.nodes.new("ShaderNodeVectorMath"); dot.operation = 'DOT_PRODUCT'
    dot.inputs[1].default_value = ACHSE_OBJ
    nt.links.new(tc.outputs["Object"], dot.inputs[0])
    nt.links.new(dot.outputs["Value"], mr.inputs["Value"])
    mr.inputs["From Min"].default_value, mr.inputs["From Max"].default_value = T_WEG, T_DA
    a, b = (1.0, 0.0) if TR_OBEN else (0.0, 1.0)
    mr.inputs["To Min"].default_value, mr.inputs["To Max"].default_value = a, b
    return m


def _fade(nt, links, farb_shader, ausgang):
    """Kurz unter dem Handgelenk weich ausblenden (entlang der Handachse), dann an den Ausgang."""
    tc = nt.nodes.new("ShaderNodeTexCoord")
    dot = nt.nodes.new("ShaderNodeVectorMath"); dot.operation = 'DOT_PRODUCT'
    dot.inputs[1].default_value = ACHSE_OBJ
    mr = nt.nodes.new("ShaderNodeMapRange")
    mr.interpolation_type = 'SMOOTHSTEP'
    mr.inputs["From Min"].default_value, mr.inputs["From Max"].default_value = T_WEG, T_DA
    mr.inputs["To Min"].default_value, mr.inputs["To Max"].default_value = 1.0, 0.0   # 1 = durchsichtig
    tr = nt.nodes.new("ShaderNodeBsdfTransparent")
    mix = nt.nodes.new("ShaderNodeMixShader")
    links.new(tc.outputs["Object"], dot.inputs[0])
    links.new(dot.outputs["Value"], mr.inputs["Value"])
    links.new(mr.outputs["Result"], mix.inputs[0])
    links.new(farb_shader, mix.inputs[1])
    links.new(tr.outputs[0], mix.inputs[2])
    links.new(mix.outputs[0], ausgang)


def stoff_spiel(name, licht_hex, mitte_hex, schatten_hex, saum_hex, rahmen):
    """Cel-Schattierung in Cycles ohne Lampen: dot(Normale, Lichtrichtung) -> 3 Stufen + heller Saum."""
    oben, rechts, n = rahmen
    L = (-0.62 * rechts + 0.45 * oben + 0.64 * n).normalized()   # Licht von links oben, zur Kamera hin
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    lk = nt.links
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    geo = nt.nodes.new("ShaderNodeNewGeometry")
    dot = nt.nodes.new("ShaderNodeVectorMath"); dot.operation = 'DOT_PRODUCT'
    dot.inputs[1].default_value = L
    lk.new(geo.outputs["Normal"], dot.inputs[0])
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    cr = ramp.color_ramp
    cr.interpolation = 'CONSTANT'
    cr.elements[0].position, cr.elements[0].color = 0.0, lin(schatten_hex)
    cr.elements[1].position, cr.elements[1].color = 0.40, lin(mitte_hex)
    e = cr.elements.new(0.80); e.color = lin(licht_hex)
    # dot geht -1..1 -> 0..1
    mrd = nt.nodes.new("ShaderNodeMapRange")
    mrd.inputs["From Min"].default_value, mrd.inputs["From Max"].default_value = -0.2, 1.0
    lk.new(dot.outputs["Value"], mrd.inputs["Value"])
    lk.new(mrd.outputs["Result"], ramp.inputs["Fac"])
    # heller Saum: nahe am Umriss UND zur Lichtseite
    lw = nt.nodes.new("ShaderNodeLayerWeight"); lw.inputs["Blend"].default_value = 0.5
    rim = nt.nodes.new("ShaderNodeMath"); rim.operation = 'GREATER_THAN'; rim.inputs[1].default_value = 0.5
    lk.new(lw.outputs["Facing"], rim.inputs[0])
    lseite = nt.nodes.new("ShaderNodeMath"); lseite.operation = 'GREATER_THAN'; lseite.inputs[1].default_value = 0.15
    lk.new(dot.outputs["Value"], lseite.inputs[0])
    beide = nt.nodes.new("ShaderNodeMath"); beide.operation = 'MULTIPLY'
    lk.new(rim.outputs[0], beide.inputs[0]); lk.new(lseite.outputs[0], beide.inputs[1])
    mixc = nt.nodes.new("ShaderNodeMix"); mixc.data_type = 'RGBA'
    lk.new(beide.outputs[0], mixc.inputs[0])
    lk.new(ramp.outputs["Color"], mixc.inputs[6])
    mixc.inputs[7].default_value = lin(saum_hex)
    em = nt.nodes.new("ShaderNodeEmission")
    lk.new(mixc.outputs[2], em.inputs["Color"])
    _fade(nt, lk, em.outputs[0], out.inputs["Surface"])
    return m


def stoff_kontur(name, hex_):
    """Umriss-Trick (umgedrehte Huelle): nur Rueckseiten sichtbar, Vorderseiten durchsichtig."""
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    lk = nt.links
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    geo = nt.nodes.new("ShaderNodeNewGeometry")
    em = nt.nodes.new("ShaderNodeEmission"); em.inputs["Color"].default_value = lin(hex_)
    tr = nt.nodes.new("ShaderNodeBsdfTransparent")
    mx = nt.nodes.new("ShaderNodeMixShader")
    lk.new(geo.outputs["Backfacing"], mx.inputs[0])
    lk.new(em.outputs[0], mx.inputs[1])
    lk.new(tr.outputs[0], mx.inputs[2])
    # ebenfalls am Unterarm ausblenden
    _fade(nt, lk, mx.outputs[0], out.inputs["Surface"])
    return m


def kontur(an, dicke=0.0, mat=None):
    mod = HAND.modifiers.get("KTC_kontur")
    if mod is None:
        mod = HAND.modifiers.new("KTC_kontur", 'SOLIDIFY')
    mod.show_render = mod.show_viewport = an
    if not an:
        return
    me = HAND.data
    if mat.name not in [mm.name for mm in me.materials if mm]:
        me.materials.append(mat)
    idx = [mm.name if mm else None for mm in me.materials].index(mat.name)
    mod.thickness = dicke
    mod.offset = 1.0
    mod.use_flip_normals = True
    mod.use_rim = False
    mod.material_offset = idx
    mod.use_even_offset = True


def setze_stoff(m):
    HAND.material_slots[0].material = m


def render(sc, datei, prozent=100):
    sc.render.resolution_percentage = prozent
    sc.render.filepath = datei
    bpy.ops.render.render(write_still=True, scene=sc.name)
    verlauf(datei)
    sc.render.resolution_percentage = 100
    print("BILD", datei)


def verlauf(datei, start=0.86):
    """Unterarm am unteren Bildrand weich auslaufen lassen: Alpha der untersten 14 % per Verlauf (ohne Rauschen)."""
    import numpy as np
    img = bpy.data.images.load(datei, check_existing=False)
    w, h = img.size
    px = np.empty(w * h * 4, dtype=np.float32)
    img.pixels.foreach_get(px)
    px = px.reshape(h, w, 4)              # Zeile 0 = unten
    y = 1.0 - (np.arange(h) + 0.5) / h    # 0 oben .. 1 unten
    t = np.clip((y - start) / (1.0 - start), 0, 1)
    a = 1.0 - t * t * (3 - 2 * t)
    px[:, :, 3] *= a[:, None]
    img.pixels.foreach_set(px.ravel())
    img.filepath_raw = datei
    img.file_format = 'PNG'
    img.save()
    bpy.data.images.remove(img)


def probe(sc, datei):
    """Mittlere Farbe auf dem Handruecken im fertigen Bild (zum Abgleich mit dem Zielton)."""
    from bpy_extras.object_utils import world_to_camera_view
    p = (kopf("wrist.R") * 0.45 + kopf("finger3-1.R") * 0.55)
    uv = world_to_camera_view(sc, sc.camera, p)
    img = bpy.data.images.load(datei, check_existing=False)
    w, h = img.size
    px = list(img.pixels)
    cx, cy = int(uv.x * w), int(uv.y * h)
    acc, k = [0.0, 0.0, 0.0], 0
    for y in range(cy - 4, cy + 5):
        for x in range(cx - 4, cx + 5):
            i = (y * w + x) * 4
            for c in range(3):
                acc[c] += px[i + c]
            k += 1
    bpy.data.images.remove(img)
    rgb = [a / k for a in acc]
    print("PROBE", datei.split("/")[-1], "#%02X%02X%02X" % tuple(int(round(v * 255)) for v in rgb))


# ---------------------------------------------------------------- Ablauf
def nagel_check(rahmen):
    """Liegen die Fingernaegel auf der Kameraseite? (Handruecken zeigt zur Kamera)"""
    oben, rechts, n = rahmen
    vg = HAND.vertex_groups.get("fingernails")
    if not vg:
        return None
    mw = HAND.matrix_world
    nag = [mw @ v.co for v in HAND.data.vertices if any(g.group == vg.index and g.weight > 0.5 for g in v.groups)]
    alle = [mw @ v.co for v in HAND.data.vertices]
    if not nag:
        return None
    a = sum((p.dot(n) for p in nag)) / len(nag)
    b = sum((p.dot(n) for p in alle)) / len(alle)
    return round(a - b, 4)


def vorbereiten(sc, mittel_beuge=0.0):
    global ACHSE_OBJ, T_WEG, T_DA, TW
    rahmen = haltung(sc, mittel_beuge)
    # Handachse im Objektraum der Hand; Ausblenden beginnt kurz unter dem Handgelenk
    ACHSE_OBJ = (HAND.matrix_world.to_3x3().inverted() @ rahmen[0]).normalized()
    tw = (HAND.matrix_world.inverted() @ kopf("wrist.R")).dot(ACHSE_OBJ)
    TW = tw
    # Stoff blendet erst weit unterhalb aus (ausserhalb des Bildes); der weiche Auslauf kommt aus verlauf()
    T_DA, T_WEG = tw - 0.20, tw - 0.24
    print("DET", round(RIG.matrix_world.determinant(), 4), round(HAND.matrix_world.determinant(), 4), "TW", round(tw, 4))
    info = kamera(sc, rahmen)
    licht(sc, rahmen, LICHT)
    return rahmen, info


def main():
    os.makedirs(VOR, exist_ok=True)
    sc = szene()
    rahmen, info = vorbereiten(sc)
    print("NAGEL_SEITE", nagel_check(rahmen), "ZFADE", ZLO, ZHI, TR_OBEN)
    natur = stoff_natur()
    spiel = stoff_spiel("KTC_spiel", "#FCD199", "#F2AE77", "#C67440", "#FFF1DA", rahmen)
    pink = stoff_spiel("KTC_pink", "#FBCABD", "#F3A596", "#E26177", "#FFEDE8", rahmen)
    k_braun = stoff_kontur("KTC_kontur_braun", "#592010")
    k_pink = stoff_kontur("KTC_kontur_pink", "#3B1726")
    dicke = info["ortho"] / RES[1] * 7.0     # etwa 7 Pixel Umriss bei 1280 px Hoehe
    lauf = []
    if MODUS == "analyse":
        setze_stoff(natur); kontur(False)
        render(sc, VOR + "/_test_natur.png", 40); probe(sc, VOR + "/_test_natur.png")
        setze_stoff(spiel); kontur(True, dicke, k_braun)
        render(sc, VOR + "/_test_spiel.png", 40); probe(sc, VOR + "/_test_spiel.png")
    else:
        setze_stoff(natur); kontur(False)
        render(sc, VOR + "/V1_natur.png"); lauf.append("V1"); probe(sc, VOR + "/V1_natur.png")
        setze_stoff(spiel); kontur(True, dicke, k_braun)
        render(sc, VOR + "/V2_spielstil.png"); lauf.append("V2"); probe(sc, VOR + "/V2_spielstil.png")
        setze_stoff(pink); kontur(True, dicke, k_pink)
        render(sc, VOR + "/V2_pink.png"); lauf.append("V2p"); probe(sc, VOR + "/V2_pink.png")
        # V3: gleiche Kamera wie V2 (nicht neu einpassen), nur Mittelgelenke 25 Grad
        haltung(sc, 25.0)
        setze_stoff(spiel); kontur(True, dicke, k_braun)
        render(sc, VOR + "/V3_spielstil_gebeugt.png"); lauf.append("V3"); probe(sc, VOR + "/V3_spielstil_gebeugt.png")
        haltung(sc, 0.0)
    bpy.ops.wm.save_as_mainfile(filepath=BLEND)
    print("FERTIG", lauf)


main()
