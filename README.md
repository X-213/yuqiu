# 体育题库速查

[打开全部科目](https://x-213.github.io/yuqiu/sports/)　·　[羽毛球原入口](https://x-213.github.io/yuqiu/)

输入关键词后按回车或点「查询」查看匹配的题目和答案。首页支持搜索科目和跨科查询，进入科目后只查本科。支持题干、答案、选项、拼音和空格分词。点题干看选项和资料出处，点星标收藏。按 / 聚焦搜索，Esc 清空，方向键切换题目，回车显示当前题的答案。倒计时为 20 分钟，可以暂停和重置。

| 科目入口 | 题数 |
| --- | ---: |
| [体育基础理论](https://x-213.github.io/yuqiu/sports/#theory) | 370 |
| [基本运动技能与体质健康](https://x-213.github.io/yuqiu/sports/#skills) | 146 |
| [羽毛球](https://x-213.github.io/yuqiu/sports/#badminton) | 90 |
| [篮球](https://x-213.github.io/yuqiu/sports/#basketball) | 85 |
| [足球](https://x-213.github.io/yuqiu/sports/#football) | 89 |
| [排球](https://x-213.github.io/yuqiu/sports/#volleyball) | 83 |
| [乒乓球](https://x-213.github.io/yuqiu/sports/#pingpong) | 85 |
| [网球](https://x-213.github.io/yuqiu/sports/#tennis) | 86 |
| [橄榄球](https://x-213.github.io/yuqiu/sports/#rugby) | 173 |
| [游泳](https://x-213.github.io/yuqiu/sports/#swimming) | 90 |
| [武术](https://x-213.github.io/yuqiu/sports/#wushu) | 97 |
| [跆拳道](https://x-213.github.io/yuqiu/sports/#taekwondo) | 78 |
| [中国式摔跤](https://x-213.github.io/yuqiu/sports/#wrestling) | 82 |
| [健美操](https://x-213.github.io/yuqiu/sports/#aerobics) | 88 |

## 记录和资料

每科保留最近 30 条不同的查询词。首页可查看全部科目的记录，科目内只显示本科记录。历史、倒计时和收藏使用浏览器本地存储。换设备、浏览器或打开离线文件时，记录相互独立。清除站点数据会删除记录。网站不上传搜索词。

题目来自各科复习材料。原题有重复、识别误差、缺项或不同版本。整理时优先采用资料所列标准答案，另标出仅有作答记录、缺答案和版本差异的条目。选项在不同版本中可能换序，请对照文字。题目用于课程复习，未逐题独立核验。

## 修改和离线使用

下载仓库后，双击 sports/index.html 即可离线使用全部题库。页面内嵌全部内容，单独保存该文件也能运行。根目录的 index.html 继续提供羽毛球入口。

在根目录运行 python build.py 即可用 Python 3.9 或更新版本重新生成两个网页。更新源文件后需一并提交生成的网页。GitHub Pages 使用 main 分支的根目录发布。

- sports/src/result.json 存放其余十三科。每条记录的 id 是收藏标识，k 是题型，q 是题干，o 是选项，a 是答案正文，b 是选项字母，t 是提示。g 的 0 表示缺少答案，1 表示作答记录，2 和 3 表示其他资料标注，5 表示原文标为标准答案。s 是资料编号及整理时的行或段落序号。它和原文档的页码无关。
- sports/src/build.py 配置科目名、检索词、来源标签和入口。sports/src/py.json 提供拼音，layout.html、ui.css、app.js 和 art.py 负责页面、样式、交互和插画。
- 羽毛球仍读取 src/bank.json 和 src/pinyin.json，保留原题编号及既有收藏的存储键。原版页面模板和羽毛球资料处理工具仍保留在 src 和 tools 目录。
