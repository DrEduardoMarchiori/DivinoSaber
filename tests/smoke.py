import sys,json
from playwright.sync_api import sync_playwright
U=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8768/index.html'
import os;os.makedirs('test-shots',exist_ok=True);shots='test-shots/s' 
fails=[]
def ok(c,m):
    if not c: fails.append(m)
with sync_playwright() as p:
    b=p.chromium.launch();ctx=b.new_context(viewport={'width':390,'height':844})
    pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:m.type=='error' and errs.append(m.text))
    pg.goto(U);pg.wait_for_timeout(800)
    ok(pg.is_visible('#onb'),'onboarding visível')
    pg.screenshot(path=shots+'1-onb.png')
    for _ in range(3): pg.click('#onb-next')
    pg.click('#onb-fim');ok(not pg.is_visible('#onb'),'onboarding fecha')
    pg.screenshot(path=shots+'2-hoje.png')
    # teste do mapa
    pg.click('#q-start')
    for _ in range(7): pg.click('.opt >> nth=0')
    ok(pg.locator('#quiz h2').count()==1,'resultado do teste')
    ok(pg.inner_text('#streak-chip').startswith('1'),'constância marcou')
    # bíblia
    pg.click('[data-tab=biblia]');pg.wait_for_timeout(300)
    ok(pg.locator('.books button').count()==66,'66 livros')
    pg.click('[data-go=livro-JHN]');pg.click('[data-go=ler-JHN-3]');pg.wait_for_timeout(400)
    ok('Deus amou' in pg.inner_text('#biblia'),'João 3 carregou')
    pg.click('.vs[data-v="16"]');ok(pg.is_visible('#selbar'),'barra de seleção')
    pg.screenshot(path=shots+'3-leitor.png')
    pg.click('#sel-clear');pg.click('text=Próximo ›');pg.wait_for_timeout(300);ok('João 4' in pg.inner_text('#biblia h1'),'próximo capítulo')
    pg.go_back();pg.wait_for_timeout(300);ok('João 3' in pg.inner_text('#biblia h1'),'voltar histórico')
    # planos: validar todas as referências
    pg.goto(U+'#planos');pg.wait_for_timeout(500)
    bad=pg.evaluate("""async()=>{const out=[];for(const p of SDS.PLANOS)for(const d of p.dias){const m=/^([1-3]?[A-Z]{2,3})\\s+(\\d+):(\\d+)-?(\\d+)?$/.exec(d[0]);if(!m){out.push(d[0]);continue}
      const r=await fetch('biblia/'+m[1]+'.json');if(!r.ok){out.push(d[0]);continue}const j=await r.json();const c=j[+m[2]-1];if(!c||!c[+(m[4]||m[3])-1])out.push(d[0])}return out}""")
    ok(bad==[],'refs dos planos inválidas: '+str(bad))
    pg.click('[data-go=plano-ansiedade]');pg.click('[data-pstart=ansiedade]');pg.wait_for_timeout(500)
    ok('Filipenses' in pg.inner_text('#biblia'),'plano mostra referência')
    pg.click('[data-pdia="ansiedade:0"]');ok(pg.locator('.ok').count()>=1,'dia marcado')
    pg.screenshot(path=shots+'4-plano.png',full_page=False)
    # mente
    pg.click('[data-tab=mente]');n=pg.locator('[data-study]').count();ok(n==12,'12 pensadores')
    # corpo
    pg.click('[data-tab=corpo]');pg.fill('#idade','34');pg.click('[data-gen=Homem]');pg.click('#perfil-save')
    for _ in range(3): pg.click('[data-hab="agua:1"]')
    ok('3' in pg.inner_text('#habitos output >> nth=0'),'água registrada')
    pg.screenshot(path=shots+'5-corpo.png',full_page=True)
    # diário
    pg.click('[data-tab=diario]');pg.fill('#q0','teste');pg.click('#save');ok(pg.locator('.entry').count()==1,'diário salvou')
    pg.click('[data-del] >> nth=0');pg.click('[data-delok]');ok(pg.locator('.entry').count()==0,'apagar com confirmação')
    # ajustes
    pg.click('[aria-label=Ajustes]');pg.click('[data-aj="tema:dark"]');ok(pg.evaluate("document.documentElement.dataset.theme")=='dark','tema escuro')
    pg.click('[data-aj="zoom:115"]');pg.screenshot(path=shots+'6-ajustes.png',full_page=True)
    pg.click('#lemb-sw');pg.wait_for_timeout(300)
    # persistência
    pg.reload();pg.wait_for_timeout(600);ok(not pg.is_visible('#onb'),'onboarding não repete')
    ok(pg.evaluate("JSON.parse(localStorage.getItem('sds-pos')).b")=='JHN','posição de leitura salva')
    pg.goto(U+'#hoje');pg.wait_for_timeout(300);ok('Quando a ansiedade' in pg.inner_text('#h-plano'),'plano ativo no Hoje')
    pg.click('[aria-label=Ajustes]');pg.click('#apagar');pg.click('#apagar-ok');pg.wait_for_timeout(800);ok(pg.is_visible('#onb'),'apagar tudo reinicia')
    print('ERROS JS:',errs);print('FALHAS:',fails)
    sys.exit(1 if errs or fails else 0)
