#!/usr/bin/env python3
"""Render 4 distinct 1024x640 screenshots: scene-first ceiling-stealth halls."""
import math, os, random
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(__file__), "..", "screenshots")
FB = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
def font(n): return ImageFont.truetype(FB, n)
def fit(d, text, maxw, start):
    n = start
    while n > 10 and d.textlength(text, font=font(n)) > maxw: n -= 1
    return font(n)
def center(d, xy, text, f, fill, stroke=0):
    d.text(xy, text, font=f, fill=fill, anchor="mm", stroke_width=stroke, stroke_fill=(10,8,24))
def grad(img, top, bottom, y0=52, y1=492):
    d = ImageDraw.Draw(img)
    for y in range(y0, y1):
        t = (y-y0)/(y1-y0)
        d.line([(0,y),(1024,y)], fill=tuple(int(top[i]+(bottom[i]-top[i])*t) for i in range(3)))

WARDENS = [("VERA","WARY",6),("CASPIAN","PATROL",9),("ODETTE","SEARCHING",12),("BRUNO","PATROL",8)]

def backdrop(d, kind, pal):
    accent = (70,90,160)
    if kind == "library":
        for sx in range(24, 850, 138):
            d.rectangle([sx,150,sx+118,404], fill=(58,36,24), outline=(30,18,12), width=3)
            for shelf in range(4):
                y = 168+shelf*58
                d.rectangle([sx+6,y+42,sx+112,y+48], fill=(30,18,12))
                x = sx+10
                rng = random.Random(sx*10+shelf)
                while x < sx+104:
                    w = rng.randint(7,13); h = rng.randint(28,40)
                    col = rng.choice([(150,44,44),(44,96,120),(180,140,60),(70,120,80),(120,70,150),(200,170,110)])
                    d.rectangle([x,y+42-h,x+w,y+42], fill=col); x += w+2
    elif kind == "chapel":
        for sx in range(40, 850, 160):
            d.pieslice([sx,120,sx+120,300],180,360,fill=accent,outline=(240,220,170),width=4)
            d.rectangle([sx,210,sx+120,404],fill=accent,outline=(240,220,170),width=4)
            for i,col in enumerate([(200,60,80),(70,140,220),(240,200,80),(90,200,140)]):
                d.rectangle([sx+8+i*28,220,sx+32+i*28,396],fill=col)
            d.line([(sx+60,126),(sx+60,404)],fill=(240,220,170),width=4)
    elif kind == "theatre":
        for sx in range(0, 880, 64):
            col = (128,18,36) if (sx//64)%2 else (96,12,28)
            d.rectangle([sx,120,sx+64,404],fill=col)
            d.ellipse([sx-8,380,sx+72,430],fill=col)
        d.rectangle([0,120,880,150],fill=(70,8,20))
        for x in range(30,880,70): d.ellipse([x,128,x+18,146],fill=(255,215,110))
    else:  # vault
        for sx in range(30, 850, 170):
            d.rounded_rectangle([sx,150,sx+140,404],18,fill=(92,74,40),outline=(230,190,100),width=5)
            d.ellipse([sx+38,220,sx+102,284],outline=(255,220,130),width=7)
            for a in range(0,360,45):
                d.line([(sx+70,252),(sx+70+30*math.cos(math.radians(a)),252+30*math.sin(math.radians(a)))],fill=(255,220,130),width=5)
            for yy in range(170,390,36): d.ellipse([sx+10,yy,sx+20,yy+10],fill=(255,220,130))

def figure(d, x, y, coat, scale=1.0, flip=False, label=None, state=None):
    s = scale; f = -1 if flip else 1
    # legs / coat (trapezoid), head, hat; flip mirrors vertically around y
    def P(px,py): return (x+px*s, y+f*py*s)
    d.polygon([P(-30,58),P(30,58),P(15,-24),P(-15,-24)], fill=coat, outline=(255,255,255), width=3)
    d.polygon([P(-15,-24),P(15,-24),P(8,20),P(-8,20)], fill=tuple(min(255,c+45) for c in coat))
    hx,hy = P(0,-42); r=17*s
    d.ellipse([hx-r,hy-r,hx+r,hy+r], fill=(242,201,160), outline=(40,24,16), width=2)
    d.rectangle([hx-20*s,hy-24*s if not flip else hy+14*s,hx+20*s,hy-14*s if not flip else hy+24*s], fill=(16,14,24))
    d.rectangle([hx-12*s,hy-40*s if not flip else hy+24*s,hx+12*s,hy-22*s if not flip else hy+40*s], fill=(16,14,24))
    # scarf / badge
    d.ellipse([x-6*s,y-8*s,x+6*s,y+4*s], fill=(255,215,110))
    if label: center(d,(x,y+f*76*s),label,font(17),(255,255,255),stroke=2)

def scene(kind, pal, hall, thief_x, surface, seen, msg, solver, wardens_xy, feedback, alarm, fname, crown=False):
    img = Image.new("RGB",(1024,640),(16,12,38)); grad(img,pal[0],pal[1])
    d = ImageDraw.Draw(img,"RGBA")
    backdrop(d,kind,pal)
    # floor checker (bright, guards stand clear)
    for r in range(4):
        for c in range(16):
            d.rectangle([c*64,404+r*22,c*64+64,426+r*22], fill=(232,220,192) if (r+c)%2 else (74,58,94))
    d.line([(0,404),(1024,404)],fill=(255,215,110),width=3)
    # ceiling beams + joists
    d.rectangle([0,52,1024,80],fill=(42,26,18))
    for bx in range(60,900,124):
        d.rectangle([bx,52,bx+30,140],fill=(58,36,24),outline=(28,16,10),width=2)
    d.rectangle([0,132,880,150],fill=(74,47,28),outline=(28,16,10),width=2)
    center(d,(300,66),"CEILING BEAMS = YOUR FLOOR",font(19),(255,225,150))
    # chandeliers swinging
    for cx,cy in [(150,238),(540,222),(730,246)]:
        d.line([(cx-40,80),(cx,cy-28)],fill=(217,180,91),width=3)
        d.arc([cx-70,cy-70,cx+70,cy+40],20,160,fill=(255,215,110),width=2)
        for dx in (-44,-22,0,22,44):
            d.ellipse([cx+dx-9,cy-12,cx+dx+9,cy+12],fill=(255,224,130),outline=(190,140,50),width=2)
        d.ellipse([cx-16,cy-16,cx+16,cy+16],fill=(255,243,196))
    # EXIT + crown pedestal
    d.rounded_rectangle([782,278,858,404],10,fill=(13,92,70),outline=(120,255,200),width=4)
    center(d,(820,318),"EXIT",font(27),(255,255,255))
    center(d,(820,352),"$200",font(18),(255,225,150))
    d.rectangle([636,368,692,404],fill=(60,40,80),outline=(255,215,110),width=3)
    center(d,(664,348),"♛",font(44),(255,215,110),stroke=1)
    center(d,(664,390),"$420",font(17),(255,255,255))
    # wardens + cones
    for (name,state,forget), (wx,dirn) in zip(WARDENS, wardens_xy):
        d.polygon([(wx,352),(wx+dirn*240,404),(wx+dirn*240,478)],fill=(255,55,55,88),outline=(255,80,80,200))
        figure(d,wx,346,(163,22,33),1.0,False,name)
    # thief
    if surface=="ceiling":
        figure(d,thief_x,238,(232,168,18),1.12,True,None)
        center(d,(thief_x,338),"YOU · ON THE CEILING",font(18),(255,255,255),stroke=2)
        # dust falling
        rng=random.Random(hall)
        for i in range(26):
            x=thief_x+rng.randint(-46,46); y=rng.randint(286,392)
            d.ellipse([x,y,x+4,y+4],fill=(255,240,200,180))
        bar_y=154
    elif surface=="flip":
        figure(d,thief_x,300,(232,168,18),1.12,True,None)
        center(d,(thief_x,404),"YOU · FLIPPING −$35",font(18),(255,255,255),stroke=2)
        d.arc([thief_x-90,190,thief_x+90,410],300,80,fill=(120,255,220),width=5)
        bar_y=196
    else:
        figure(d,thief_x,346,(232,168,18),1.05,False,"YOU · AT THE EXIT")
        bar_y=252
    # SEEN bar
    d.rectangle([thief_x+44,bar_y,thief_x+156,bar_y+18],fill=(10,8,24),outline=(255,255,255),width=2)
    d.rectangle([thief_x+47,bar_y+3,thief_x+47+seen*1.06,bar_y+15],fill=(255,64,64) if seen>70 else (255,215,110))
    center(d,(thief_x+100,bar_y-14),f"SEEN {seen}%",font(18),(255,255,255),stroke=2)
    # feedback bubble + painted verb (<=2)
    f=fit(d,feedback,470,21); w=d.textlength(feedback,font=f)+28
    d.rounded_rectangle([18,158,18+w,200],12,fill=(255,252,240),outline=(16,12,38),width=3)
    d.text((32,179),feedback,font=f,fill=(16,12,38),anchor="lm")
    f2=fit(d,msg,430,22); w2=d.textlength(msg,font=f2)+28
    d.rounded_rectangle([18,448,18+w2,488],10,fill=(13,92,70),outline=(255,255,255),width=3)
    d.text((32,468),msg,font=f2,fill=(255,255,255),anchor="lm")
    # solver line on wall
    center(d,(665,486),solver,fit(d,solver,390,15),(255,225,150),stroke=2)
    # roster chips right rail
    for i,(name,state,forget) in enumerate(WARDENS):
        y=58+i*80
        d.rounded_rectangle([872,y,1016,y+70],10,fill=(94,18,32),outline=(255,215,110),width=3)
        center(d,(944,y+22),name,font(21),(255,255,255))
        center(d,(944,y+50),f"{state} · {forget}s",fit(d,f"{state} · {forget}s",134,16),(255,225,150))
    center(d,(944,392),f"HALL {hall}/384",font(19),(255,255,255),stroke=2)
    center(d,(944,420),f"ALARM {alarm}%",font(19),(255,160,160),stroke=2)
    center(d,(944,452),"DAWN 1:12",font(18),(255,225,150),stroke=2)
    # banner
    d.rectangle([0,0,1024,52],fill=(13,10,32))
    rule="WARDENS WATCH THE FLOOR. WALK THE CEILING — THEY NEVER LOOK UP."
    center(d,(512,27),rule,fit(d,rule,1000,30),(245,233,201))
    # counts + planner
    d.rectangle([0,492,1024,640],fill=(16,12,38))
    counts="384 HALLS · 1,536 WARDENS · 1,152 MEDALS · bot 384/384 unseen"
    center(d,(512,514),counts,fit(d,counts,1000,30),(255,215,110))
    cells=[("1 BANK","$200 unseen"),("2 CARRY CROWN","$420 · caught = lose all"),
           ("F FLIP GRAVITY","−$35 · walk the ceiling"),("SPACE WAIT","beam cools 82%→24%")]
    for i,(a,b) in enumerate(cells):
        x=8+i*254
        d.rounded_rectangle([x,536,x+246,630],10,outline=(217,180,91),width=3,fill=(24,18,52))
        center(d,(x+123,566),a,fit(d,a,232,23),(255,255,255))
        center(d,(x+123,600),b,fit(d,b,232,19),(255,215,110))
    os.makedirs(ROOT,exist_ok=True)
    img.save(os.path.join(ROOT,fname),quality=86)
    print(fname, os.path.getsize(os.path.join(ROOT,fname)))

if __name__=="__main__":
    scene("library",((46,34,86),(122,90,62)),17,300,"ceiling",82,
          "CEILING = SAFE · COOLS 82%→24%","SOLVER LV17/384 ✓ peak 24% · WAIT→FLIP→CARRY→EXIT",
          [(140,1),(560,-1),(720,1),(400,1)],
          "VERA SEARCHES THE FLOOR · forgets 6s",22,"1-the-ceiling-thief.jpg")
    scene("chapel",((30,44,92),(110,80,90)),131,470,"flip",46,
          "FLIP −$35 · GAZE STAYS ON THE FLOOR","SOLVER LV131/384 ✓ peak 19% · FLIP→WAIT→CARRY→EXIT",
          [(180,1),(650,-1),(760,-1),(380,-1)],
          "GRAVITY FLIPS — CEILING IS YOUR FLOOR",38,"2-gravity-flip.jpg")
    scene("theatre",((64,20,54),(130,70,60)),246,560,"ceiling",31,
          "DUST FALLS — HEARD, NOT SEEN","SOLVER LV246/384 ✓ peak 27% · WAIT→CARRY→EXIT",
          [(280,1),(500,1),(730,-1),(120,1)],
          "ODETTE HEARS DUST · SEARCHES BELOW · 12s",54,"3-dust-heard.jpg")
    scene("vault",((44,38,30),(120,92,52)),369,700,"floor",18,
          "BANK $200 OR CARRY CROWN $420?","SOLVER LV369/384 ✓ peak 31% · CARRY→EXIT · blind dash EV −$336",
          [(170,1),(450,-1),(590,1),(320,1)],
          "AT THE EXIT — CAUGHT CARRYING = LOSE ALL",12,"4-crown-decision.jpg",crown=True)
