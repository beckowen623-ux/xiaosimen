"""Batch 3 national exam importer: 2025 Fujian remaining 6 subjects + 6 provincial Geo/Bio exams + Fujian 2025 English listening audio metadata."""
import json
from pathlib import Path

import pymupdf
from PIL import Image

REPO = Path(r"C:\Users\admin\Documents\ChatGPT\爱丽克丝的小站开发\xiaosimen")
PDF25_ROOT = Path(r"D:\资料归档\审计\相关基础知识\2025-2026全国各地中考真题汇总\2025年全国各地中考真题汇总（完整版）")
FJ_ZIP_DIR = Path(r"C:\Users\admin\.gemini\antigravity\brain\29cadd15-8415-49e0-a0d0-79eb37509c3b\scratch\fj25_pdfs")
CATALOG_PATH = REPO / "data" / "national-catalog.js"

SUBJECT_LABEL = {
    "chinese": "语文", "math": "数学", "english": "英语", "physics": "物理",
    "chemistry": "化学", "lishi": "历史", "daode": "道法", "dili": "地理", "shengwu": "生物",
}


def pages_range(path, start, end):
    return [(path, p, None) for p in range(start, end + 1)]


P_FJ_CH = PDF25_ROOT / r"福建省\语文（真题+答案）\2025年福建省中考语文真题及答案含评分标准完整版.pdf"
P_FJ_MA = PDF25_ROOT / r"福建省\数学（真题+答案）\2025年福建省中考数学真题及答案含评分标准完整版.pdf"
P_FJ_PH = FJ_ZIP_DIR / "fj-2025-physics.pdf"
P_FJ_CM = FJ_ZIP_DIR / "fj-2025-chemistry.pdf"
P_FJ_LS = FJ_ZIP_DIR / "fj-2025-lishi.pdf"
P_FJ_DD = FJ_ZIP_DIR / "fj-2025-daode.pdf"

P_SH_DL = PDF25_ROOT / r"上海市\地理\2025上海中考地理真题及答案.pdf"
P_YN_DL = PDF25_ROOT / r"云南省\地理\2025年云南省中考地理真题完整版.pdf"
P_HB_DL = PDF25_ROOT / r"河北省\地理（真题+答案）\2025年河北中考地理真题原卷完整版.pdf"
P_SN_DL = PDF25_ROOT / r"陕西省\地理（真题+答案）\2025年陕西省中考地理真题原卷完整版.pdf"
P_GD_SW = PDF25_ROOT / r"广东省\广东省统考\生物（真题+答案）\2025年广东省中考生物真题原卷完整版.pdf"
P_YN_SW = PDF25_ROOT / r"云南省\生物\2025年云南省中考生物真题原卷完整清晰版.pdf"

SPECS = [
    # ---- 2025 Fujian remaining 6 subjects (completing 2025 Fujian all 9 subjects!) ----
    {
        "id": "fj-2025-chinese", "subject": "chinese", "region": "福建", "year": 2025,
        "title": "2025 年福建中考语文", "description": "官方完整原卷与参考答案",
        "q": pages_range(P_FJ_CH, 1, 8) + [(P_FJ_CH, 9, (0.0, 0.24))],
        "a": [(P_FJ_CH, 9, (0.24, 1.0)), (P_FJ_CH, 10, None), (P_FJ_CH, 11, (0.0, 0.155))],
    },
    {
        "id": "fj-2025-math", "subject": "math", "region": "福建", "year": 2025,
        "title": "2025 年福建中考数学", "description": "官方完整原卷与评分标准",
        "q": [(P_FJ_MA, 1, (0.155, 1.0))] + pages_range(P_FJ_MA, 2, 6) + [(P_FJ_MA, 7, (0.0, 0.345))],
        "a": [(P_FJ_MA, 7, (0.345, 1.0))] + pages_range(P_FJ_MA, 8, 13),
    },
    {
        "id": "fj-2025-physics", "subject": "physics", "region": "福建", "year": 2025,
        "title": "2025 年福建中考物理", "description": "官方完整原卷与评分标准",
        "q": pages_range(P_FJ_PH, 1, 8) + [(P_FJ_PH, 9, (0.0, 0.725))],
        "a": [(P_FJ_PH, 9, (0.725, 1.0))] + pages_range(P_FJ_PH, 10, 13),
    },
    {
        "id": "fj-2025-chemistry", "subject": "chemistry", "region": "福建", "year": 2025,
        "title": "2025 年福建中考化学", "description": "官方完整原卷与评分标准",
        "q": pages_range(P_FJ_CM, 1, 6) + [(P_FJ_CM, 7, (0.0, 0.64))],
        "a": [(P_FJ_CM, 7, (0.64, 1.0)), (P_FJ_CM, 8, None), (P_FJ_CM, 9, (0.0, 0.41))],
    },
    {
        "id": "fj-2025-lishi", "subject": "lishi", "region": "福建", "year": 2025,
        "title": "2025 年福建中考历史", "description": "官方完整原卷与评分标准",
        "q": [(P_FJ_LS, 1, (0.41, 1.0))] + pages_range(P_FJ_LS, 2, 9) + [(P_FJ_LS, 10, (0.0, 0.555))],
        "a": [(P_FJ_LS, 10, (0.555, 1.0)), (P_FJ_LS, 11, None), (P_FJ_LS, 12, (0.0, 0.175))],
    },
    {
        "id": "fj-2025-daode", "subject": "daode", "region": "福建", "year": 2025,
        "title": "2025 年福建中考道德与法治", "description": "官方完整原卷与评分标准",
        "q": [(P_FJ_DD, 1, (0.175, 1.0))] + pages_range(P_FJ_DD, 2, 8),
        "a": pages_range(P_FJ_DD, 9, 10),
    },

    # ---- 2025 Provincial Geo & Bio expansion (6) ----
    {
        "id": "sh-2025-dili", "subject": "dili", "region": "上海", "year": 2025,
        "title": "2025 年上海中考地理", "description": "完整原卷与参考答案",
        "q": pages_range(P_SH_DL, 1, 6), "a": pages_range(P_SH_DL, 7, 7),
    },
    {
        "id": "yn-2025-dili", "subject": "dili", "region": "云南", "year": 2025,
        "title": "2025 年云南中考地理", "description": "省级统考高清原卷（可打印）",
        "q": pages_range(P_YN_DL, 1, 8), "a": [],
    },
    {
        "id": "hb-2025-dili", "subject": "dili", "region": "河北", "year": 2025,
        "title": "2025 年河北中考地理", "description": "省级统考高清原卷（可打印）",
        "q": pages_range(P_HB_DL, 1, 8), "a": [],
    },
    {
        "id": "sn-2025-dili", "subject": "dili", "region": "陕西", "year": 2025,
        "title": "2025 年陕西中考地理", "description": "省级统考高清原卷（可打印）",
        "q": pages_range(P_SN_DL, 1, 7), "a": [],
    },
    {
        "id": "gd-2025-shengwu", "subject": "shengwu", "region": "广东", "year": 2025,
        "title": "2025 年广东中考生物", "description": "省级统考高清原卷（可打印）",
        "q": pages_range(P_GD_SW, 1, 7), "a": [],
    },
    {
        "id": "yn-2025-shengwu", "subject": "shengwu", "region": "云南", "year": 2025,
        "title": "2025 年云南中考生物", "description": "省级统考高清原卷（可打印）",
        "q": pages_range(P_YN_SW, 1, 8), "a": [],
    },
]

doc_cache = {}


def get_doc(path):
    key = str(path)
    if key not in doc_cache:
        doc_cache[key] = pymupdf.open(path)
    return doc_cache[key]


def render_page(path, pno, crop, out_path):
    doc = get_doc(path)
    page = doc[pno - 1]
    scale = min(2.4, max(1.6, 1500.0 / max(page.rect.width, 1.0)))
    pix = page.get_pixmap(matrix=pymupdf.Matrix(scale, scale), alpha=False)
    im = Image.frombytes("RGB", [pix.width, pix.height], pix.samples)
    if crop:
        im = im.crop((0, round(im.height * crop[0]), im.width, round(im.height * crop[1])))
    out_path.parent.mkdir(parents=True, exist_ok=True)
    im.save(out_path, "WEBP", quality=84, method=4)


def main():
    raw = CATALOG_PATH.read_text(encoding="utf-8")
    prefix = "window.NATIONAL_CATALOG = "
    idx = raw.index(prefix)
    body = raw[idx + len(prefix):].strip()
    if body.endswith(";"):
        body = body[:-1]
    catalog_obj = json.loads(body)
    papers = catalog_obj["papers"]
    existing_by_id = {p["id"]: i for i, p in enumerate(papers)}

    total_pages = 0
    total_bytes = 0
    for spec in SPECS:
        pid = spec["id"]
        out_dir = REPO / "assets" / "national" / pid
        q_urls, a_urls = [], []
        for idx_q, (path, pno, crop) in enumerate(spec["q"], 1):
            fname = f"p{idx_q:02}.webp"
            out_path = out_dir / fname
            render_page(path, pno, crop, out_path)
            q_urls.append(f"./assets/national/{pid}/{fname}")
            total_pages += 1
            total_bytes += out_path.stat().st_size
        for idx_a, (path, pno, crop) in enumerate(spec["a"], 1):
            fname = f"a{idx_a:02}.webp"
            out_path = out_dir / fname
            render_page(path, pno, crop, out_path)
            a_urls.append(f"./assets/national/{pid}/{fname}")
            total_pages += 1
            total_bytes += out_path.stat().st_size

        entry = {
            "id": pid,
            "subject": spec["subject"],
            "subjectLabel": SUBJECT_LABEL[spec["subject"]],
            "region": spec["region"],
            "year": spec["year"],
            "title": spec["title"],
            "questionCount": 0,
            "pages": q_urls,
            "source": Path(spec["q"][0][0]).name,
            "description": spec["description"],
        }
        if a_urls:
            entry["answerPages"] = a_urls
        if pid in existing_by_id:
            papers[existing_by_id[pid]] = entry
        else:
            papers.append(entry)
            existing_by_id[pid] = len(papers) - 1
        print(f"OK {pid}: {len(q_urls)}q + {len(a_urls)}a")

    # Attach 2025 Fujian English listening audio to fj-2025-english (if present)
    for p in papers:
        if p.get("region") == "福建" and p.get("year") == 2025 and p.get("subject") == "english":
            p["audio"] = "./assets/audio/fj-2025-english.mp3"
            print(f"Attached listening audio to {p['id']}")

    for d in doc_cache.values():
        d.close()

    CATALOG_PATH.write_text(
        prefix + json.dumps(catalog_obj, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )
    print(f"\nDONE Batch 3! {len(SPECS)} papers imported, {total_pages} WebP pages, {total_bytes/1048576:.2f} MB total.")


if __name__ == "__main__":
    main()
