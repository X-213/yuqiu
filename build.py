"""把 src 中的源码合并成可离线运行的 index.html。"""
import json
from pathlib import Path
from urllib.parse import quote
from src.art import art

ROOT = Path(__file__).resolve().parent

def read(name):
    return (ROOT / "src" / name).read_text(encoding="utf-8-sig")

def embed(data):
    return json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")

def main():
    bank = json.loads(read("bank.json"))
    pinyin = json.loads(read("pinyin.json"))
    ids = set()
    for row in bank:
        key = row["id"]
        if type(key) is not int or key in ids:
            raise ValueError(f"题目编号重复或不是整数 {key}")
        ids.add(key)
        if row["kind"] not in ("判断", "单选", "多选"):
            raise ValueError(f"题型不正确，编号 {key}")
        if not row["q"].strip() or not row["a"].strip():
            raise ValueError(f"缺少题干或答案，编号 {key}")
        row.setdefault("x", [])
    logo = read("logo.svg").strip()
    content = {
        "COUNT": str(len(bank)), "ICON": quote(logo, safe=""),
        "LOGO": logo, "ART": art(), "CSS": read("ui.css"),
        "BANK": embed(bank), "PINYIN": embed(pinyin), "JS": read("search.js")
    }
    html = read("page.html")
    for key, value in content.items():
        marker = "%%" + key + "%%"
        if marker not in html:
            raise ValueError(f"模板缺少 {marker}")
        html = html.replace(marker, value)
    (ROOT / "index.html").write_bytes(html.encode("utf-8"))
    print(f"已生成 index.html，共 {len(bank)} 题。")

if __name__ == "__main__":
    main()
