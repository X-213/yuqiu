"""从指定目录下的两份原始课件中读取题库，输出到 tools/data.json。"""
from pathlib import Path
import json
import sys
from docx import Document
from openpyxl import load_workbook

if len(sys.argv) != 2:
    raise SystemExit('用法为 python tools/extract.py "原始资料所在目录"')
folder = Path(sys.argv[1])
doc = Document(folder / "8.羽毛球-2.docx")
book = load_workbook(folder / "8.羽毛球题库.xlsx", read_only=True, data_only=False)
try:
    rows = [list(row[:2]) for row in book["工作表1"].values]
    data = {"paras": [p.text for p in doc.paragraphs], "sheets": {"工作表1": rows}}
finally:
    book.close()
Path(__file__).with_name("data.json").write_text(
    json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
print("已提取原始题库。")
