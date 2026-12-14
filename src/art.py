from math import sin,cos,pi
def art():
    out=['''<svg viewBox="0 0 420 216" class="court" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
<defs>
 <linearGradient id="courtpaint" x1="0" x2="1" y1="1" y2="0"><stop stop-color="#047456" stop-opacity="0"/><stop offset="1" stop-color="#4cba70" stop-opacity=".8"/></linearGradient>
 <linearGradient id="air"><stop stop-color="#eaff82" stop-opacity="0"/><stop offset="1" stop-color="#eaff82"/></linearGradient>
 <linearGradient id="plume"><stop stop-color="#accacb"/><stop offset=".39" stop-color="#eef7f5"/><stop offset=".52" stop-color="#fff"/><stop offset="1" stop-color="#d0e2e2"/></linearGradient>
 <linearGradient id="shaft"><stop stop-color="#96babb"/><stop offset=".52" stop-color="white"/><stop offset="1" stop-color="#dae7e6"/></linearGradient>
 <linearGradient id="rim"><stop stop-color="#789b99"/><stop offset=".32" stop-color="#f3f8f2"/><stop offset=".65" stop-color="white"/><stop offset="1" stop-color="#7eaaa7"/></linearGradient>
 <radialGradient id="cork" cx=".3" cy=".4" r=".77"><stop stop-color="#fff"/><stop offset=".58" stop-color="#f2f7f3"/><stop offset=".82" stop-color="#cedfda"/><stop offset="1" stop-color="#8cafab"/></radialGradient>
 <linearGradient id="band"><stop stop-color="#0a2f32"/><stop offset=".37" stop-color="#22534c"/><stop offset=".74" stop-color="#07292a"/><stop offset="1" stop-color="#061e20"/></linearGradient>
 <clipPath id="cut"><path d="M0 0H420V216H0Z"/></clipPath>
 <filter id="s" x="-.5" y="-.3" width="2" height="2"><feDropShadow dx="4" dy="10" stdDeviation="6" flood-color="#003e32" flood-opacity=".36"/></filter>
 <g id="feather">
 <path d="M-1.4 4L-2-45L2-45L1.4 4Z" fill="url(#shaft)"/>
 <path d="M0 -125 Q-14 -121 -14 -105L-10 -58Q-9 -44 0 -29Q9 -43 10 -58L14 -105Q14 -121 0 -125Z" fill="url(#plume)" stroke="#97b5b5" stroke-width=".65"/>
 <path d="M0 -122Q-11 -117 -12 -105L-8 -54L0 -36Z" fill="#fff" opacity=".45"/>''']
    for v in range(0,17):
        y=-38-4.75*v
        x=min(12, (abs(y)-28)*.33, (125-abs(y))*.6)
        out.append(f'<path d="M{-x:.2f} {y-8:.2f}L0 {y:.2f}L{x:.2f} {y-8:.2f}" stroke="#90aead" stroke-width=".52" opacity=".38" fill="none"/>')
    out.append('''<path fill="url(#shaft)" d="M-2 -32L0 -120L2 -32Z"/>
 <path stroke="white" stroke-width=".8" d="M0 -5V-103"/>
 </g>
</defs>
<g clip-path="url(#cut)">
<path d="M0 216L90 0H420V216Z" fill="url(#courtpaint)"/>
<g transform="matrix(.92 -.43 .66 .75 0 0)" fill="none" stroke="#eafff3" opacity=".21">
<path stroke-width="3.5" d="M-84 185H438M-20 365H438M60 92V500M204 185V365M304 0V490M327 -5V485"/>
<path d="M-20 310H438" stroke-width="2.5"/>
</g>
<path fill="#9fe942" d="M185 246L440 75V128L277 243Z" opacity=".18"/>
<path fill="#025c49" d="M214 255L428 102V226Z" opacity=".34"/>
<path fill="url(#air)" d="M244 102L398 -7H415L246 106ZM217 93L370 -30H379L220 96ZM245 146L440 19V26Z"/>
<path fill="#d4fa73" d="M94 122L183 49L103 119ZM283 137L381 83L349 104Z" opacity=".82"/>
<path d="M72 177L185 94M227 184L283 155M156 49L200 13M198 190L221 177" stroke="#ecffaa" stroke-width="1.6" stroke-linecap="round" opacity=".85"/>
<g transform="translate(170 146) rotate(56) scale(1.04)" filter="url(#s)">''')
    for pos in [3,4,2,5,1,6,0,7,8,15,9,14,10,13,11,12]:
        a=(pos+.5)*pi/8
        x=cos(a)
        depth=sin(a)
        out.append(f'<use href="#feather" transform="translate({20*x:.2f} {-depth*3.7:.2f}) rotate({17.7*x:.2f}) scale({.52+.47*abs(depth):.3f} {1+depth*.127:.3f})" opacity="{1 if depth<0 else .87}"/>')
    out.append('''<g stroke="url(#rim)" stroke-width="3.6" fill="none"><path d="M-31 -31Q-2 -22 31 -31M-29 -25Q-2 -16 29 -25M-25 -14Q-2 -7 25 -14"/></g>
<path d="M-22 0L-23 12C-24 51 24 51 23 12L22 0Q0 6 -22 0Z" fill="url(#cork)"/>
<path d="M-22 -1Q0 6 22 -1L23 11Q0 20 -23 11Z" fill="url(#band)"/>
<path d="M-22 1Q0 8 22 1" fill="none" stroke="#dafa5d" stroke-width="2.8"/>
<path d="M-19 17Q-15 34 0 34" stroke="#fff" stroke-opacity=".85" stroke-width="1.4" fill="none"/>
</g>
</g></svg>''')
    return ''.join(out)
