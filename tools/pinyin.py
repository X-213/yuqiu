import re,json
from pathlib import Path
here=Path(__file__).resolve().parent
syllables="""
an按案 ao奥 ba巴 bai白 ban般伴办 bao包保报 bei杯北备被 ben本 beng蹦 bi比彼必避 bian边编变遍 biao标表 bie别 bing病并 bo伯 bu补不步部 ca擦 cai裁材踩采 cha叉 chan产 chang场常长 chao超 cheng撑称城成程 chi持尺 chong充 chu出除础触处 chuang床创 ci此次 cong从 cun寸 cuo搓措错 da达答打大 dai代 dan单旦诞 dang当档 dao到 de得的 deng蹬等 di低迪地第 dian点垫 diao吊调 ding顶定 dong懂动 dou都 du度 duan端短段断 dui队对 dun敦 duo多
fa发伐法 fan翻反范犯 fang方防放 fei菲飞 fen分份 feng缝 fu敷负 gai该 gan干 gao高搞告 ge葛格隔个 gei给 gen根 gong攻共 gou够 gu顾固 gua挂 guan关贯 gui规轨 gun滚 guo国果过 hai害 han喊汗汉 hao毫好号 he喝和合 hen很 hou后 hu弧 hua画划 huai坏踝 huan环换 huang黄 hui挥会 hun混 huo活获或
ji击基机积肌迹极及即几己技计继 jia家加 jian尖间肩见 jiang将 jiao交脚较 jie接阶节结界届 jin金紧锦仅进近 jing京经径 ju局举据具距 jue决 jun均俊 kai开 kao靠 ke可克 kong空 kou口 ku库 kua跨 kuai块快 kuan宽 kuang框况 la拉 lai来 lan兰揽 lei类 leng冷 li厘离理历例立力 lian连练 liang两量 le了 liao料 lie列 lin临 ling零灵领另令 liu留流六 lu路 lun轮伦 luo罗落
man曼慢 mao毛 mei枚没每 men们 mi米 mian免面 miao秒 ming明名 mo摩 mu拇姆目 na哪那 nan男 nei内 neng能 ni尼 nian年 niu扭 nv女 pai拍排牌 pan判 pao跑 ping平 po破 pu扑普 qi期其起 qian前 qie切 qing情 qiu球求 qu区取去 quan权全拳 que缺确 ran然 re热 ren任认 rong容 rou肉 ruo弱 sai塞赛 san三 sha杀 shang伤上 shao少 she设 shen身神 sheng生绳胜 shi失施时食实史使始式示世事是视 shou手首受 shu属术束数 shuang双 shui水 shun瞬顺 si斯司死四 song松 su苏速 suan算 sui随 sun损 suo所
ta它 tang汤 te特 ti提题体 tiao挑跳 ting听停 tong同 tou头 tu突 tuan团 tuo托 wai外崴 wan腕 wang网 wei威违围为未位 wen文问 wo我卧握 wu五务误 xi息悉习系隙 xia下 xian先显现限线 xiang项 xiao效 xie些歇斜胁写 xin新心 xing型形行性姓 xiu休 xu须许序续 xuan宣旋选 xun循训 ya亚 yan眼演 yang央样 yao腰要 ye也 yi一依移宜以意 yin因饮 ying英应赢 yong用 you尤由有右又 yu于余与羽域遇预 yuan原员源远愿 yun允运 zai在 zan暂 ze责择则 zeng增 zhan展战站 zhao照 zhe者这 zhen阵 zheng整正 zhi支知之织职直执值指只志致置制 zhong中钟终种重 zhou周 zhu主柱注 zhuan专转 zhun准 zi资子自字 zou奏 zu组 zui最 zuo做作
"""
dictionary={c:sy for sy,ch in re.findall('([a-z]+)([^a-z\\s]+)',syllables) for c in ch}
s=(here/'bank.json').read_text(encoding='utf8')
print('pinyin missing',set(re.findall('[\u4e00-\u9fff]',s))-dictionary.keys())
(here/'pinyin.json').write_text(json.dumps(dictionary,ensure_ascii=False,indent=2),encoding='utf8')
