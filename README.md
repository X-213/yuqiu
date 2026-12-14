# 羽球速查

解压后双击根目录的 index.html 即可使用。用 VS Code 或其他文本编辑器打开它，即可查看完整网页源码。页面自带 90 道题、插画和拼音索引，断网也能检索。收藏和计时保存在当前浏览器中。

## 修改与运行

1. 在 src 里改文件。样式在 ui.css，页面结构在 page.html，搜索、交互和计时在 search.js。logo.svg 是图标，art.py 生成页首插画。
2. 在解压后的根目录运行下面的命令，使用 Python 3.9 或更新版本即可，无需安装第三方包。

~~~sh
python build.py
~~~

3. 重新打开或刷新 index.html。构建会覆盖根目录的 index.html，长期修改请保存在 src。页面可以单独复制到其他电脑或静态网站根目录。无需上传 src 和 tools。

## 修改题库

编辑 src/bank.json。id 是用于收藏的唯一整数，同一道题应保留原编号。kind 使用“判断”“单选”或“多选”。q 和 a 分别存放题干和答案。下面是一条示例记录。

~~~json
{
  "id": 42,
  "kind": "单选",
  "q": "羽毛球球网中央高度是（　）。",
  "a": "1.524米",
  "tags": "网高 球网高度",
  "x": [[42, "羽毛球球网中央高度是--", "1.524米"]],
  "w": [43, "羽毛球球网中央高度是（1.524米）"]
}
~~~

tags 是用空格分开的别名。x 记录 Excel 行号、原题及答案，w 记录 Word 段落号与原文。没有对应资料时可将 x 写成空数组并省略 w。letter 记录原选项字母，note 存放核对说明。新增汉字需要拼音检索时，在 src/pinyin.json 里补充小写无声调拼音。来源差异提示按题目编号处理，替换整套题库时还应检查 search.js 中的特殊提示和 page.html 中的使用说明。

## 可选操作，复现两份原资料的合并过程

日常使用和重新构建网站都可跳过这一步。原始两份 Office 文件未附在压缩包里。如需重新提取，将原文件放在同一目录，把下面的路径替换为实际目录。

~~~sh
python -m pip install python-docx openpyxl
python tools/extract.py "原始资料所在目录"
python tools/bank.py
python tools/pinyin.py
~~~

这三个脚本依次生成 tools/data.json、tools/bank.json、tools/pinyin.json。核对无误后可将后两个文件复制到 src，再运行 python build.py。脚本按原表行号和文档段落号匹配，同题合并规则仅适用于这一版资料。更换资料时需要调整 tools/bank.py。
