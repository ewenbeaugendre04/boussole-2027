import math
S=150; ox,oy=330,260
def P(x,y,z): return (ox+(x-y)*0.866*S, oy+(x+y)*0.5*S - z*S)
def poly(pts,fill,stroke=None,sw=0):
    d=' '.join('%.1f,%.1f'%P(*p) for p in pts)
    return '<polygon points="%s" fill="%s"%s stroke-linejoin="round"/>'%(d,fill,(' stroke="%s" stroke-width="%s"'%(stroke,sw)) if stroke else '')
L,W,Hb,Hc,xc=3.3,1.45,1.55,1.02,2.3
out=[]
# ombre
_c=P(L/2,W/2,0); out.append('<ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="rgba(20,50,60,.12)" transform="rotate(30 %.1f %.1f)"/>'%(_c[0],_c[1],L*0.55*S,W*0.42*S,_c[0],_c[1]))
# roues (côté visible y=W)
def wheel(x):
    cx,cy=P(x,W,0.2)
    return '<ellipse cx="%.1f" cy="%.1f" rx="30" ry="35" fill="#2E3A44"/><ellipse cx="%.1f" cy="%.1f" rx="13" ry="15" fill="#C9D0D4"/>'%(cx+6,cy,cx+6,cy)
body='#F6F2E9'; side='#ECE6D8'; front='#DCD4C2'; dark='#BFB5A0'
# caisse arrière : face côté (y=W), face avant au-dessus de la cabine (x=xc), toit
out.append(poly([(0,W,0.18),(xc,W,0.18),(xc,W,Hb),(0,W,Hb)],side,'#D9C9A8',3))
out.append(poly([(0,0,Hb),(xc,0,Hb),(xc,W,Hb),(0,W,Hb)],body,'#E4DCCB',3))
out.append(poly([(xc,0,Hc+0.05),(xc,W,Hc+0.05),(xc,W,Hb),(xc,0,Hb)],front,'#D9C9A8',3))
# cabine : côté, toit court, pare-brise incliné, capot
hz=0.66
out.append(poly([(xc,W,0.18),(L,W,0.18),(L,W,hz),(xc+0.8,W,hz),(xc+0.38,W,Hc),(xc,W,Hc+0.05)],side,'#D9C9A8',3))
out.append(poly([(xc,0,Hc+0.05),(xc+0.38,0,Hc),(xc+0.38,W,Hc),(xc,W,Hc+0.05)],body,'#D9C9A8',3))
out.append(poly([(xc+0.38,0,Hc),(xc+0.8,0,hz),(xc+0.8,W,hz),(xc+0.38,W,Hc)],'#2F6F86','#D9C9A8',3))
out.append(poly([(xc+0.8,0,hz),(L,0,hz),(L,W,hz),(xc+0.8,W,hz)],body,'#D9C9A8',3))
out.append(poly([(L,0,0.18),(L,W,0.18),(L,W,hz),(L,0,hz)],front,'#D9C9A8',3))
# pare-chocs, phares, calandre
out.append(poly([(L,0,0.12),(L,W,0.12),(L,W,0.3),(L,0,0.3)],'#9AA3A8'))
for yy in (0.18,W-0.38):
    out.append(poly([(L,yy,0.38),(L,yy+0.2,0.38),(L,yy+0.2,0.5),(L,yy,0.5)],'#FFD66B'))
# bas de caisse
out.append(poly([(0,W,0.12),(L,W,0.12),(L,W,0.24),(0,W,0.24)],'#9AA3A8'))
# bande rouge
out.append(poly([(0,W,0.62),(L,W,0.62),(L,W,0.78),(0,W,0.78)],'#D8413A'))
# vitre latérale cabine
out.append(poly([(xc+0.06,W,0.82),(xc+0.58,W,0.82),(xc+0.34,W,Hc-0.05),(xc+0.06,W,Hc-0.02)],'#3D7F96'))
# croix rouge sur le côté
cx0,cz0=1.1,1.12
out.append(poly([(cx0-0.11,W,cz0-0.3),(cx0+0.11,W,cz0-0.3),(cx0+0.11,W,cz0+0.3),(cx0-0.11,W,cz0+0.3)],'#D8413A'))
out.append(poly([(cx0-0.3,W,cz0-0.11),(cx0+0.3,W,cz0-0.11),(cx0+0.3,W,cz0+0.11),(cx0-0.3,W,cz0+0.11)],'#D8413A'))
# porte arrière (ligne)
out.append(poly([(0.05,W,0.3),(0.08,W,0.3),(0.08,W,Hb-0.08),(0.05,W,Hb-0.08)],'#D6CEBC'))
# gyrophare
gx=xc-0.35
out.append(poly([(gx,0.35,Hb),(gx+0.25,0.35,Hb),(gx+0.25,W-0.35,Hb),(gx,W-0.35,Hb)],'#2B7FD0'))
out.append(poly([(gx,0.35,Hb+0.14),(gx+0.25,0.35,Hb+0.14),(gx+0.25,W-0.35,Hb+0.14),(gx,W-0.35,Hb+0.14)],'#69B7FF'))
out.append(poly([(gx+0.25,0.35,Hb),(gx+0.25,W-0.35,Hb),(gx+0.25,W-0.35,Hb+0.14),(gx+0.25,0.35,Hb+0.14)],'#3A93E6'))
out.append(poly([(gx,W-0.35,Hb),(gx+0.25,W-0.35,Hb),(gx+0.25,W-0.35,Hb+0.14),(gx,W-0.35,Hb+0.14)],'#2B7FD0'))
# croix sur le toit
rx,ry=1.0,W/2
out.append(poly([(rx-0.08,ry-0.28,Hb),(rx+0.08,ry-0.28,Hb),(rx+0.08,ry+0.28,Hb),(rx-0.08,ry+0.28,Hb)],'#D8413A'))
out.append(poly([(rx-0.28,ry-0.08,Hb),(rx+0.28,ry-0.08,Hb),(rx+0.28,ry+0.08,Hb),(rx-0.28,ry+0.08,Hb)],'#D8413A'))
out.append(wheel(0.62)+wheel(2.8))
svg='<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="760" viewBox="0 0 1000 760">'+''.join(out)+'</svg>'
open('/tmp/amb2/amb.svg','w').write(svg)
