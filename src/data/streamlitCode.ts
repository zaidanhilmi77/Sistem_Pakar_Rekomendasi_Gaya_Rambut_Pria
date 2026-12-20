export interface StreamlitFileItem {
  id: string;
  filename: string;
  label: string;
  description: string;
  language: 'python' | 'text';
  content: string;
}

export const STREAMLIT_APP_PY = `"""
RambutPakar — Sistem Pakar Rekomendasi Gaya Rambut Pria
Metode: Fuzzy Mamdani + Forward Chaining + Backward Chaining
Disusun dari hasil wawancara praktisi barbershop (Bontang/Samarinda).

Cara menjalankan lokal:
    pip install -r requirements.txt
    streamlit run streamlit_app.py
"""

from __future__ import annotations

import json
from datetime import datetime
from typing import Dict, List, Optional, Tuple

import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
import streamlit as st

st.set_page_config(
    page_title="RambutPakar — Sistem Pakar Gaya Rambut Pria",
    page_icon="✂️",
    layout="wide",
    initial_sidebar_state="expanded",
)

# ---------------------------------------------------------------------------
# 1. DATA KATALOG & PANDUAN GRADASI (KHUSUS PRIA — HASIL WAWANCARA BARBER)
# ---------------------------------------------------------------------------

FADE_GUIDE = [
    ("Taper", "0,5 - 1,5 mm", "Gradasi halus di area samping. Paling fleksibel dan aman untuk hampir semua bentuk wajah (CF 70-80%)."),
    ("Low Fade", "Mulai 0 dekat telinga", "Gradasi tipis dimulai rendah di sekitar telinga lalu menyatu perlahan ke atas."),
    ("Mid Fade", "Gradasi naik ke tengah", "Cocok untuk bentuk kepala dan wajah lonjong bila bagian atas tetap bervolume/berponi."),
    ("High Fade", "Gradasi dimulai tinggi", "Jarang diminta saat ini; sebaiknya dihindari pada wajah lonjong maupun rambut tipis."),
]

FACE_SHAPES = {
    "oval": {"label": "Oval", "ratio": 1.38, "jaw": 4.8, "desc": "Proporsi seimbang dan agak melengkung."},
    "bulat": {"label": "Bulat", "ratio": 1.12, "jaw": 2.2, "desc": "Lebar dengan pipi penuh."},
    "persegi": {"label": "Persegi", "ratio": 1.24, "jaw": 8.6, "desc": "Rahang dan dahi tegas, agak bersudut."},
    "lonjong": {"label": "Lonjong", "ratio": 1.66, "jaw": 5.0, "desc": "Lebih panjang ke bawah dengan lebar relatif sempit."},
}

HAIRSTYLES = [
    {
        "id": "textured-crop",
        "name": "French Crop / Textured Crop",
        "length": "pendek",
        "occasion": "kasual",
        "fade": "Taper Fade (0,5-1,5)",
        "faces": ["oval", "bulat", "persegi"],
        "textures": ["lurus", "bergelombang"],
        "volumes": ["sedang", "tebal"],
        "growth": ["fleksibel", "kedepan"],
        "maintenance": 2.5,
        "z_target": 28.0,
        "summary": "Samping rapi/fade halus dengan atas pendek bertekstur dan poni ke depan. Efektif menutupi dahi lebar.",
        "note": "Disebut narasumber cocok untuk pelanggan berdahi lebar.",
    },
    {
        "id": "taper-quiff",
        "name": "Modern Taper Quiff",
        "length": "sedang",
        "occasion": "serbaguna",
        "fade": "Taper Halus",
        "faces": ["oval", "bulat", "persegi"],
        "textures": ["lurus", "bergelombang"],
        "volumes": ["sedang", "tebal"],
        "growth": ["fleksibel", "kebelakang", "kesamping"],
        "maintenance": 6.5,
        "z_target": 58.0,
        "summary": "Depan dan atas diarahkan ke atas sementara belakang tetap terangkat rapi.",
        "note": "Lebih mudah dibentuk jika panjang rambut cukup dan arah tumbuh sesuai.",
    },
    {
        "id": "side-part-classic",
        "name": "Classic Side Part",
        "length": "sedang",
        "occasion": "formal",
        "fade": "Taper (0,5-1,5)",
        "faces": ["oval", "persegi", "lonjong"],
        "textures": ["lurus", "bergelombang"],
        "volumes": ["tipis", "sedang", "tebal"],
        "growth": ["fleksibel", "kesamping"],
        "maintenance": 5.0,
        "z_target": 50.0,
        "summary": "Belahan samping rapi mengikuti arah tumbuh alami rambut untuk kesan profesional.",
        "note": "Jika sebelumnya disisir ke arah lain, rambut butuh waktu adaptasi.",
    },
    {
        "id": "curly-taper-top",
        "name": "Defined Curly Taper",
        "length": "sedang",
        "occasion": "kasual",
        "fade": "Low / Drop Taper",
        "faces": ["oval", "bulat", "persegi", "lonjong"],
        "textures": ["keriting", "bergelombang"],
        "volumes": ["sedang", "tebal"],
        "growth": ["fleksibel"],
        "maintenance": 5.6,
        "z_target": 72.0,
        "summary": "Menjaga volume alami rambut ikal atau keriting dengan area samping taper yang bersih.",
        "note": "Pada rambut ikal/keriting, taper membantu volume tidak liar.",
    },
    {
        "id": "modern-mullet",
        "name": "Modern Mullet",
        "length": "sedang",
        "occasion": "kasual",
        "fade": "Low / Mid Taper",
        "faces": ["oval", "persegi", "bulat", "lonjong"],
        "textures": ["lurus", "bergelombang", "keriting"],
        "volumes": ["sedang", "tebal"],
        "growth": ["fleksibel", "kedepan", "kebelakang"],
        "maintenance": 3.6,
        "z_target": 62.0,
        "summary": "Samping pendek rapi sementara belakang tetap panjang berlayer. Mudah ditata harian.",
        "note": "Model pria paling sering diminta di barbershop menurut narasumber.",
    },
    {
        "id": "taper-medium",
        "name": "Taper Medium Serbaguna",
        "length": "sedang",
        "occasion": "serbaguna",
        "fade": "Taper (0,5-1,5)",
        "faces": ["oval", "bulat", "persegi", "lonjong"],
        "textures": ["lurus", "bergelombang", "keriting"],
        "volumes": ["tipis", "sedang", "tebal"],
        "growth": ["fleksibel", "kedepan", "kesamping", "kebelakang"],
        "maintenance": 4.2,
        "z_target": 48.0,
        "summary": "Gradasi samping halus dengan panjang atas medium agar mudah disesuaikan ke hampir semua wajah.",
        "note": "Direkomendasikan narasumber untuk semua bentuk wajah (CF 70-80%).",
    },
    {
        "id": "medium-crop-taper",
        "name": "Medium Crop Taper",
        "length": "sedang",
        "occasion": "kasual",
        "fade": "Taper Rendah (Tanpa High Fade)",
        "faces": ["lonjong", "oval"],
        "textures": ["lurus", "bergelombang"],
        "volumes": ["tipis", "sedang"],
        "growth": ["fleksibel", "kedepan"],
        "maintenance": 3.4,
        "z_target": 40.0,
        "summary": "Potongan medium berponi tanpa fade tinggi agar kesan wajah lonjong berkurang dan rambut tipis tampak penuh.",
        "note": "Aturan langsung W05 untuk wajah lonjong + rambut tipis.",
    },
    {
        "id": "crew-cut-classic",
        "name": "Classic Crew Cut",
        "length": "pendek",
        "occasion": "formal",
        "fade": "Taper Tidak Terlalu Tipis",
        "faces": ["persegi", "oval", "bulat"],
        "textures": ["lurus", "bergelombang"],
        "volumes": ["sedang", "tebal", "tipis"],
        "growth": ["fleksibel", "kedepan"],
        "maintenance": 2.0,
        "z_target": 24.0,
        "summary": "Potongan pendek proporsional yang menonjolkan rahang persegi tanpa terlihat botak.",
        "note": "Aturan langsung W03 untuk wajah persegi.",
    },
    {
        "id": "two-block-korean",
        "name": "Korean Two-Block",
        "length": "sedang",
        "occasion": "serbaguna",
        "fade": "Undercut Halus / Taper",
        "faces": ["lonjong", "oval"],
        "textures": ["lurus", "bergelombang"],
        "volumes": ["sedang", "tebal"],
        "growth": ["fleksibel", "kedepan", "kesamping"],
        "maintenance": 6.2,
        "z_target": 66.0,
        "summary": "Samping dan belakang dipotong pendek terpisah sementara atas dibiarkan panjang bervolume.",
        "note": "Aturan langsung W04 untuk wajah lonjong.",
    },
    {
        "id": "undercut-klasik",
        "name": "Undercut Klasik",
        "length": "panjang",
        "occasion": "serbaguna",
        "fade": "Pendek Seragam Tanpa Gradasi",
        "faces": ["oval", "persegi", "bulat"],
        "textures": ["lurus", "bergelombang"],
        "volumes": ["sedang", "tebal"],
        "growth": ["kebelakang", "kesamping", "fleksibel"],
        "maintenance": 6.8,
        "z_target": 74.0,
        "summary": "Samping dan belakang dipotong pendek seragam tanpa gradasi, atas dibiarkan panjang.",
        "note": "Dijelaskan narasumber: tanpa gradasi, atas dibiarkan panjang.",
    },
    {
        "id": "slick-back-undercut",
        "name": "Textured Slick Back",
        "length": "panjang",
        "occasion": "formal",
        "fade": "Low Taper / Undercut",
        "faces": ["oval", "persegi", "bulat"],
        "textures": ["lurus", "bergelombang"],
        "volumes": ["sedang", "tebal"],
        "growth": ["kebelakang"],
        "maintenance": 8.2,
        "z_target": 84.0,
        "summary": "Bagian atas disisir ke belakang dengan tekstur rapi. Ideal bila rambut panjang dan arah tumbuh mendukung.",
        "note": "Lebih mudah ditata jika rambut panjang dan arah tumbuh ke belakang.",
    },
    {
        "id": "textured-bulk-control",
        "name": "Textured Layered Top (Kurangi Bulk)",
        "length": "sedang",
        "occasion": "serbaguna",
        "fade": "Mid / Low Fade + Texturize",
        "faces": ["bulat", "oval", "persegi"],
        "textures": ["lurus", "bergelombang", "keriting"],
        "volumes": ["tebal"],
        "growth": ["fleksibel", "kesamping", "kebelakang"],
        "maintenance": 4.5,
        "z_target": 54.0,
        "summary": "Fokus mengurangi volume (bulk) di atas dan samping agar kepala tidak melebar.",
        "note": "Aturan langsung W02 untuk rambut sangat tebal.",
    },
]

# ---------------------------------------------------------------------------
# 2. MESIN FUZZY MAMDANI
# ---------------------------------------------------------------------------

def trimf(x: float, params: Tuple[float, float, float]) -> float:
    a, b, c = params
    if x <= a or x >= c:
        return 0.0
    if x == b:
        return 1.0
    if x < b:
        return (x - a) / (b - a) if b != a else 0.0
    return (c - x) / (c - b) if c != b else 0.0


def trapmf(x: float, params: Tuple[float, float, float, float]) -> float:
    a, b, c, d = params
    if x < a or x > d:
        return 0.0
    if b <= x <= c:
        return 1.0
    if x < b:
        return (x - a) / (b - a) if b != a else 1.0
    return (d - x) / (d - c) if d != c else 1.0


MF_DEFS = {
    "faceRatio": {
        "lebar": ("trap", (1.0, 1.0, 1.14, 1.30)),
        "proporsional": ("tri", (1.18, 1.38, 1.56)),
        "memanjang": ("trap", (1.44, 1.60, 1.80, 1.80)),
    },
    "jawSharpness": {
        "lembut": ("trap", (0.0, 0.0, 2.2, 4.8)),
        "sedang": ("tri", (2.8, 5.0, 7.2)),
        "tegas": ("trap", (5.5, 7.8, 10.0, 10.0)),
    },
    "hairTexture": {
        "lurus": ("trap", (0.0, 0.0, 2.0, 4.3)),
        "bergelombang": ("tri", (2.5, 5.2, 7.8)),
        "keriting": ("trap", (6.0, 8.2, 10.0, 10.0)),
    },
    "hairVolume": {
        "tipis": ("trap", (0.0, 0.0, 2.4, 4.8)),
        "sedang": ("tri", (3.0, 5.2, 7.4)),
        "tebal": ("trap", (5.8, 8.0, 10.0, 10.0)),
    },
    "maintenance": {
        "praktis": ("trap", (0.0, 0.0, 2.5, 4.8)),
        "sedang": ("tri", (3.0, 5.2, 7.4)),
        "styling": ("trap", (5.8, 8.0, 10.0, 10.0)),
    },
    "styleIndex": {
        "minimalis": ("trap", (0.0, 0.0, 20.0, 44.0)),
        "seimbang": ("tri", (28.0, 50.0, 72.0)),
        "dinamis": ("trap", (56.0, 80.0, 100.0, 100.0)),
    },
}

FUZZY_RULES = [
    # 7 Aturan inti wawancara barber (W01-W07)
    {"code": "W01", "source": "wawancara", "cf": 0.80, "if": [("faceRatio", "lebar"), ("jawSharpness", "lembut"), ("hairTexture", "lurus")], "then": "seimbang", "desc": "Wajah bulat + rambut lurus: samping taper rapi, hindari terlalu tipis."},
    {"code": "W02", "source": "wawancara", "cf": None, "if": [("faceRatio", "lebar"), ("hairVolume", "tebal")], "then": "seimbang", "desc": "Wajah bulat + rambut tebal: kurangi volume atas dan samping."},
    {"code": "W03", "source": "wawancara", "cf": None, "if": [("jawSharpness", "tegas")], "then": "minimalis", "desc": "Wajah persegi: model mirip crew cut, samping tidak terlalu tipis."},
    {"code": "W04", "source": "wawancara", "cf": None, "if": [("faceRatio", "memanjang")], "then": "dinamis", "desc": "Wajah lonjong: two-block atau fade berponi, hindari atas terlalu tinggi."},
    {"code": "W05", "source": "wawancara", "cf": None, "if": [("faceRatio", "memanjang"), ("hairVolume", "tipis")], "then": "minimalis", "desc": "Wajah lonjong + rambut tipis: medium crop tanpa fade tinggi."},
    {"code": "W06", "source": "wawancara", "cf": None, "if": [("hairVolume", "tipis")], "then": "minimalis", "desc": "Rambut tipis: potongan penuh bertekstur, hindari penipisan agresif."},
    {"code": "W07", "source": "wawancara", "cf": 0.75, "if": [("maintenance", "sedang")], "then": "seimbang", "desc": "Model serbaguna semua wajah: taper dengan atas medium atau lebih panjang."},
    # 17 Aturan pendukung Fuzzy Mamdani (R08-R24)
    {"code": "R08", "source": "pendukung", "cf": None, "if": [("faceRatio", "proporsional"), ("maintenance", "praktis")], "then": "minimalis", "desc": "Oval + praktis: potongan pendek mudah dirawat."},
    {"code": "R09", "source": "pendukung", "cf": None, "if": [("faceRatio", "proporsional"), ("maintenance", "styling")], "then": "dinamis", "desc": "Oval + rajin styling: fleksibel untuk quiff, two-block, atau slick back."},
    {"code": "R10", "source": "pendukung", "cf": None, "if": [("faceRatio", "proporsional"), ("hairTexture", "lurus"), ("hairVolume", "sedang")], "then": "seimbang", "desc": "Oval + lurus sedang: side part atau taper medium."},
    {"code": "R11", "source": "pendukung", "cf": None, "if": [("hairTexture", "keriting"), ("hairVolume", "tebal")], "then": "dinamis", "desc": "Keriting tebal: defined curly taper agar samping rapi."},
    {"code": "R12", "source": "pendukung", "cf": None, "if": [("hairTexture", "bergelombang"), ("maintenance", "praktis")], "then": "seimbang", "desc": "Ikal + praktis: modern mullet atau taper medium."},
    {"code": "R13", "source": "pendukung", "cf": None, "if": [("hairTexture", "bergelombang"), ("maintenance", "styling")], "then": "dinamis", "desc": "Ikal + styling: quiff atau two-block bertekstur."},
    {"code": "R14", "source": "pendukung", "cf": None, "if": [("jawSharpness", "tegas"), ("maintenance", "praktis")], "then": "minimalis", "desc": "Rahang tegas + praktis: crew cut atau french crop."},
    {"code": "R15", "source": "pendukung", "cf": None, "if": [("jawSharpness", "tegas"), ("maintenance", "styling")], "then": "dinamis", "desc": "Rahang tegas + styling: slick back atau undercut klasik."},
    {"code": "R16", "source": "pendukung", "cf": None, "if": [("faceRatio", "lebar"), ("hairTexture", "bergelombang")], "then": "seimbang", "desc": "Bulat + ikal: samping rapi dengan struktur atas seimbang."},
    {"code": "R17", "source": "pendukung", "cf": None, "if": [("faceRatio", "lebar"), ("hairTexture", "keriting")], "then": "dinamis", "desc": "Bulat + keriting: curly taper dengan sisi terkendali."},
    {"code": "R18", "source": "pendukung", "cf": None, "if": [("faceRatio", "lebar"), ("maintenance", "styling")], "then": "seimbang", "desc": "Bulat + styling: taper quiff untuk efek memanjangkan wajah."},
    {"code": "R19", "source": "pendukung", "cf": None, "if": [("hairTexture", "lurus"), ("maintenance", "praktis"), ("hairVolume", "sedang")], "then": "minimalis", "desc": "Lurus praktis: french crop atau crew cut."},
    {"code": "R20", "source": "pendukung", "cf": None, "if": [("hairTexture", "lurus"), ("maintenance", "styling"), ("hairVolume", "tebal")], "then": "dinamis", "desc": "Lurus tebal styling: undercut klasik atau slick back."},
    {"code": "R21", "source": "pendukung", "cf": None, "if": [("faceRatio", "memanjang"), ("maintenance", "praktis")], "then": "seimbang", "desc": "Lonjong + praktis: medium crop taper berponi."},
    {"code": "R22", "source": "pendukung", "cf": None, "if": [("faceRatio", "memanjang"), ("hairTexture", "keriting")], "then": "seimbang", "desc": "Lonjong + keriting: jaga samping tidak terlalu tipis."},
    {"code": "R23", "source": "pendukung", "cf": None, "if": [("hairVolume", "tebal"), ("maintenance", "praktis")], "then": "seimbang", "desc": "Tebal + praktis: textured layered top untuk mengurangi bulk."},
    {"code": "R24", "source": "pendukung", "cf": None, "if": [("hairVolume", "sedang"), ("maintenance", "sedang")], "then": "seimbang", "desc": "Kondisi seimbang: taper medium atau side part."},
]


def eval_mf(x: float, mf_spec: Tuple[str, tuple]) -> float:
    kind, params = mf_spec
    return trimf(x, params) if kind == "tri" else trapmf(x, params)


def detect_face_shape(face_ratio: float, jaw: float) -> str:
    if face_ratio >= 1.52:
        return "lonjong"
    if jaw >= 6.8:
        return "persegi"
    if face_ratio <= 1.24 and jaw < 6.0:
        return "bulat"
    return "oval"


def run_fuzzy(face_ratio: float, jaw: float, texture: float, volume: float, maintenance: float,
              face_override: Optional[str], back_head: str, growth: str, length_pref: str, occasion_pref: str) -> Dict:
    values = {
        "faceRatio": face_ratio,
        "jawSharpness": jaw,
        "hairTexture": texture,
        "hairVolume": volume,
        "maintenance": maintenance,
    }
    fuzz = {
        var: {term: round(eval_mf(val, spec), 4) for term, spec in MF_DEFS[var].items()}
        for var, val in values.items()
    }
    active_rules = []
    out_strength = {"minimalis": 0.0, "seimbang": 0.0, "dinamis": 0.0}
    for r in FUZZY_RULES:
        mus = [fuzz[v][t] for v, t in r["if"]]
        alpha = min(mus) if mus else 0.0
        if alpha > 0:
            active_rules.append({**r, "alpha": round(alpha, 3)})
            out_strength[r["then"]] = max(out_strength[r["then"]], alpha)

    z_grid = np.linspace(0, 100, 201)
    agg = np.zeros_like(z_grid)
    for i, z in enumerate(z_grid):
        mu_agg = 0.0
        for term, strength in out_strength.items():
            if strength > 0:
                mu_agg = max(mu_agg, min(strength, eval_mf(float(z), MF_DEFS["styleIndex"][term])))
        agg[i] = mu_agg

    denom = float(np.sum(agg))
    num = float(np.sum(z_grid * agg))
    centroid = (num / denom) if denom > 0 else 50.0
    category = "Minimalis" if centroid < 38 else ("Dinamis" if centroid > 62 else "Seimbang")
    face_key = face_override or detect_face_shape(face_ratio, jaw)

    tex_label = "lurus" if texture <= 3.5 else ("keriting" if texture >= 6.8 else "bergelombang")
    vol_label = "tipis" if volume <= 3.5 else ("tebal" if volume >= 6.8 else "sedang")

    ranked = []
    for s in HAIRSTYLES:
        c_score = max(0.0, 100.0 - abs(centroid - s["z_target"]) * 1.35)
        f_score = 100.0 if face_key in s["faces"] else 42.0
        t_score = 100.0 if (tex_label in s["textures"] and vol_label in s["volumes"]) else (
            76.0 if (tex_label in s["textures"] or vol_label in s["volumes"]) else 45.0
        )
        p_score = 92.0
        if s["length"] != length_pref:
            p_score -= 18.0
        if s["occasion"] != occasion_pref and s["occasion"] != "serbaguna":
            p_score -= 12.0
        if growth not in s["growth"] and "fleksibel" not in s["growth"]:
            p_score -= 10.0
        total = round(0.32 * c_score + 0.30 * f_score + 0.23 * t_score + 0.15 * max(35.0, p_score))
        ranked.append({**s, "score": total})
    ranked.sort(key=lambda item: item["score"], reverse=True)

    warnings = []
    if face_key == "bulat" and tex_label == "lurus":
        warnings.append("Wajah bulat + rambut lurus: hindari samping terlalu tipis (gunakan taper rapi).")
    if face_key == "bulat" and vol_label == "tebal":
        warnings.append("Wajah bulat + rambut sangat tebal: kurangi volume atas dan samping agar kepala tidak melebar.")
    if face_key == "lonjong":
        warnings.append("Wajah lonjong: hindari atas terlalu tinggi dan samping terlalu tipis/high fade.")
    if vol_label == "tipis":
        warnings.append("Rambut tipis: hindari penipisan agresif agar kulit kepala di dahi tidak terlihat tembus.")

    head_notes = []
    if back_head == "rata":
        head_notes.append("Kepala belakang rata: beri sedikit layer bervolume di area crown belakang.")
    else:
        head_notes.append("Kepala belakang menonjol: rapikan gradasi belakang mengikuti kontur tengkuk.")
    if growth != "fleksibel":
        head_notes.append(f"Arah tumbuh cenderung {growth}: selaraskan belahan/model agar mudah jatuh alami.")

    return {
        "face_key": face_key,
        "face_label": FACE_SHAPES[face_key]["label"],
        "fuzz": fuzz,
        "active_rules": sorted(active_rules, key=lambda x: x["alpha"], reverse=True),
        "out_strength": out_strength,
        "z_grid": z_grid,
        "agg": agg,
        "centroid": round(centroid, 2),
        "num": round(num, 2),
        "denom": round(denom, 2),
        "category": category,
        "ranked": ranked,
        "warnings": warnings,
        "head_notes": head_notes,
        "tex_label": tex_label,
        "vol_label": vol_label,
    }


# ---------------------------------------------------------------------------
# 3. MESIN FORWARD & BACKWARD CHAINING
# ---------------------------------------------------------------------------

CHAINING_RULES = [
    # Aturan antara (Strategi Gradasi)
    {"code": "FC-G1", "source": "wawancara", "cf": 0.80, "if": {"bentuk_wajah": "bulat", "jenis_rambut": "lurus"}, "then": ("strategi", "taper_rapi"), "desc": "Bulat + lurus memerlukan samping taper rapi, hindari terlalu tipis."},
    {"code": "FC-G2", "source": "wawancara", "cf": None, "if": {"bentuk_wajah": "bulat", "ketebalan": "tebal"}, "then": ("strategi", "kurangi_bulk"), "desc": "Bulat + tebal memerlukan pengurangan volume atas dan samping."},
    {"code": "FC-G3", "source": "wawancara", "cf": None, "if": {"bentuk_wajah": "persegi"}, "then": ("strategi", "proporsional_persegi"), "desc": "Wajah persegi memakai samping tidak terlalu tipis agar seimbang."},
    {"code": "FC-G4", "source": "wawancara", "cf": None, "if": {"bentuk_wajah": "lonjong", "ketebalan": "tipis"}, "then": ("strategi", "hindari_high_fade"), "desc": "Lonjong + tipis menghindari high fade dan menjaga poni penuh."},
    {"code": "FC-G5", "source": "wawancara", "cf": None, "if": {"bentuk_wajah": "lonjong"}, "then": ("strategi", "seimbangkan_panjang"), "desc": "Wajah lonjong diberi poni atau volume samping proporsional."},
    {"code": "FC-G6", "source": "wawancara", "cf": 0.75, "if": {"perawatan": "sedang"}, "then": ("strategi", "taper_fleksibel"), "desc": "Taper dengan panjang medium aman untuk hampir semua bentuk wajah."},
    # Aturan kesimpulan model
    {"code": "FC-M1", "source": "wawancara", "cf": 0.75, "if": {"strategi": "taper_fleksibel"}, "then": ("model", "Taper Medium Serbaguna"), "desc": "Rekomendasi serbaguna keyakinan 70-80%."},
    {"code": "FC-M2", "source": "wawancara", "cf": 0.80, "if": {"strategi": "taper_rapi", "perawatan": "praktis"}, "then": ("model", "French Crop / Textured Crop"), "desc": "Samping taper rapi dan praktis ditata."},
    {"code": "FC-M3", "source": "wawancara", "cf": None, "if": {"strategi": "kurangi_bulk"}, "then": ("model", "Textured Layered Top (Kurangi Bulk)"), "desc": "Fokus mengurangi bulk pada rambut tebal."},
    {"code": "FC-M4", "source": "wawancara", "cf": None, "if": {"strategi": "proporsional_persegi"}, "then": ("model", "Classic Crew Cut"), "desc": "Model klasik tegas untuk wajah persegi."},
    {"code": "FC-M5", "source": "wawancara", "cf": None, "if": {"strategi": "seimbangkan_panjang", "ketebalan": "sedang"}, "then": ("model", "Korean Two-Block"), "desc": "Layer atas berponi menyeimbangkan wajah lonjong."},
    {"code": "FC-M6", "source": "wawancara", "cf": None, "if": {"strategi": "hindari_high_fade"}, "then": ("model", "Medium Crop Taper"), "desc": "Aturan W05 untuk wajah lonjong + tipis."},
    {"code": "FC-M7", "source": "pendukung", "cf": None, "if": {"jenis_rambut": "keriting"}, "then": ("model", "Defined Curly Taper"), "desc": "Mengendalikan volume alami rambut keriting."},
    {"code": "FC-M8", "source": "pendukung", "cf": None, "if": {"perawatan": "praktis"}, "then": ("model", "Modern Mullet"), "desc": "Model populer paling sering diminta di barbershop."},
    {"code": "FC-M9", "source": "pendukung", "cf": None, "if": {"perawatan": "styling", "jenis_rambut": "lurus"}, "then": ("model", "Modern Taper Quiff"), "desc": "Cocok bagi pengguna yang rajin menata rambut."},
    {"code": "FC-M10", "source": "pendukung", "cf": None, "if": {"arah_tumbuh": "kesamping"}, "then": ("model", "Classic Side Part"), "desc": "Selaras dengan arah tumbuh ke samping."},
    {"code": "FC-M11", "source": "pendukung", "cf": None, "if": {"arah_tumbuh": "kebelakang", "perawatan": "styling"}, "then": ("model", "Textured Slick Back"), "desc": "Slick back lebih mudah saat arah tumbuh ke belakang."},
    {"code": "FC-M12", "source": "pendukung", "cf": None, "if": {"bentuk_wajah": "oval", "ketebalan": "tebal"}, "then": ("model", "Undercut Klasik"), "desc": "Wajah oval tebal memberi kontras rapi."},
]


def extract_facts(face_key: str, texture: float, volume: float, maintenance: float, back_head: str, growth: str) -> Dict[str, str]:
    return {
        "bentuk_wajah": face_key,
        "jenis_rambut": "lurus" if texture <= 3.5 else ("keriting" if texture >= 6.8 else "ikal"),
        "ketebalan": "tipis" if volume <= 3.5 else ("tebal" if volume >= 6.8 else "sedang"),
        "perawatan": "praktis" if maintenance <= 3.5 else ("styling" if maintenance >= 6.8 else "sedang"),
        "kepala_belakang": back_head,
        "arah_tumbuh": growth,
    }


def run_forward_chaining(initial_facts: Dict[str, str]):
    wm = dict(initial_facts)
    fired = set()
    steps = []
    concluded = []
    iteration = 0
    while True:
        iteration += 1
        progress = False
        for r in CHAINING_RULES:
            if r["code"] in fired:
                continue
            if all(wm.get(k) == v for k, v in r["if"].items()):
                fired.add(r["code"])
                k_out, v_out = r["then"]
                if k_out == "model":
                    concluded.append({"model": v_out, "code": r["code"], "source": r["source"], "cf": r["cf"], "desc": r["desc"]})
                else:
                    wm[k_out] = v_out
                steps.append({"iterasi": iteration, "aturan": r["code"], "kondisi": str(r["if"]), "fakta_baru": f"{k_out} = {v_out}", "sumber": r["source"]})
                progress = True
        if not progress or iteration > 10:
            break
    return concluded, steps, wm


def run_backward_chaining(goal_model: str, facts: Dict[str, str]):
    goal_rules = [r for r in CHAINING_RULES if r["then"] == ("model", goal_model)]
    traces = []
    proven = False
    missing_all = []
    for r in goal_rules:
        detail = []
        ok_count = 0
        for k, req_val in r["if"].items():
            if k in facts:
                ok = facts[k] == req_val
                detail.append({"label": f"{k} = {req_val}", "ok": ok, "actual": facts[k]})
                if ok:
                    ok_count += 1
                else:
                    missing_all.append(f"{k} harus '{req_val}' (saat ini '{facts[k]}')")
            else:
                sub_rules = [sr for sr in CHAINING_RULES if sr["then"] == (k, req_val)]
                sub_ok = False
                for sr in sub_rules:
                    if all(facts.get(sk) == sv for sk, sv in sr["if"].items()):
                        sub_ok = True
                        break
                detail.append({"label": f"Sub-goal {k} = {req_val}", "ok": sub_ok, "actual": "terpenuhi" if sub_ok else "belum"})
                if sub_ok:
                    ok_count += 1
                else:
                    missing_all.append(f"Syarat antara {k} = {req_val} belum terpenuhi")
        all_ok = ok_count == len(r["if"])
        if all_ok:
            proven = True
        traces.append({"code": r["code"], "source": r["source"], "desc": r["desc"], "ok": all_ok, "detail": detail})
    return proven, traces, list(dict.fromkeys(missing_all))


# ---------------------------------------------------------------------------
# 4. ANTARMUKA STREAMLIT
# ---------------------------------------------------------------------------

if "history" not in st.session_state:
    st.session_state.history = []

st.title("✂️ RambutPakar — Sistem Pakar Gaya Rambut Pria")
st.caption("Fuzzy Mamdani · Forward Chaining (Data-Driven) · Backward Chaining (Goal-Driven) · Basis wawancara praktisi barbershop.")

with st.sidebar:
    st.header("Parameter Pengguna")
    user_name = st.text_input("Nama pengguna (opsional)", placeholder="Raka / Dimas")
    shape_opt = st.selectbox(
        "Bentuk wajah",
        options=["auto", "oval", "bulat", "persegi", "lonjong"],
        format_func=lambda x: "Deteksi otomatis dari rasio" if x == "auto" else FACE_SHAPES[x]["label"],
    )
    default_ratio = FACE_SHAPES[shape_opt]["ratio"] if shape_opt != "auto" else 1.38
    default_jaw = FACE_SHAPES[shape_opt]["jaw"] if shape_opt != "auto" else 4.8
    face_ratio = st.slider("Rasio panjang-lebar wajah", 1.0, 1.8, float(default_ratio), 0.01)
    jaw = st.slider("Ketegasan garis rahang & dahi", 0.0, 10.0, float(default_jaw), 0.1)
    texture = st.slider("Jenis rambut (0 Lurus - 5 Ikal - 10 Keriting)", 0.0, 10.0, 3.2, 0.1)
    volume = st.slider("Ketebalan rambut (0 Tipis - 10 Tebal)", 0.0, 10.0, 5.2, 0.1)
    maintenance = st.slider("Kerajinan styling harian (0 Praktis - 10 Rajin)", 0.0, 10.0, 4.8, 0.1)
    back_head = st.radio("Kepala bagian belakang", ["rata", "menonjol"], horizontal=True)
    growth = st.selectbox("Arah tumbuh rambut", ["fleksibel", "kedepan", "kesamping", "kebelakang"])
    length_pref = st.radio("Preferensi panjang", ["pendek", "sedang", "panjang"], index=1, horizontal=True)
    occasion_pref = st.radio("Suasana utama", ["kasual", "serbaguna", "formal"], index=1, horizontal=True)

res = run_fuzzy(
    face_ratio, jaw, texture, volume, maintenance,
    None if shape_opt == "auto" else shape_opt,
    back_head, growth, length_pref, occasion_pref,
)
facts = extract_facts(res["face_key"], texture, volume, maintenance, back_head, growth)

tab_fwd, tab_bwd, tab_kb, tab_hist = st.tabs([
    "Forward (Fuzzy & Maju)",
    "Backward (Uji Hipotesis)",
    "Basis Aturan & Katalog",
    f"Riwayat ({len(st.session_state.history)})",
])

with tab_fwd:
    st.subheader("Forward Chaining & Fuzzy Mamdani (Data-Driven)")
    c1, c2, c3, c4 = st.columns(4)
    c1.metric("Bentuk Wajah", res["face_label"])
    c2.metric("Centroid (z*)", f"{res['centroid']:.2f}")
    c3.metric("Aturan Fuzzy Aktif", f"{len(res['active_rules'])} / {len(FUZZY_RULES)}")
    c4.metric("Skor Utama", f"{res['ranked'][0]['score']}%")

    if st.button("Simpan ke Riwayat"):
        st.session_state.history.insert(0, {
            "Waktu": datetime.now().strftime("%Y-%m-%d %H:%M"),
            "Nama": user_name or "Pengunjung",
            "Wajah": res["face_label"],
            "Model Utama": res["ranked"][0]["name"],
            "Centroid": res["centroid"],
            "Skor (%)": res["ranked"][0]["score"],
        })
        st.success("Tersimpan ke riwayat sesi.")

    st.markdown("#### Rekomendasi Teratas")
    for idx, item in enumerate(res["ranked"][:5], start=1):
        with st.container(border=True):
            st.markdown(f"**{idx}. {item['name']}** — Skor {item['score']}% · {item['fade']} · {item['length'].capitalize()}")
            st.write(item["summary"])

    if res["warnings"]:
        st.warning("\\n".join(f"- {w}" for w in res["warnings"]))
    if res["head_notes"]:
        st.info("\\n".join(f"- {n}" for n in res["head_notes"]))

    st.markdown("#### Jejak Penalaran Forward Chaining")
    concluded, steps, _ = run_forward_chaining(facts)
    if steps:
        st.dataframe(pd.DataFrame(steps), use_container_width=True)

    st.markdown("#### Kurva Defuzzifikasi Centroid")
    fig, ax = plt.subplots(figsize=(8, 2.8))
    ax.fill_between(res["z_grid"], res["agg"], color="#1B4D3E", alpha=0.22)
    ax.plot(res["z_grid"], res["agg"], color="#1B4D3E", linewidth=2)
    ax.axvline(res["centroid"], color="#9A6B2F", linestyle="--", linewidth=2, label=f"z* = {res['centroid']:.2f}")
    ax.set_xlabel("Indeks Gaya (0-100)")
    ax.set_ylabel("Derajat Keanggotaan")
    ax.set_ylim(0, 1.05)
    ax.legend()
    st.pyplot(fig)
    plt.close(fig)

with tab_bwd:
    st.subheader("Backward Chaining (Goal-Driven)")
    goal_options = [s["name"] for s in HAIRSTYLES]
    goal_model = st.selectbox("Pilih hipotesis model rambut target:", goal_options)
    proven, traces, missing = run_backward_chaining(goal_model, facts)
    if proven:
        st.success(f"Status: TERBUKTI — Model {goal_model} sesuai dengan fakta kondisi Anda.")
    else:
        st.error(f"Status: BELUM TERBUKTI — Beberapa syarat {goal_model} belum terpenuhi.")
        if missing:
            st.write("Syarat yang belum cocok:", missing)

    for tr in traces:
        with st.expander(f"Aturan {tr['code']} ({tr['source']}) — {'LULUS' if tr['ok'] else 'BELUM LULUS'}", expanded=True):
            st.write(tr["desc"])
            for d in tr["detail"]:
                st.write(f"- {'✅' if d['ok'] else '❌'} {d['label']} (saat ini: {d['actual']})")

with tab_kb:
    st.subheader("Basis Aturan Fuzzy IF-THEN (W01-W07 Wawancara + R08-R24 Pendukung)")
    st.dataframe(pd.DataFrame([
        {"Kode": r["code"], "Sumber": r["source"], "CF": r["cf"] or "-", "Premis": str(r["if"]), "Output": r["then"], "Keterangan": r["desc"]}
        for r in FUZZY_RULES
    ]), use_container_width=True)

    st.subheader("Panduan Gradasi Samping (Wawancara Barber)")
    st.dataframe(pd.DataFrame(FADE_GUIDE, columns=["Jenis", "Ukuran", "Catatan"]), use_container_width=True)

with tab_hist:
    st.subheader("Riwayat Konsultasi")
    if not st.session_state.history:
        st.write("Belum ada riwayat tersimpan. Klik 'Simpan ke Riwayat' di tab Forward.")
    else:
        df_h = pd.DataFrame(st.session_state.history)
        st.dataframe(df_h, use_container_width=True)
        st.download_button(
            "Unduh CSV",
            df_h.to_csv(index=False).encode("utf-8"),
            file_name="riwayat-rambutpakar.csv",
            mime="text/csv",
        )
`;

export const REQUIREMENTS_TXT = `streamlit>=1.38.0
numpy>=1.26.0
pandas>=2.0.0
matplotlib>=3.8.0
`;

export const STREAMLIT_FILES: StreamlitFileItem[] = [
  {
    id: 'app',
    filename: 'streamlit_app.py',
    label: 'streamlit_app.py',
    description: 'Satu file Python mandiri siap tempel langsung ke editor GitHub / Streamlit Cloud. Sudah mencakup Fuzzy Mamdani, Forward Chaining, Backward Chaining, katalog 12 model pria, dan riwayat CSV.',
    language: 'python',
    content: STREAMLIT_APP_PY,
  },
  {
    id: 'req',
    filename: 'requirements.txt',
    label: 'requirements.txt',
    description: 'Daftar pustaka Python agar Streamlit Community Cloud dapat memasang dependensi otomatis saat deploy.',
    language: 'text',
    content: REQUIREMENTS_TXT,
  },
];
