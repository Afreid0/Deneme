"""Kurultay kuralina gore (A4, 12 punto Times New Roman, <=200 kelime) Word ozetleri uretir."""
import re, os
from docx import Document
from docx.shared import Pt, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
HERE = os.path.dirname(os.path.abspath(__file__))

def para(doc, text, bold=False, italic=False, align=WD_ALIGN_PARAGRAPH.JUSTIFY, space_after=6):
    p = doc.add_paragraph(); p.alignment = align; p.paragraph_format.space_after = Pt(space_after)
    for part in re.split(r"(\*\*[^*]+\*\*)", text):
        if not part: continue
        r = p.add_run(part.strip("*")); r.bold = bold or part.startswith("**"); r.italic = italic
    return p

def build(md_path, out_path):
    lines = [l.rstrip() for l in open(md_path, encoding="utf-8") if l.strip()]
    title = lines[0].lstrip("# ").strip(); body = lines[1]; kw = lines[2]
    doc = Document()
    sec = doc.sections[0]; sec.page_height, sec.page_width = Cm(29.7), Cm(21.0)
    for m in ("top_margin", "bottom_margin", "left_margin", "right_margin"): setattr(sec, m, Cm(2.5))
    st = doc.styles["Normal"]; st.font.name = "Times New Roman"; st.font.size = Pt(12)
    st.element.rPr.rFonts.set(qn("w:eastAsia"), "Times New Roman")
    tr_upper = title.replace("i", "İ").replace("ı", "I").upper()  # Turkce buyuk harf
    para(doc, tr_upper, bold=True, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=12)
    para(doc, "[Yazar 1 Ad SOYAD]¹, [Yazar 2 Ad SOYAD]¹", align=WD_ALIGN_PARAGRAPH.CENTER, space_after=0)
    para(doc, "¹ Kocaeli Üniversitesi, Havacılık ve Uzay Mühendisliği Bölümü, Kocaeli", italic=True, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=0)
    para(doc, "[yazışma e-posta adresi]", italic=True, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=18)
    para(doc, "ÖZET", bold=True, align=WD_ALIGN_PARAGRAPH.CENTER)
    para(doc, body)
    para(doc, kw.replace("**Anahtar Kelimeler:**", "**Anahtar Kelimeler:**"))
    doc.save(out_path)
    return len(body.split()), len((title + " " + body + " " + kw.replace("*", "")).split())

for src, out in [("../konu3_ga_dizilim/OZET_200.md", "Bildiri_Ozeti_GA_Kompozit_Dizilim.docx"),
                 ("../konu4_topoloji/OZET_200.md", "Bildiri_Ozeti_Topoloji_IHA_Braket.docx")]:
    n_body, n_all = build(os.path.join(HERE, src), os.path.join(HERE, out))
    print(out, "| ozet:", n_body, "kelime | toplam:", n_all)
