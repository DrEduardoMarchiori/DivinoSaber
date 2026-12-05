"""Teste de fumaça do Divino Saber: percorre a abertura, as três versões e todas as telas."""
import os, sys
from playwright.sync_api import sync_playwright

U = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8768/index.html'
os.makedirs('test-shots', exist_ok=True)
fails, errs = [], []


def ok(cond, msg):
    if not cond:
        fails.append(msg)


def abertura(pg, nome, idade, escolha, fe='catolico'):
    """Responde a abertura. escolha: índice da opção marcada em todas as perguntas."""
    ok(pg.is_visible('#onb'), f'abertura visível ({nome})')
    pg.click('#ab-next')
    pg.fill('#ab-nome', nome); pg.click('#ab-next')
    pg.fill('#ab-idade', str(idade)); pg.click('#ab-next')
    pg.click(f'[data-abfe={fe}]')
    while pg.locator('[data-abopt]').count():
        pg.click(f'[data-abopt="{escolha}"]')
    pg.screenshot(path=f'test-shots/abertura-{nome}.png')
    pg.click('#ab-next')
    pg.click('#onb-fim')
    ok(not pg.is_visible('#onb'), f'abertura fecha ({nome})')


with sync_playwright() as p:
    b = p.chromium.launch()

    # ---------- ADULTO, camada sábio ----------
    pg = b.new_context(viewport={'width': 390, 'height': 844}).new_page()
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: m.type == 'error' and errs.append(m.text))
    pg.goto(U); pg.wait_for_timeout(800)
    pg.click('#ab-next'); pg.fill('#ab-nome', 'Ana'); pg.click('#ab-next'); pg.fill('#ab-idade', '34'); pg.click('#ab-next')
    pg.click('[data-abfe=catolico]')
    ok('a Bíblia' in pg.inner_text('#onb'), 'pergunta de leitura cita o livro da tradição')
    for k in [2, 2, 2]:
        pg.click(f'[data-abopt="{k}"]')
    pg.click('#onb .opt:has-text("René Descartes")'); pg.click('[data-abopt="2"]'); pg.click('#onb .opt:has-text("Taoísmo")')
    ok('Sábio' in pg.inner_text('#onb'), 'pontuação máxima dá camada Sábio')
    ok('Adulto' in pg.inner_text('#onb'), '34 anos dá versão Adulto')
    pg.click('#ab-next'); pg.click('#onb-fim')
    ok('Ana' in pg.inner_text('#hoje-c'), 'saudação com o nome')
    ok(pg.inner_text('#streak-chip').startswith('1'), 'constância começa em 1')
    antes = pg.inner_text('#h-verse'); pg.click('#outra-palavra'); pg.wait_for_timeout(300)
    ok(pg.inner_text('#h-verse') != antes, 'outra palavra sorteia de novo')
    ok('Para estudar' in pg.inner_text('#hoje-c'), 'Sábio vê as fontes no Hoje')
    pg.screenshot(path='test-shots/adulto-hoje.png', full_page=True)
    pg.click('#q-start')
    for _ in range(7):
        pg.click('.opt >> nth=0')
    ok(pg.locator('#quiz h2').count() == 1, 'resultado do teste do Mapa')
    ok(pg.inner_text('#streak-chip').startswith('1'), 'constância marcou')
    # Bíblia
    pg.click('[data-tab=biblia]'); pg.wait_for_timeout(300)
    ok(pg.locator('[data-go^=livro-]').count() == 66, '66 livros')
    ok('73 livros' in pg.inner_text('#biblia'), 'aviso da Bíblia católica')
    pg.click('[data-ltrad=budismo]'); ok('Dhammapada' in pg.inner_text('#biblia'), 'leitura de outra tradição')
    pg.click('[data-ltrad=judaismo]'); ok('Torá' in pg.inner_text('#biblia') and pg.locator('[data-go^=livro-]').count() == 39, 'Tanakh')
    pg.click('[data-ltrad=catolico]')
    pg.click('[data-go=livro-JHN]'); pg.click('[data-go=ler-JHN-3]'); pg.wait_for_timeout(400)
    ok('Deus amou' in pg.inner_text('#biblia'), 'João 3 carregou')
    pg.click('.vs[data-v="16"]'); ok(pg.is_visible('#selbar'), 'barra de seleção')
    pg.click('#sel-clear'); pg.click('text=Próximo ›'); pg.wait_for_timeout(300)
    ok('João 4' in pg.inner_text('#biblia h1'), 'próximo capítulo')
    pg.go_back(); pg.wait_for_timeout(300); ok('João 3' in pg.inner_text('#biblia h1'), 'voltar histórico')
    # planos: todas as referências existem
    pg.goto(U + '#planos'); pg.wait_for_timeout(500)
    bad = pg.evaluate("""async()=>{const out=[];const refs=[];SDS.PLANOS.forEach(p=>p.dias.forEach(d=>refs.push(d[0])));SDS.INFANTIL.historias.forEach(h=>refs.push(h[1]));
      for(const r of refs){const m=/^([1-3]?[A-Z]{2,3})\\s+(\\d+)(?::(\\d+)-?(\\d+)?)?$/.exec(r);if(!m){out.push(r);continue}
      const f=await fetch('biblia/'+m[1]+'.json');if(!f.ok){out.push(r);continue}const j=await f.json();const c=j[+m[2]-1];
      if(!c||(m[3]&&!c[+(m[4]||m[3])-1]))out.push(r)}return out}""")
    ok(bad == [], 'referências inválidas: ' + str(bad))
    # planos montados pela pessoa: momento da vida
    pg.goto(U + '#novo-plano'); pg.wait_for_timeout(300)
    pg.click('[data-pltipo=momento]'); pg.click('[data-plmomento=ansiedade]'); pg.click('#pl-trads-ok'); pg.click('[data-plritmo="1"]')
    ok('7 dias' in pg.inner_text('#biblia'), 'plano de momento com 7 dias'); pg.click('#pl-criar'); pg.wait_for_timeout(500)
    ok('Filipenses' in pg.inner_text('#biblia'), 'plano mostra a leitura')
    pg.click('[data-pdia$=":0"]'); ok(pg.locator('.ok').count() >= 1, 'dia do plano marcado')
    plano1 = pg.evaluate("localStorage.getItem('sds-plano-atual')").strip('"')
    # plano por tema misturando tradições
    pg.goto(U + '#planos'); pg.wait_for_timeout(300); pg.click('#biblia [data-go=novo-plano]')
    pg.click('[data-pltipo=tema]'); pg.click('[data-pltema=compaixao]'); pg.click('[data-pltema=perdao]'); pg.click('#pl-temas-ok')
    pg.click('[data-pltodas="1"]'); pg.click('#pl-trads-ok'); pg.click('[data-plritmo="2"]')
    ok('8 dias' in pg.inner_text('#biblia'), 'tema x 8 tradições em 2 por dia'); ok('pausado' in pg.inner_text('#biblia'), 'aviso de plano pausado')
    pg.click('#pl-criar'); pg.wait_for_timeout(500)
    t = pg.inner_text('#biblia'); ok('Catolicismo' in t and 'Protestantismo' in t and 'O que ensina' in t, 'dia mistura tradições')
    # plano de livro
    pg.goto(U + '#novo-plano'); pg.wait_for_timeout(300)
    pg.click('[data-pltipo=livro]'); pg.click('[data-plfonte=isla]'); ok('ainda não está no app' in pg.inner_text('#biblia'), 'sem texto completo do Alcorão')
    pg.click('#pl-voltar'); pg.click('[data-plfonte=protestante]'); pg.click('[data-plpreset=um]'); pg.click('[data-pllivro=JON]'); pg.click('[data-plritmo="1"]')
    ok('4 dias' in pg.inner_text('#biblia'), 'Jonas em 4 dias'); pg.click('#pl-criar'); pg.wait_for_timeout(400)
    # retomar plano anterior
    pg.goto(U + '#planos'); pg.wait_for_timeout(300)
    ok(pg.locator('[data-pretomar]').count() == 2, 'dois planos pausados para retomar')
    pg.click(f'[data-pretomar="{plano1}"]'); pg.wait_for_timeout(400)
    ok('plano atual' in pg.inner_text('#biblia'), 'plano retomado vira o atual')
    pg.goto(U + '#hoje'); pg.wait_for_timeout(300); ok('Seu plano de leitura' in pg.inner_text('#h-plano') and 'dia 2' in pg.inner_text('#h-plano'), 'Hoje retoma do dia 2')
    ok('Do seu plano' in pg.inner_text('#hoje-c'), 'palavra do dia vem do plano')
    # mente
    pg.click('[data-tab=mente]'); ok(pg.locator('[data-study]').count() == 12, '12 pensadores')
    ok('Para estudar' in pg.inner_text('#thinkers'), 'Sábio vê fontes na Mente')
    # tradições em paralelo
    pg.click('#mente-seg [data-go=tradicoes]'); pg.wait_for_timeout(200)
    ok(pg.locator('[data-go^=tema-]').count() >= 6, 'temas das tradições')
    faltando = pg.evaluate("SDS.TEMAS.flatMap(t=>SDS.TRADICOES.filter(r=>{const c=t.t[r.id];return !c||!c.o||!c.e||!c.r||!c.l||!c.p}).map(r=>t.id+':'+r.id))")
    ok(faltando == [], 'temas incompletos: ' + str(faltando))
    pg.click('[data-go=tema-compaixao]'); pg.wait_for_timeout(300)
    ok(pg.locator('#mente-trad details').count() == 8, 'oito tradições no tema')
    pg.click('[data-tvista=lado]'); pg.click('[data-tasp=l]'); pg.wait_for_timeout(500)
    ok('misericordiosos' in pg.inner_text('#mente-trad'), 'texto bíblico no lado a lado')
    ok('Alcorão 21:107' in pg.inner_text('#mente-trad'), 'fonte do Alcorão no lado a lado')
    pg.click('[data-tsel=isla]'); ok('Alcorão 21:107' not in pg.inner_text('#mente-trad'), 'filtro de tradições')
    pg.screenshot(path='test-shots/tradicoes.png', full_page=True)
    pg.click('#mente-seg [data-go=mente]'); pg.wait_for_timeout(300); ok(pg.is_visible('#mente-pens'), 'volta para os pensadores')
    # corpo
    pg.click('[data-tab=corpo]'); pg.click('[data-gen=Mulher]'); pg.click('#perfil-save')
    ok('Meio da caminhada' in pg.inner_text('#perfil'), 'jornada pela idade da abertura')
    for _ in range(3):
        pg.click('[data-hab="agua:1"]')
    ok('3' in pg.inner_text('#habitos output >> nth=0'), 'água registrada')
    # diário
    pg.click('[data-tab=diario]'); pg.fill('#q0', 'teste'); pg.click('#save'); ok(pg.locator('.entry').count() == 1, 'diário salvou')
    pg.click('[data-del] >> nth=0'); pg.click('[data-delok]'); ok(pg.locator('.entry').count() == 0, 'apagar com confirmação')
    # ajustes: mudar camada e tema
    pg.click('[aria-label=Ajustes]'); pg.wait_for_timeout(300); ok(pg.locator('#voz').count() == 1, 'escolha de voz nos Ajustes')
    pg.click('[data-aj="vel:1.2"]'); ok(pg.evaluate("JSON.parse(localStorage.getItem('sds-ajustes')).vel") == 1.2, 'velocidade salva')
    pg.click('[data-aj="camada:neofito"]')
    pg.click('[data-aj="tema:dark"]'); ok(pg.evaluate("document.documentElement.dataset.theme") == 'dark', 'tema escuro')
    pg.goto(U + '#hoje'); pg.wait_for_timeout(300); ok('Para estudar' not in pg.inner_text('#hoje-c'), 'Neófito não vê as fontes')
    pg.reload(); pg.wait_for_timeout(600); ok(not pg.is_visible('#onb'), 'abertura não repete')
    pg.click('[aria-label=Ajustes]'); pg.click('#apagar'); pg.click('#apagar-ok'); pg.wait_for_timeout(800)
    ok(pg.is_visible('#onb'), 'apagar tudo volta para a abertura')

    # ---------- INFANTIL ----------
    pg = b.new_context(viewport={'width': 390, 'height': 844}).new_page()
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(U); pg.wait_for_timeout(800)
    abertura(pg, 'Lia', 8, 1)
    ok(pg.locator('#quiz').count() == 0, 'infantil não tem o teste do Mapa')
    ok('Para conversar' in pg.inner_text('#hoje-c'), 'infantil tem a pergunta para a família')
    ok('Você sabia' in pg.inner_text('#hoje-c'), 'infantil acólito vê a curiosidade')
    pg.click('[data-humor="3"]'); ok('Disque 100' in pg.inner_text('#humor'), 'medo mostra ajuda')
    ok(pg.is_visible('#celebra'), 'medalha Primeiro passo comemorada')
    pg.click('#celebra-ok'); ok('1 ponto' in pg.inner_text('#streak-chip'), 'pontos no cabeçalho')
    # Saber: dicionário, busca e seções
    pg.click('[data-tab=mente]'); ok(pg.locator('[data-aba]').count() == 5, 'cinco seções no Saber')
    pg.fill('#busca', 'amém'); ok(pg.locator('#thinkers details').count() == 1, 'busca no dicionário')
    pg.click('#thinkers summary'); pg.click('[data-lido^="dic:"]')
    ok('3 pts' in pg.inner_text('#streak-chip'), 'palavra aprendida soma pontos')
    for aba in ['crer', 'rito', 'festa', 'codex']:
        pg.click(f'[data-aba={aba}]'); ok(pg.locator('#thinkers details').count() >= 7, f'seção {aba} tem conteúdo')
    # Práticas: jornada longa
    pg.click('[data-tab=corpo]'); ok(pg.locator('[data-jcomecar]').count() == 5, 'cinco jornadas')
    pg.click('[data-jcomecar=silencio]'); ok('Dia 1 de 21' in pg.inner_text('#kidpraticas'), 'jornada começou')
    pg.click('[data-jfiz=silencio]'); ok('Volte amanhã' in pg.inner_text('#kidpraticas'), 'um dia por vez')
    if pg.is_visible('#celebra'): pg.click('#celebra-ok')
    ok('O que são as práticas' in pg.inner_text('#kidpraticas'), 'introdução às práticas')
    # fazer uma jornada inteira simulando dias anteriores
    pg.evaluate("localStorage.setItem('sds-jor', JSON.stringify({servico:{feitos:Array.from({length:13},(_, i)=>'2020-01-'+String(i+1).padStart(2,'0'))}}))")
    pg.reload(); pg.wait_for_timeout(600); pg.click('[data-tab=corpo]'); pg.click('[data-jfiz=servico]'); pg.wait_for_timeout(200)
    vistos = []
    for _ in range(5):
        if not pg.is_visible('#celebra'): break
        vistos.append(pg.inner_text('#celebra')); pg.click('#celebra-ok'); pg.wait_for_timeout(400)
    ok(any('Coração que serve' in v for v in vistos), 'medalha ao completar a jornada')
    pg.goto(U + '#medalhas'); pg.wait_for_timeout(300); ok(pg.locator('.med').count() == 18, '18 medalhas na vitrine')
    ok(pg.locator('.med:not(.off)').count() >= 2, 'medalhas ganhas aparecem')
    pg.screenshot(path='test-shots/infantil-medalhas.png', full_page=True)
    pg.goto(U + '#hoje'); pg.wait_for_timeout(300)
    pg.screenshot(path='test-shots/infantil-hoje.png', full_page=True)
    ok(pg.inner_text('[data-tab=mente]').strip().endswith('Saber'), 'aba Saber')
    pg.click('[data-tab=mente]'); pg.click('[data-aba=codex]'); ok(pg.locator('[data-study]').count() == 12, '12 curiosidades')
    pg.click('[data-tab=corpo]'); ok('Corpo de criança' in pg.inner_text('#perfil'), 'jornada infantil')
    ok('Disque 100' in pg.inner_text('#safety'), 'ajuda para crianças no Corpo')
    pg.click('[data-tab=diario]'); ok('Meu caderno' in pg.inner_text('#diario-t'), 'caderno infantil')
    pg.click('[data-tab=biblia]'); pg.wait_for_timeout(300); ok('Davi e Golias' in pg.inner_text('#biblia'), 'histórias da Bíblia')

    # ---------- ADULTO MUÇULMANO ----------
    pg = b.new_context(viewport={'width': 390, 'height': 844}).new_page()
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(U); pg.wait_for_timeout(800)
    abertura(pg, 'Omar', 40, 1, fe='isla')
    ok('Islã' in pg.inner_text('#h-ref'), 'palavra do dia da tradição islâmica')
    ok('Bíblia' not in pg.inner_text('#h-plano'), 'sem plano bíblico para o Islã')
    pg.click('[data-tab=biblia]'); pg.wait_for_timeout(300)
    ok('Alcorão' in pg.inner_text('#biblia'), 'leitura começa pelo Alcorão')
    pg.screenshot(path='test-shots/isla-leitura.png', full_page=True)

    # ---------- JOVEM ----------
    pg = b.new_context(viewport={'width': 390, 'height': 844}).new_page()
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(U); pg.wait_for_timeout(800)
    abertura(pg, 'Leo', 15, 0)
    ok(pg.locator('#quiz').count() == 1, 'jovem tem o teste do Mapa')
    ok('Na camada Acólito' in pg.inner_text('#hoje-c'), 'jovem neófito vê o convite para aprofundar')
    pg.click('[data-tab=corpo]'); pg.click('[data-gen=Homem]'); pg.click('#perfil-save')
    ok('Juventude' in pg.inner_text('#perfil'), 'jornada da juventude')

    print('ERROS JS:', errs)
    print('FALHAS:', fails)
    sys.exit(1 if errs or fails else 0)
