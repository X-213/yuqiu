from pathlib import Path
from art import *
import json,re,zipfile
base=Path(__file__).resolve().parent
def read(p):return (base/p).read_text('utf8')
def data(p):return json.loads(read(p))
def encode(p):return json.dumps(p,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c').replace('\u2028','\\u2028').replace('\u2029','\\u2029')
config={
'theory':['体育基础理论',1,'奥林匹克 运动损伤 营养 力量训练','#e0ecff','公共体育 基础理论 体育理论'],
'skills':['基本运动技能与体质健康',1,'引体向上 立定跳远 50米 坐位体前屈','#ffead9','体能 体测 体质测试'],
'badminton':['羽毛球',2,'发球违例 高远球 双打 场地 奥运会','#d9edff','羽球'],
'basketball':['篮球',2,'掩护 犯规 裁判 进攻','#ffead9','男篮 女篮'],
'football':['足球',2,'越位 守门员 任意球 传球','#e1f3de','足球'],
'volleyball':['排球',2,'发球 自由人 拦网 垫球','#e4edff','排球'],
'pingpong':['乒乓球',2,'发球 弧圈球 双打 球拍','#ffe6dd','乒乓'],
'tennis':['网球',2,'公开赛 反手 发球 失分','#eaf5cf','网球'],
'rugby':['橄榄球',2,'争边球 Tackle 触式 比赛','#ffedd8','英式橄榄球'],
'swimming':['游泳',3,'蛙泳 自由泳 呼吸 浮力','#d6f6fa','泳姿'],
'wushu':['武术',3,'太极拳 少林 武术流派 套路','#ffebd7','太极'],
'taekwondo':['跆拳道',3,'比赛 鞠躬 后踢 训练','#e7ecfc','跆拳'],
'wrestling':['中国式摔跤',3,'战术 得分 场地 跤衣','#e8ecff','摔跤'],
'aerobics':['健美操',3,'竞技健美操 裁判 步伐 难度','#ffe3e7','健身操']}
labels=['','基本运动技能与体质健康','排球-3','排球','乒乓球-2','跆拳道','网球两版对照','网球','武术','武术题库-2','中国式摔跤','健美操','游泳','篮球初稿','橄榄球','足球','体育基础理论','体育基础理论考试答案-3','体育基础理论考试答案-4','体育基础理论考试题库','体育基础理论考试题库-2','体育基础理论考试题库']
db=data('result.json')
py=data('py.json')
db['badminton']=[]
for v in data('../../src/bank.json'):
 rows=[e[1]+('　'+e[2] if e[2] else '') for e in v.get('x',[])]
 if v.get('w'):rows.append(v['w'][1])
 item=dict(k=v['kind'],id=v['id'],q=v['q'],a=v['a'],g=3,x='\n'.join(rows))
 for a,b in [('note','t'),('letter','b'),('tags','z')]:
  if v.get(a):item[b]=v[a]
 db['badminton'].append(item)

assert set(db)==set(config)
for s,v in db.items():
 assert len(set(e['id'] for e in v))==len(v)
 assert not re.search(r'电话[号码:：]|身份证号|[0-9]{10,}|微信号|guest|用户名|答卷查看|@|登录|考试时间|[a-z]:\\|http://|https://|\.docx|\.xlsx|密码|未作答|你的答案|学校名称|姓名[:：]|学号',encode(v),re.I),s
def build(solo):
 cat={'badminton':config['badminton']} if solo else config
 content={k:db[k] for k in cat}
 letters=set(encode(content))
 subset={k:v for k,v in py.items() if not solo or k in letters}
 if solo:subset=data('../../src/pinyin.json')|subset
 param=dict(css=read('ui.css'),js=read('app.js'),solo=encode(solo),subjects=len(cat),total=f"{sum(map(len,content.values())):,}",art=encode({k:svg(motifs[k]) for k in cat}),catalog=encode(cat),db=encode(content),pinyin=encode(subset),mark=mark,hero=makeHero(),files=encode(labels))
 return re.sub('%%([a-z]+)%%',lambda m:str(param[m[1]]),read('layout.html')).encode('utf8')
if __name__=='__main__':
 
 for rel,solo in [('../index.html',False),('../../index.html',True)]:
  page=build(solo);(base/rel).write_bytes(page);print(rel,len(page))

