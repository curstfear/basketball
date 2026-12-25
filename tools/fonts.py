# Builds subset fonts from @fontsource files: Cyrillic + Latin + the kanji/kana the game uses
import glob,re,sys,subprocess,os
from fontTools.ttLib import TTFont
from fontTools import subset
from fontTools.merge import Merger
src=''.join(open(f,encoding='utf8').read() for f in glob.glob('src/*.js')+['index.html'] if os.path.exists(f))
jp=set(c for c in src if '\u3000'<=c<='\u9fff' or '\uff00'<=c<='\uffef')
base=set(chr(i) for i in range(32,127))|set(chr(i) for i in range(0x410,0x450))|set('Ёё«»—–…№×·•°→←↑↓')|set('ァアィイゥウェエォオカガキギクグケゲコゴサザシジスズセゼソゾタダチヂッツヅテデトドナニヌネノハバパヒビピフブプヘベペホボポマミムメモャヤュユョヨラリルレロワンー！？')
os.makedirs('fonts',exist_ok=True)
def go(pkg,wt,out,chars):
    chars=set(chars); tmp=[]
    for f in sorted(glob.glob(f'node_modules/@fontsource/{pkg}/files/*-{wt}-normal.woff2')):
        ft=TTFont(f); have=set(map(chr,ft.getBestCmap()))&chars
        if not have: continue
        o=subset.Options(); o.layout_features=[]; o.flavor=None; o.notdef_outline=True; o.hinting=False
        s=subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in have]); s.subset(ft); chars-=have
        ft.flavor=None; t=f'/tmp/_f{len(tmp)}_{pkg}.ttf'; ft.save(t); tmp.append(t)
    m=Merger().merge(tmp) if len(tmp)>1 else TTFont(tmp[0]); m.flavor='woff2'; m.save(out); print(out,os.path.getsize(out),'missing',''.join(sorted(chars)))
go('dela-gothic-one',400,'fonts/dela.woff2',base|jp); go('reggae-one',400,'fonts/reggae.woff2',base|jp); go('m-plus-1p',700,'fonts/mplus.woff2',[c for c in base if ord(c)<0x3000])
