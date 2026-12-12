# Paket D, Runde 5: MakeHuman-Hand an die Posen der alten WebXR-Hand koppeln.
# Läuft in Blender 5.2 als Textblock "kt_mh" (Szene KT_E1). Vorher: MPFB-Mensch erzeugen, Unterarm und Hand ausschneiden,
# Formschlüssel einbacken und mit der Lageabbildung in den Raum der alten Hand legen (siehe LIES-MICH.md, Runde 5).
import bpy
from mathutils import Matrix
MAP={"wrist":"wrist.R","thumb-metacarpal":"finger1-1.R","thumb-phalanx-proximal":"finger1-2.R","thumb-phalanx-distal":"finger1-3.R"}
for i,f in enumerate(["index","middle","ring","pinky"]):
    MAP[f+"-finger-metacarpal"]="metacarpal%d.R"%(i+1)
    for j,p in enumerate(["proximal","intermediate","distal"]):
        MAP["%s-finger-phalanx-%s"%(f,p)]="finger%d-%d.R"%(i+2,j+1)

def match(old,new):
    """Jeden MakeHuman-Knochen so drehen, dass er in dieselbe Richtung zeigt wie der alte Knochen."""
    ob=old.pose.bones; nb=new.pose.bones
    order=["wrist","thumb-metacarpal","thumb-phalanx-proximal","thumb-phalanx-distal"]
    for f in ["index","middle","ring","pinky"]:
        order+=[f+"-finger-metacarpal"]+["%s-finger-phalanx-%s"%(f,p) for p in ["proximal","intermediate","distal"]]
    for n in nb:
        n.rotation_mode='QUATERNION'; n.rotation_quaternion=(1,0,0,0); n.location=(0,0,0); n.scale=(1,1,1)
    bpy.context.view_layer.update()
    for on in order:
        o=ob[on]; n=nb[MAP[on]]
        q=(n.tail-n.head).normalized().rotation_difference((o.tail-o.head).normalized())
        M=n.matrix.copy(); h=M.to_translation()
        R=q.to_matrix().to_4x4()@Matrix(M.to_3x3()).to_4x4(); R.translation=h
        n.matrix=R; bpy.context.view_layer.update()

def align(old,new,ot="index-finger-tip",nb="finger2-3.R"):
    """Neue Hand so verschieben, dass die Zeigefingerkuppe auf der alten liegt (drückt dieselbe Taste)."""
    new.matrix_basis=old.matrix_basis.copy(); bpy.context.view_layer.update()
    a=old.matrix_world@old.pose.bones[ot].head
    b=new.matrix_world@new.pose.bones[nb].tail
    M=new.matrix_world.copy(); M.translation=M.translation+(a-b); new.matrix_world=M
    bpy.context.view_layer.update()

def mh_all():
    O=bpy.data.objects
    match(O["Armature"],O["MHrigR"]); match(O["ArmatureL"],O["MHrigL"])
    align(O["Armature"],O["MHrigR"]); align(O["ArmatureL"],O["MHrigL"])

# Seite 3: exec(kt_e3); e3_top(); mh_all(); rnd("name.png", 96, 100)
