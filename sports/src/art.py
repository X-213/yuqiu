import math
ink='#142955'
orange='#ff783c'
blue='#5986fb'
green='#b8de52'
milk='#fffdf3'
def svg(body,view='0 0 96 88',cls='sport'):
 return '<svg class="'+cls+'" viewBox="'+view+'" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g stroke="'+ink+'" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">'+body+'</g></svg>'
def path(d,fill='none',attrs=''):
 return f'<path d="{d}" fill="{fill}" {attrs}/>'
def circ(x,y,r,f):return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{f}"/>'
def g(body,t):return '<g transform="'+t+'">'+body+'</g>'
def ball(c,lines):
 return circ(48,43,32,c)+path("M18 54Q56 75 75 26A32 32 0 0 1 18 54",ink,'stroke="none" opacity=".13"')+path(lines)+path("M25 32Q29 23 40 20","none",'stroke="white" opacity=".68" stroke-width="3"')
bask=ball(orange,'M16 43H80 M48 11V75 M27 19C45 30 45 56 27 67 M69 19C51 30 51 56 69 67')
ten=ball(green,'')+path('M28 19C49 32 42 50 18 54 M68 67C47 54 54 36 78 32','none','stroke="#fffef0" stroke-width="5"')
soc=ball(milk,'M40 34L36 19L27 19 M56 34L64 22L61 14 M60 47L75 53L79 45 M48 56V68L39 74 M36 47L22 52L16 44')
soc+=path('M48 29L62 39L57 55H39L34 39Z M36 19L45 11L29 17L23 23Z M64 22L74 24L67 17L60 14Z M75 53L75 61L63 71L65 63Z M48 68L59 73L43 75L37 73Z M22 52L23 63L16 47L16 41Z',ink)
vol=ball(milk,'')+path('M48 43Q68 34 63 15Q55 10 47 11Q57 27 48 43Z','#ffcc48')+path('M48 43Q36 24 17 37Q20 23 32 16Q50 20 48 43Z',blue)+path('M48 43Q35 58 19 56Q26 68 38 73Q50 58 48 43Z','#ffc23e')+path('M48 43Q64 56 79 39Q82 49 75 60Q56 68 48 43Z',blue)+path('M48 43Q37 42 16 48M48 43Q58 68 63 71')
feather=path('M39 62L20 14Q20 7 29 9L34 12Q39 3 47 10Q54 3 61 11Q73 5 76 14L57 62Z',milk)+path('M34 12L43 58L47 10L52 58L61 11 M25 27Q48 23 71 27 M29 35Q48 32 67 35 M33 44H63')+path('M36 55H60V63H36Z',blue)+path('M36 63H60V68A12 12 0 0 1 36 68Z',milk)+path('M38 70Q48 74 58 70',orange)
swim=path('M5 38L16 21Q22 13 38 16L74 20Q81 21 88 41L82 51L74 38Q68 25 31 27L12 49Z','#ffac35')+path('M7 41Q9 30 31 34C40 35 38 39 48 39S56 35 65 34Q87 30 89 41L87 54Q81 68 60 61L50 49H46L36 61Q15 68 9 54Z','#76dcd8')+path('M16 42Q21 38 34 42Q40 54 26 56Q15 56 16 42M80 42Q75 38 62 42Q56 54 70 56Q81 56 80 42Z','#4370e2')+path('M20 50L25 44 M66 51L73 43','none','stroke="white" stroke-width="3"')+path('M15 71Q25 78 36 71Q47 78 58 71Q69 78 80 71')
rugby=path('M7 43Q9 18 48 18Q87 18 89 43Q87 68 48 68Q9 68 7 43Z','#ca693d')+path('M21 24Q13 42 21 62L29 65Q19 43 29 21Z M75 24Q83 42 75 62L67 65Q77 43 67 21Z',milk)+path('M8 43Q48 36 88 43 M8 45Q42 74 88 45')+path('M38 34V45M45 34V45M52 34V45M59 34V45M34 40H62','none','stroke="#fff8e9" stroke-width="3.6"')
racket=path('M43 42Q44 57 40 63L40 80H54V63Q49 57 52 42Z','#deb485')+path('M47 8C12 8 13 56 47 56C81 56 82 8 47 8Z','#fa5c51')+path('M30 31Q29 19 43 16','none','stroke="#ffe0cd" stroke-width="4"')+path('M40 57H54V78Q47 82 40 78Z',blue)+path('M41 69H53M41 74H53')
book=path('M10 16L67 9L83 19V70L25 80L10 69Z',blue)+path('M15 16L69 10L80 17L26 27Z',milk)+path('M26 27L83 19V70L26 80Z','#517afa')+path('M35 35L73 29V49L35 55Z',milk)+path('M42 42L65 38M42 48L57 46M17 27V62')+path('M65 60L81 39L87 44L71 65L62 69Z','#ffbd46')
shoe=path('M9 33L25 16Q35 34 45 25L53 15L58 23L57 29Q70 46 84 52Q91 60 83 66L15 59Z',milk)+path('M9 33L28 44L36 62L12 59Z',blue)+path('M10 52Q32 51 58 58L86 56L87 65Q64 72 14 63Q9 62 10 52Z',orange)+path('M29 32L39 48L58 35L41 54H35Z',blue)+path('M47 30L54 24 M52 35L59 30 M58 40L64 35 M21 65V69 M31 67V71 M47 70V74 M65 70V74')
shirt=path('M36 9L48 15L60 9L75 16L91 44L76 54L66 38L72 76H24L30 38L20 54L5 44L21 16Z',milk)+path('M36 9L48 15L60 9L48 34Z','#c5d3ff')+path('M32 12L46 40L65 12L59 9L48 28L37 9Z',ink)+path('M27 47H69V55H27Z',orange)+path('M45 47L36 68L44 70L50 54L56 68L63 64L54 48Z',orange)+path('M34 30V39M29 34H39M11 37L24 46M85 37L72 46')
wushu=path('M10 39Q19 7 88 12L71 38Q30 47 28 52Z','#f95842')+path('M9 49Q32 32 81 23L89 34Q26 47 28 60L19 65Z','#ffbf4b')+path('M19 65L10 74M23 68L15 79M29 68L24 81')+path('M23 48L49 25L58 32L30 57Z',milk)+path('M35 41L53 48L63 43L52 37L67 29L75 45L59 56L64 64L48 58L41 65L26 61Z','#fb6940')+path('M62 52L76 68L89 60L79 81L55 58Z','#f04c32')
belt=path('M11 34Q16 22 35 22H61Q80 22 85 34V52Q77 68 48 66Q19 68 11 52Z',blue)+path('M11 36Q48 51 85 36L85 51Q48 69 11 51Z','#ffb533')+path('M36 50L22 67L32 75L49 54L65 75L76 66L58 47Z',orange)+path('M37 42H59V57H37Z','#ffbc38')+path('M41 44L56 56M13 35Q47 23 83 35')
weight=path('M20 38H76V48H20Z',milk)+path('M10 31H20V56H10Z M76 31H86V56H76Z',blue)+path('M18 24H31V62H18Z M65 24H78V62H65Z','#f86659')+path('M21 30V45M68 30V45','none','stroke="#ffb6a1" stroke-width="3"')+path('M43 13V24 M55 25L61 15 M49 62V75 M37 60L31 69')
motifs=dict(theory=book,skills=g(shoe,'rotate(-14 48 44)'),badminton=g(feather,'rotate(33 48 44)'),basketball=g(bask,'rotate(-28 48 43)'),football=g(soc,'rotate(14 48 43)'),volleyball=g(vol,'rotate(21 48 43)'),tennis=g(ten,'rotate(27 48 43)'),pingpong=g(racket,'rotate(35 48 45)')+circ(76,62,10,milk),wushu=wushu,wrestling=g(belt,'rotate(-8 48 44)'),taekwondo=shirt,rugby=g(rugby,'rotate(-30 48 43)'),swimming=g(swim,'rotate(-10 48 44)'),aerobics=g(weight,'rotate(-32 48 44)'))
mark=svg(path('M2 37L20 6H30L12 37ZM18 37L32 13L37 22L28 37ZM33 37L40 26L46 37Z','#ff6937','stroke="none"'),'0 0 48 44','mark')
def makeHero():
 track='M-80 319C85 285 150 204 305 204C454 204 460 -22 615 -22'
 body='<defs><pattern id="dot" width="11" height="11" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1.3" fill="#85b6fa" stroke="none"/></pattern></defs>'
 body+='<path d="M170 0H500L350 165H50Z" fill="url(#dot)" opacity=".35" stroke="none"/>'
 body+=path(track,'none','stroke="#ff6738" stroke-width="136"')
 for y in [-39,-12,15,42]:body+=path(track,'none',f'stroke="#ffd5ad" transform="translate({y*.74:.2f} {y})" stroke-width="1.65"')
 body+=path('M38 137L192 98 M84 142L151 122 M184 50L264 29 M13 101L86 84 M405 18L436 12 M409 31L453 21','none','stroke="#7dacf9" stroke-width="3"')
 for a,b in ((108,61),(460,151),(292,22),(394,52)):
  body+=g(path('M0 -8L2 -2L8 0L2 2L0 8L-2 2L-8 0L-2 -2Z',milk,'stroke="none"'),f'translate({a} {b})')
 body+=g(bask,'translate(214 5) scale(2.12) rotate(-32 48 43)')
 body+=g(feather,'translate(105 16) scale(1.4) rotate(48 48 44)')
 body+=g(ten,'translate(365 84) scale(1.15) rotate(-32 48 43)')
 body+=path('M210 160Q330 142 419 68','none','stroke="#fffbe9" stroke-width="3"')
 return svg(body,'0 0 520 180','heroArt')

