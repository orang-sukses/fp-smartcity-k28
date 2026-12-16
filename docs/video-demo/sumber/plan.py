import json
VO = {"v01":2.0,"v02":9.6,"v03":18.4,"v04":30.6,"v05":40.2,"v06":45.1,"v07":51.9,"v08":61.8,
      "v09":71.4,"v10":81.4,"v11":86.6,"v12":96.9,"v13":111.4}
sfx = []
for t in [9.0, 23.6, 39.6, 70.6, 86.0, 96.4]: sfx.append(dict(type="whoosh", t=t-0.4, gain=0.45))
sfx += [dict(type="whoosh", t=0.1, gain=0.35), dict(type="whoosh", t=110.2, gain=0.6), dict(type="whoosh", t=29.6, gain=0.7)]
sfx += [dict(type="riser", t=28.0, gain=0.6), dict(type="riser", t=108.6, gain=0.45)]
sfx += [dict(type="bass_hit", t=17.78, gain=1.0)]
sfx += [dict(type="click", t=t, gain=0.3) for t in (11.2, 14.9, 20.5)]
sfx += [dict(type="click", t=t, gain=0.75) for t in (41.1, 43.5, 44.4, 55.0, 63.1, 81.5, 88.0, 90.4, 93.2, 104.0)]
for st, n in ((88.2, 23), (90.5, 26)):
    sfx += [dict(type="click", t=st + k * 1.5 / n, gain=0.14) for k in range(n)]
sfx += [dict(type="whoosh", t=t, gain=0.28) for t in (45.0, 57.0, 74.6, 101.4)]
sfx += [dict(type="chime", t=51.95, gain=0.55), dict(type="ping", t=60.0, gain=0.6),
        dict(type="chime", t=93.45, gain=0.38), dict(type="chime", t=111.2, gain=0.28)]
music = {
 "pad":  [[0,0],[1.5,0.9],[17.6,0.9],[17.85,0.35],[23.2,0.35],[24.0,0.9],[120.5,0.9]],
 "arp":  [[0,0],[3,0],[8,0.6],[17.5,0.6],[17.7,0],[23.4,0],[24.5,0.7],[29.9,0.7],[30.0,1],[112,1],[116.5,0],[120.5,0]],
 "drums":[[0,0],[29.95,0],[30.0,1],[110.4,1],[110.7,0],[120.5,0]],
 "bass": [[0,0],[9,0],[9.5,0.6],[17.7,0.6],[17.8,0.2],[23.6,0.6],[30,1],[120.5,1]],
}
json.dump(dict(total=120.0, vo=VO, sfx=sfx, music=music), open("plan.json","w"), indent=1)
print(len(sfx), "sfx")
