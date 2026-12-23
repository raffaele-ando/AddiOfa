import sys,os,glob,shutil,re
from math import *
S=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def rgb(L,C,H):
    a=C*cos(radians(H));b=C*sin(radians(H));l=(L+.3963377774*a+.2158037573*b)**3;m=(L-.1055613458*a-.0638541728*b)**3;s=(L-.0894841775*a-1.291485548*b)**3
    return (4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s)
def h(L,C,H):
    while True:
        v=rgb(L,C,H)
        if all(-.0005<=x<=1.0005 for x in v): break
        C-=.002
    g=lambda x:(12.92*x if x<=.0031308 else 1.055*x**(1/2.4)-.055)
    return '#'+''.join(f'{round(255*g(min(1,max(0,x)))):02X}' for x in v)
def Y(x):
    f=lambda x:x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4
    r,g,b=(f(int(x[i:i+2],16)/255) for i in(1,3,5));return .2126*r+.7152*g+.0722*b
def c(a,b): a,b=sorted((Y(a),Y(b)),reverse=True); return round((a+.05)/(b+.05),2)
BLU,VER,GIA,ROS,VIO=262,152,84,25,300;AMB=74   # ambra d'esito in scuro; in chiaro 60 (sotto 3:1 il giallo sul bianco non è a norma, WCAG 1.4.11)
def famiglia(H,cn,ess):
    d={k:h(L,C,H) for k,L,C in(('fondo',.225,cn),('superficie',.275,cn),('superficie-2',.33,cn),('linea',.36,cn),('tacca',.44,cn),('testo-tenue',.775,cn+.002),('testo',.96,.003),('bordo-campo',.62,cn))}
    k=d['fondo']; I=d['superficie-2']
    d.update({'azione':h(.73,.135,BLU),'azione-scuro':h(.79,.11,BLU),'azione-testo':h(.80,.105,BLU),'azione-tinta':I,'azione-tinta-scura':I,'azione-chiaro':h(.85,.08,BLU),'azione-da':h(.76,.12,BLU),'azione-a':h(.70,.14,BLU),'azione-su':k,'marchio':h(.73,.135,BLU),'viola':h(.75,.12,VIO),'viola-testo':h(.83,.08,VIO),'viola-tinta':I,'viola-pieno':h(.75,.12,VIO),'viola-su':k,'oro':h(.83,.135,GIA)})
    for n,L,C,hh in(('basso',.69,.17,ROS),('medio',.82,.15,AMB),('alto',.76,.165,VER),('errore',.69,.17,ROS)):
        p=h(L,C,hh); d.update({n:p,n+'-chiaro':h(.86,.07,hh),n+'-testo':h(.79 if n in('basso','errore') else .84,.115,hh),n+'-tinta':I,n+'-su':k}); 
        if n!='errore': d.update({n+'-numero':p,n+'-pieno':p})
    d['medio-barra']=d['medio']
    l={k:h(L,C,H) for k,L,C in(('fondo',.972,.004),('superficie-2',.953,.005),('linea',.918,.006),('tacca',.87,.008),('testo-tenue',.51,.015),('testo',.24,.02),('bordo-campo',.60,.012))}; l['superficie']='#FFFFFF'
    l.update({'azione':h(.55,.195,BLU),'azione-scuro':h(.49,.18,BLU),'azione-testo':h(.49,.18,BLU),'azione-tinta':h(.945,.028,BLU),'azione-tinta-scura':h(.38,.13,BLU),'azione-da':h(.56,.19,BLU),'azione-a':h(.52,.19,BLU),'marchio':h(.55,.195,BLU),'oro':h(.63,.125,GIA-8)})
    for n,L,C,hh in(('basso',.58,.20,ROS),('medio',.66,.17,60),('alto',.63,.17,VER),('errore',.58,.20,ROS)):
        l.update({n:h(L,C,hh),n+'-chiaro':h(.83,.08,hh),n+'-testo':h(.47,.13 if n!='alto' else .11,hh),n+'-tinta':h(.965,.018 if n!='medio' else .035,hh)})
        if n!='errore': l.update({n+'-numero':h(.56,.20,hh) if n=='basso' else h(.52,.14,hh),n+'-pieno':h(.58,.20,hh) if n=='basso' else h(.53,.145,hh)})
    l.update({'medio-testo':l['testo'],'medio-numero':l['testo'],'medio-pieno':l['medio'],'medio-su':l['testo'],'medio-barra':h(.66,.17,60)})
    if ess:
        for x in(d,l):
            for n in('basso','medio','alto'): x[n]=x[n+'-numero']=x['azione']
            x['medio-barra']=x['basso-pieno']=x['medio-pieno']=x['azione']; x['basso-su']=x['medio-su']=x.get('azione-su','#FFFFFF'); x['basso-testo']=x['medio-testo']=x['alto-testo']=x['testo']
    return d,l
F={'a':famiglia(270,.003,0),'b':famiglia(75,.005,0),'c':famiglia(270,.003,1)}
if __name__=='__main__':
  for n,(d,l) in F.items():
    o=f'{S}/pal/{n}'; shutil.copytree(f'{S}/snap4',o,dirs_exist_ok=True)
    css=':root{'+''.join(f'--color-{k}:{v};' for k,v in l.items())+f'--landing-pagina-da:{l["fondo"]};}}.dark{{'+''.join(f'--color-{k}:{v};' for k,v in d.items())+'}.dark .dark\\:border-azione\\/45{border-color:var(--color-linea)}.bg-viola{background:var(--color-azione)!important}'+('.border-alto{border-color:var(--color-alto-pieno)!important}.w-10.h-10.bg-alto-pieno{background:var(--color-azione)!important;color:var(--color-azione-su)!important}' if n=='c' else '')
    for f in glob.glob(o+'/assets/*.css'): open(f,'a').write('\n'+css)
    for f in glob.glob(o+'/assets/*.js'):
        t=open(f,encoding='utf-8').read();u=t
        for a,b in(('#FF6B60',d['errore']),('#3DD17F',F['a'][0]['alto']),('#D92D20',l['errore']),('#16A34A',F['a'][1]['alto'])): u=re.sub(a,b,u,flags=re.I)
        if u!=t: open(f,'w',encoding='utf-8').write(u)
    print(n,'scuro',{k:(v,c(v,d['superficie'])) for k,v in d.items() if k in('fondo','superficie','superficie-2','linea','testo','testo-tenue','azione','basso','medio','alto','azione-testo','basso-testo')})
    print(n,'chiaro',{k:(v,c(v,'#FFFFFF')) for k,v in l.items() if k in('fondo','testo','testo-tenue','azione','basso','medio','medio-barra','alto','alto-testo','alto-numero','alto-pieno','basso-numero','oro')})
