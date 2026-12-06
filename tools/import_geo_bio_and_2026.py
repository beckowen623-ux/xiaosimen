"""Batch 1 (Geo/Bio) + Batch 2 (2026 Tianjin/Shanxi/Suzhou/Yunnan) national exam importer.

Renders audited PDF pages to print-grade WebP images under assets/national/<paper_id>/
and safely merges/updates entries in data/national-catalog.js without touching existing papers.
"""
import json
import os
from pathlib import Path

import pymupdf
from PIL import Image

REPO = Path(r"C:\Users\admin\Documents\ChatGPT\爱丽克丝的小站开发\xiaosimen")
PDF_ROOT = Path(r"D:\资料归档\审计\相关基础知识\2025-2026全国各地中考真题汇总")
CATALOG_PATH = REPO / "data" / "national-catalog.js"

SUBJECT_LABEL = {
    "chinese": "语文",
    "math": "数学",
    "english": "英语",
    "physics": "物理",
    "chemistry": "化学",
    "lishi": "历史",
    "daode": "道法",
    "dili": "地理",
    "shengwu": "生物",
}

# Each page spec is (rel_pdf_path, 1-based page_no, crop_tuple_or_None)
# crop_tuple: (y0_ratio, y1_ratio)
def pages_range(rel, start, end):
    return [(rel, p, None) for p in range(start, end + 1)]


P_FJ_DILI = r"2025年全国各地中考真题汇总（完整版）\福建省\地理（真题+答案）\2025年福建中考地理真题及答案解析完整官方版.pdf"
P_FJ_SW = r"2025年全国各地中考真题汇总（完整版）\福建省\生物（真题+答案）\2025年福建中考生物真题及答案详解完整官方版.pdf"
P_HN_DILI = r"2025年全国各地中考真题汇总（完整版）\湖南省\2025年湖南省中考真题试卷下载\2025年湖南省地理会考真题及答案.pdf"
P_HN_SW = r"2025年全国各地中考真题汇总（完整版）\湖南省\2025年湖南省中考真题试卷下载\2025年湖南省生物会考真题及答案.pdf"
P_JX_DILI = r"2025年全国各地中考真题汇总（完整版）\江西省\地理（真题+答案）\2025年江西中考地理真题及答案完整版.pdf"
P_JX_SW = r"2025年全国各地中考真题汇总（完整版）\江西省\生物（真题+答案）\2025年江西中考生物学真题完整版.pdf"
P_JX_SW_A = r"2025年全国各地中考真题汇总（完整版）\江西省\生物（真题+答案）\2025年江西省中考生物真题答案官方含评分标准.pdf"
P_SZ_DILI = r"2025年全国各地中考真题汇总（完整版）\江苏省\苏州（9科全）\地理（真题+答案）\2025苏州中考地理真题及答案.pdf"
P_CD_DILI = r"2025年全国各地中考真题汇总（完整版）\四川省\2025成都中考真题及答案\2025成都中考地理真题及答案解析.pdf"
P_CD_SW = r"2025年全国各地中考真题汇总（完整版）\四川省\2025成都中考真题及答案\2025成都中考生物真题及答案解析.pdf"
P_CQ_SW = r"2025年全国各地中考真题汇总（完整版）\重庆市\生物\2025年重庆市中考生物真题及答案含评分意见.pdf"

P_SX_SD_Q = r"2026年全国各地中考真题汇总\山西\2026山西中考试题与答案(空白卷)\2026山西中考地理生物试题与答案.pdf"
P_SX_SD_A = r"2026年全国各地中考真题汇总\山西\2026山西中考试题与答案(1)\2026山西中考地理生物试题与答案.pdf"
P_SX_CH = r"2026年全国各地中考真题汇总\山西\2026山西中考语文试卷与答案\2026年山西省初中学业水平考试语文.pdf"
P_SX_MA = r"2026年全国各地中考真题汇总\山西\2026山西中考数学试题与答案\2026年山西省初中学业水平考试数学.pdf"
P_SX_WZ = r"2026年全国各地中考真题汇总\山西\2026山西中考文综试题与答案\2026年山西省初中学业水平考试文综.pdf"
P_SX_LZ = r"2026年全国各地中考真题汇总\山西\2026山西中考理综试卷与答案\2026年山西省初中学业水平考试理综.pdf"

P_TJ_ALL = r"2026年全国各地中考真题汇总\天津\2026天津中考各科试卷及答案解析.pdf"
P_SZ_EN = r"2026年全国各地中考真题汇总\江苏\苏州（官方版试卷及答案无水印版）\2026年苏州英语中考试卷真题及答案解析无水印.pdf"
P_YN_PH = r"2026年全国各地中考真题汇总\云南\2026年云南物理试卷真题.pdf"
P_YN_CH = r"2026年全国各地中考真题汇总\云南\2026年云南化学试卷真题.pdf"

SPECS = [
    # ---- Batch 1: Geography (6) & Biology (6) ----
    {
        "id": "sx-2026-dili", "subject": "dili", "region": "山西", "year": 2026,
        "title": "2026 年山西中考地理", "description": "完整空白原卷与参考答案",
        "q": pages_range(P_SX_SD_Q, 1, 4), "a": pages_range(P_SX_SD_A, 1, 4),
    },
    {
        "id": "sx-2026-shengwu", "subject": "shengwu", "region": "山西", "year": 2026,
        "title": "2026 年山西中考生物", "description": "完整空白原卷与参考答案",
        "q": pages_range(P_SX_SD_Q, 5, 8), "a": pages_range(P_SX_SD_A, 5, 8),
    },
    {
        "id": "fj-2025-dili", "subject": "dili", "region": "福建", "year": 2025,
        "title": "2025 年福建中考地理", "description": "完整原卷与官方参考答案",
        "q": pages_range(P_FJ_DILI, 1, 9) + [(P_FJ_DILI, 10, (0.0, 0.10))],
        "a": [(P_FJ_DILI, 10, (0.10, 1.0)), (P_FJ_DILI, 11, None)],
    },
    {
        "id": "fj-2025-shengwu", "subject": "shengwu", "region": "福建", "year": 2025,
        "title": "2025 年福建中考生物", "description": "完整原卷与官方参考答案",
        "q": pages_range(P_FJ_SW, 1, 5) + [(P_FJ_SW, 6, (0.0, 0.49))],
        "a": [(P_FJ_SW, 6, (0.49, 1.0)), (P_FJ_SW, 7, None)],
    },
    {
        "id": "hn-2025-dili", "subject": "dili", "region": "湖南", "year": 2025,
        "title": "2025 年湖南中考地理", "description": "省级统考完整原卷与评分标准",
        "q": pages_range(P_HN_DILI, 1, 8), "a": pages_range(P_HN_DILI, 9, 9),
    },
    {
        "id": "hn-2025-shengwu", "subject": "shengwu", "region": "湖南", "year": 2025,
        "title": "2025 年湖南中考生物", "description": "省级统考完整原卷与评分标准",
        "q": pages_range(P_HN_SW, 1, 6), "a": pages_range(P_HN_SW, 7, 7),
    },
    {
        "id": "jx-2025-dili", "subject": "dili", "region": "江西", "year": 2025,
        "title": "2025 年江西中考地理", "description": "省级统考完整原卷与参考答案",
        "q": pages_range(P_JX_DILI, 1, 4), "a": pages_range(P_JX_DILI, 5, 5),
    },
    {
        "id": "jx-2025-shengwu", "subject": "shengwu", "region": "江西", "year": 2025,
        "title": "2025 年江西中考生物", "description": "省级统考完整原卷与官方评分标准",
        "q": pages_range(P_JX_SW, 1, 4), "a": pages_range(P_JX_SW_A, 1, 1),
    },
    {
        "id": "sz-2025-dili", "subject": "dili", "region": "苏州", "year": 2025,
        "title": "2025 年苏州中考地理", "description": "完整原卷与参考答案",
        "q": pages_range(P_SZ_DILI, 1, 10), "a": pages_range(P_SZ_DILI, 11, 11),
    },
    {
        "id": "cd-2025-dili", "subject": "dili", "region": "成都", "year": 2025,
        "title": "2025 年成都中考地理", "description": "完整原卷与参考答案",
        "q": pages_range(P_CD_DILI, 1, 8), "a": pages_range(P_CD_DILI, 9, 9),
    },
    {
        "id": "cd-2025-shengwu", "subject": "shengwu", "region": "成都", "year": 2025,
        "title": "2025 年成都中考生物", "description": "完整原卷与参考答案",
        "q": pages_range(P_CD_SW, 1, 8), "a": pages_range(P_CD_SW, 9, 9),
    },
    {
        "id": "cq-2025-shengwu", "subject": "shengwu", "region": "重庆", "year": 2025,
        "title": "2025 年重庆中考生物", "description": "完整原卷与官方评分意见",
        "q": [(P_CQ_SW, p, None) for p in [1, 2, 3, 4, 6, 7]],
        "a": [(P_CQ_SW, 8, None)],
    },

    # ---- Batch 2: 2026 Tianjin (7) ----
    {
        "id": "tj-2026-chinese", "subject": "chinese", "region": "天津", "year": 2026,
        "title": "2026 年天津中考语文", "description": "官方完整原卷与参考答案",
        "q": pages_range(P_TJ_ALL, 1, 8), "a": pages_range(P_TJ_ALL, 9, 10),
    },
    {
        "id": "tj-2026-math", "subject": "math", "region": "天津", "year": 2026,
        "title": "2026 年天津中考数学", "description": "官方完整原卷与参考答案",
        "q": pages_range(P_TJ_ALL, 11, 18), "a": pages_range(P_TJ_ALL, 19, 23),
    },
    {
        "id": "tj-2026-english", "subject": "english", "region": "天津", "year": 2026,
        "title": "2026 年天津中考英语", "description": "官方完整原卷与参考答案",
        "q": pages_range(P_TJ_ALL, 24, 33), "a": pages_range(P_TJ_ALL, 34, 34),
    },
    {
        "id": "tj-2026-chemistry", "subject": "chemistry", "region": "天津", "year": 2026,
        "title": "2026 年天津中考化学", "description": "官方完整原卷与参考答案",
        "q": pages_range(P_TJ_ALL, 35, 44), "a": pages_range(P_TJ_ALL, 45, 46),
    },
    {
        "id": "tj-2026-physics", "subject": "physics", "region": "天津", "year": 2026,
        "title": "2026 年天津中考物理", "description": "官方完整原卷与参考答案",
        "q": pages_range(P_TJ_ALL, 47, 56), "a": pages_range(P_TJ_ALL, 57, 58),
    },
    {
        "id": "tj-2026-daode", "subject": "daode", "region": "天津", "year": 2026,
        "title": "2026 年天津中考道德与法治", "description": "官方完整原卷与参考答案",
        "q": pages_range(P_TJ_ALL, 59, 66), "a": pages_range(P_TJ_ALL, 67, 67),
    },
    {
        "id": "tj-2026-lishi", "subject": "lishi", "region": "天津", "year": 2026,
        "title": "2026 年天津中考历史", "description": "官方完整原卷与参考答案",
        "q": pages_range(P_TJ_ALL, 68, 75), "a": pages_range(P_TJ_ALL, 76, 77),
    },

    # ---- Batch 2: 2026 Shanxi (6) ----
    {
        "id": "sx-2026-chinese", "subject": "chinese", "region": "山西", "year": 2026,
        "title": "2026 年山西中考语文", "description": "完整空白原卷与参考答案",
        "q": pages_range(P_SX_CH, 2, 5), "a": pages_range(P_SX_CH, 6, 9),
    },
    {
        "id": "sx-2026-math", "subject": "math", "region": "山西", "year": 2026,
        "title": "2026 年山西中考数学", "description": "完整空白原卷与参考答案",
        "q": pages_range(P_SX_MA, 2, 7), "a": pages_range(P_SX_MA, 8, 13),
    },
    {
        "id": "sx-2026-lishi", "subject": "lishi", "region": "山西", "year": 2026,
        "title": "2026 年山西中考历史", "description": "完整空白原卷与参考答案",
        "q": pages_range(P_SX_WZ, 2, 5) + [(P_SX_WZ, 6, (0.0, 0.62))],
        "a": pages_range(P_SX_WZ, 11, 14) + [(P_SX_WZ, 15, (0.0, 0.645))],
    },
    {
        "id": "sx-2026-daode", "subject": "daode", "region": "山西", "year": 2026,
        "title": "2026 年山西中考道德与法治", "description": "完整空白原卷与参考答案",
        "q": [(P_SX_WZ, 6, (0.62, 1.0))] + pages_range(P_SX_WZ, 7, 10),
        "a": [(P_SX_WZ, 15, (0.645, 1.0))] + pages_range(P_SX_WZ, 16, 19),
    },
    {
        "id": "sx-2026-chemistry", "subject": "chemistry", "region": "山西", "year": 2026,
        "title": "2026 年山西中考化学", "description": "完整空白原卷与参考答案",
        "q": [(P_SX_LZ, 2, None), (P_SX_LZ, 4, None), (P_SX_LZ, 5, None), (P_SX_LZ, 6, (0.0, 0.515))],
        "a": [(P_SX_LZ, 10, None), (P_SX_LZ, 12, None), (P_SX_LZ, 13, None), (P_SX_LZ, 14, (0.0, 0.515))],
    },
    {
        "id": "sx-2026-physics", "subject": "physics", "region": "山西", "year": 2026,
        "title": "2026 年山西中考物理", "description": "完整空白原卷与参考答案",
        "q": [(P_SX_LZ, 3, None), (P_SX_LZ, 6, (0.515, 1.0)), (P_SX_LZ, 7, None), (P_SX_LZ, 8, None), (P_SX_LZ, 9, None)],
        "a": [(P_SX_LZ, 11, None), (P_SX_LZ, 14, (0.515, 1.0)), (P_SX_LZ, 15, None), (P_SX_LZ, 16, None), (P_SX_LZ, 17, None)],
    },

    # ---- Batch 2: 2026 Suzhou English (1) & Yunnan Physics/Chemistry (2) ----
    {
        "id": "sz-2026-english", "subject": "english", "region": "苏州", "year": 2026,
        "title": "2026 年苏州中考英语", "description": "官方无水印完整原卷与参考答案",
        "q": pages_range(P_SZ_EN, 1, 8), "a": pages_range(P_SZ_EN, 9, 9),
    },
    {
        "id": "yn-2026-physics", "subject": "physics", "region": "云南", "year": 2026,
        "title": "2026 年云南中考物理", "description": "高清完整原卷（可打印）",
        "q": pages_range(P_YN_PH, 1, 8), "a": [],
    },
    {
        "id": "yn-2026-chemistry", "subject": "chemistry", "region": "云南", "year": 2026,
        "title": "2026 年云南中考化学", "description": "高清完整原卷（可打印）",
        "q": pages_range(P_YN_CH, 1, 8), "a": [],
    },
]

doc_cache = {}


def get_doc(rel):
    if rel not in doc_cache:
        p = PDF_ROOT / rel
        if not p.exists():
            raise FileNotFoundError(f"Missing PDF: {p}")
        doc_cache[rel] = pymupdf.open(p)
    return doc_cache[rel]


def render_page(rel, pno, crop, out_path):
    doc = get_doc(rel)
    page = doc[pno - 1]
    scale = min(2.4, max(1.6, 1500.0 / max(page.rect.width, 1.0)))
    pix = page.get_pixmap(matrix=pymupdf.Matrix(scale, scale), alpha=False)
    im = Image.frombytes("RGB", [pix.width, pix.height], pix.samples)
    if crop:
        y0 = round(im.height * crop[0])
        y1 = round(im.height * crop[1])
        im = im.crop((0, y0, im.width, y1))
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
        for idx_q, (rel, pno, crop) in enumerate(spec["q"], 1):
            fname = f"p{idx_q:02}.webp"
            out_path = out_dir / fname
            render_page(rel, pno, crop, out_path)
            q_urls.append(f"./assets/national/{pid}/{fname}")
            total_pages += 1
            total_bytes += out_path.stat().st_size
        for idx_a, (rel, pno, crop) in enumerate(spec["a"], 1):
            fname = f"a{idx_a:02}.webp"
            out_path = out_dir / fname
            render_page(rel, pno, crop, out_path)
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

    for d in doc_cache.values():
        d.close()

    CATALOG_PATH.write_text(
        prefix + json.dumps(catalog_obj, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )
    print(f"\nDONE! {len(SPECS)} papers imported, {total_pages} WebP pages, {total_bytes/1048576:.2f} MB total.")


if __name__ == "__main__":
    main()
