/* Divino Saber · lógica do app. O conteúdo fica em conteudo.js */
{
const VERSAO='0.3.0';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SV=b=>`<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b}</svg>`;
const SIG=[
 `<circle cx="50" cy="50" r="36"/><circle cx="50" cy="50" r="28" stroke-opacity=".35" stroke-dasharray="2 5"/>`,
 `<circle cx="50" cy="50" r="36" stroke-opacity=".3"/><circle class="acc" cx="50" cy="50" r="6" fill="currentColor"/>`,
 `<circle cx="50" cy="50" r="12"/><circle cx="50" cy="50" r="22" stroke-opacity=".7"/><circle cx="50" cy="50" r="32" stroke-opacity=".45"/><circle cx="50" cy="50" r="42" stroke-opacity=".22"/><circle class="acc" cx="50" cy="50" r="4" fill="currentColor"/>`,
 `<circle cx="50" cy="50" r="36"/><path d="M50 10 46 32 54 50 46 68 50 90"/>`,
 `<circle cx="50" cy="50" r="38"/><rect x="27" y="27" width="46" height="46"/><circle class="acc" cx="50" cy="50" r="4" fill="currentColor"/>`,
 `<path d="M14 84H86"/><rect x="26" y="30" width="10" height="54"/><rect x="64" y="30" width="10" height="54"/><path d="M31 30Q50 4 69 30"/><circle class="acc" cx="50" cy="62" r="4" fill="currentColor"/>`,
 `<path d="M8 58H60V92"/><path d="M60 58Q78 60 90 40" stroke-dasharray="3 5" stroke-opacity=".6"/><circle class="acc" cx="54" cy="50" r="5" fill="currentColor"/>`,
 `<circle cx="50" cy="50" r="38"/><path d="M50 14 57 50 50 86 43 50Z"/><path d="M50 14 57 50H43Z" fill="currentColor"/><path d="M50 4V10M50 90V96M4 50H10M90 50H96"/>`,
 `<path d="M8 32C34 6 66 58 92 32"/><path d="M8 50C34 76 66 24 92 50"/><path d="M8 68C34 42 66 94 92 68"/><circle class="acc" cx="50" cy="50" r="4" fill="currentColor"/>`,
 `<circle cx="50" cy="50" r="34"/><path d="M50 16A34 34 0 0 1 50 84A20 34 0 0 0 50 16Z" fill="currentColor" fill-opacity=".85"/>`,
 `<path d="M50 50a3 3 0 0 1 6 0a6 6 0 0 1-12 0a9 9 0 0 1 18 0a12 12 0 0 1-24 0a15 15 0 0 1 30 0a18 18 0 0 1-36 0a21 21 0 0 1 42 0"/><circle class="acc" cx="50" cy="50" r="3" fill="currentColor"/>`,
 `<circle cx="50" cy="50" r="40"/><path d="M50 14 82 70H18Z"/><rect x="38" y="44" width="24" height="24" stroke-opacity=".6"/><circle class="acc" cx="50" cy="56" r="4" fill="currentColor"/>`,
 `<path d="M22 18h40a16 16 0 0 1 16 16v48H38a16 16 0 0 1-16-16z"/><path d="M22 66a16 16 0 0 1 16-16h40"/><path d="M50 28v14M43 35h14"/>`
];
const ICON=i=>SV(SIG[i]);
const C=SDS.CONCEITOS;

/* ---------- armazenamento ---------- */
const lsGet=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){toast('Sem espaço para guardar no celular')}};
const S={entries:lsGet('sds-diario',[]),prog:lsGet('sds-prog',{}),ciclos:lsGet('sds-ciclos',0),perfil:lsGet('sds-perfil',null),mapa:lsGet('sds-mapa',null),
 dias:lsGet('sds-dias',[]),hab:lsGet('sds-hab',{}),pos:lsGet('sds-pos',null),planos:lsGet('sds-planos',{}),aj:lsGet('sds-ajustes',{zoom:100,tema:'auto',lembrete:false,hora:'07:30'}),onb:lsGet('sds-onb',false)};
lsSet('sds-versao',3);
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),2600)};
window.addEventListener('error',e=>{console.error(e.error||e.message);toast('Algo não saiu como esperado. Tente de novo.')});
window.addEventListener('unhandledrejection',e=>{console.error(e.reason)});

/* ---------- datas ---------- */
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const hoje=()=>ymd(new Date());
const addDias=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const doyOf=d=>Math.floor((new Date(d.getFullYear(),d.getMonth(),d.getDate())-new Date(d.getFullYear(),0,0))/864e5);

/* ---------- ponte com o Android ---------- */
const N=window.SDSNative||null;
async function share(text){
 try{if(N&&N.share){N.share(text);return}
  if(navigator.share){await navigator.share({text});return}
  await navigator.clipboard.writeText(text);toast('Texto copiado. É só colar onde quiser.')}catch(e){if(e&&e.name!='AbortError')toast('Não foi possível compartilhar agora')}}
let falando=null;
function speak(text,btn){
 const prev=falando;if(prev){stopSpeak();if(prev===btn)return}
 falando=btn||true;if(btn)btn.textContent='Parar';
 if(N&&N.speak){N.speak(text);return}
 if(window.speechSynthesis){const u=new SpeechSynthesisUtterance(text);u.lang='pt-BR';u.rate=.95;u.onend=()=>window.onTtsDone();speechSynthesis.speak(u);return}
 toast('Leitura em voz alta indisponível neste aparelho');window.onTtsDone()}
function stopSpeak(){try{if(N&&N.stopSpeak)N.stopSpeak();else if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}window.onTtsDone()}
window.onTtsDone=()=>{if(falando&&falando.textContent!==undefined)falando.textContent='Ouvir';falando=null};
const ASSIN='\n\nDivino Saber · Sociedade do Divino Saber';

/* ---------- Bíblia ---------- */
let LIVROS=[];const LIVRO={};const cacheLivro={};
const pBiblia=fetch('biblia/livros.json').then(r=>r.json()).then(l=>{LIVROS=l;l.forEach((b,i)=>LIVRO[b[0]]={code:b[0],nome:b[1],ab:b[2],caps:b[3],i})}).catch(()=>{});
function livro(code){if(!cacheLivro[code])cacheLivro[code]=fetch(`biblia/${code}.json`).then(r=>{if(!r.ok)throw new Error('livro');return r.json()});return cacheLivro[code]}
function parseRef(r){const m=/^([1-3]?[A-Z]{2,3})\s+(\d+)(?::(\d+)(?:-(\d+))?)?$/.exec(String(r).trim());if(!m)return null;return{b:m[1],c:+m[2],v1:m[3]?+m[3]:null,v2:m[4]?+m[4]:(m[3]?+m[3]:null)}}
function refLabel(r){const p=parseRef(r);if(!p)return r;const L=LIVRO[p.b];const n=L?L.nome:p.b;return p.v1?`${n} ${p.c}:${p.v1}${p.v2!=p.v1?'-'+p.v2:''}`:`${n} ${p.c}`}
async function refText(r){await pBiblia;const p=parseRef(r);if(!p)return'';const ch=(await livro(p.b))[p.c-1]||[];const vs=p.v1?ch.slice(p.v1-1,p.v2):ch;return vs.join(' ')}

/* ---------- conteúdo do dia ---------- */
const PENS=C.map((x,i)=>({w:x.w,d:x.d,i:x.i,b:x.b,c:i})).concat(SDS.PENSADORES_EXTRA||[]);
const T=doyOf(new Date())%12;
function diaDe(d){const k=doyOf(d);
 if(SDS.DEVOCIONAL&&SDS.DEVOCIONAL.length){const e=SDS.DEVOCIONAL[(k-1)%SDS.DEVOCIONAL.length];const ci=(e.conceito??k)%12;
  return{c:ci,tit:e.titulo,exp:C[ci].e,ref:e.ref,v:null,l:e.texto,p:e.pergunta}}
 const ci=k%12,x=C[ci];return{c:ci,tit:x.s,exp:x.e,refTxt:x.r,v:x.v,l:x.l,p:x.p}}
const D=diaDe(new Date());

/* ---------- constância ---------- */
const MARCOS=[7,21,40,100,365];
function sequencia(){const set=new Set(S.dias);let n=0,d=new Date();if(!set.has(ymd(d)))d=addDias(d,-1);while(set.has(ymd(d))){n++;d=addDias(d,-1)}return n}
function marcarDia(){const k=hoje();if(S.dias.includes(k))return;S.dias.push(k);if(S.dias.length>800)S.dias=S.dias.slice(-800);lsSet('sds-dias',S.dias);
 const n=sequencia();if(MARCOS.includes(n))toast(n==40?'40 dias seguidos! Como os 40 dias no deserto: você atravessou.':`${n} dias seguidos! Que bela constância.`);renderConstancia()}
function renderConstancia(){const n=sequencia(),set=new Set(S.dias);const prox=MARCOS.find(m=>m>n)||n+1;
 $('#streak-chip').textContent=n?`${n} ${n>1?'dias':'dia'}`:'';
 let dots='';for(let i=6;i>=0;i--){const d=addDias(new Date(),-i);dots+=`<i class="${set.has(ymd(d))?'on':''}">${'DSTQQSS'[d.getDay()]}</i>`}
 $('#constancia').innerHTML=`<p class="lbl"><b>Constância</b> Um passo por dia</p><div class="row"><div><span class="big">${n}</span> <span>${n==1?'dia seguido':'dias seguidos'}</span></div></div><div class="dots" aria-label="Últimos 7 dias">${dots}</div><p class="note">${n?`Faltam ${prox-n} para o marco de ${prox} dias.`:'Leia a palavra, ore, escreva ou cuide do corpo: qualquer passo conta para o dia.'}</p>`}

/* ---------- navegação ---------- */
const TABS=[['hoje','Hoje',1],['biblia','Bíblia',12],['mente','Mente',11],['corpo','Corpo',4],['diario','Diário',8]];
$('#tabs').innerHTML=TABS.map(([k,l,s])=>`<button data-tab="${k}">${SV(SIG[s])}${l}</button>`).join('');
function rota(){const h=(location.hash||'#hoje').slice(1);if(/^(ler|livro|plano)-/.test(h)||h=='biblia'||h=='planos')return['biblia',h];return[['hoje','mente','corpo','diario','ajustes'].includes(h)?h:'hoje',h]}
function show(){const [v,h]=rota();stopSpeak();limparSel();
 document.querySelectorAll('.view').forEach(e=>e.classList.toggle('on',e.id=='v-'+v));
 document.querySelectorAll('[data-tab]').forEach(b=>{if(b.dataset.tab==v)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 if(v=='biblia')renderBiblia(h);if(v=='ajustes')renderAjustes();if(v=='hoje'){renderPlanoHoje();renderConstancia()}
 window.scrollTo(0,0)}
window.addEventListener('hashchange',show);
const ir=h=>{if(location.hash=='#'+h)show();else location.hash=h};

/* ---------- Hoje ---------- */
$('#today').textContent=new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
$('#hero').innerHTML=`<div><small>${C[D.c].n} · ${D.c+1} de 12</small><h1>${esc(D.tit)}</h1><p>${esc(D.exp)}</p></div><div class="sg">${ICON(D.c)}</div>`;
let versoHoje=D.v,refHoje=D.refTxt||'';
function renderVerso(){$('#h-ref').textContent=refHoje;$('#h-verse').innerHTML=`<p class="verse">“${esc(versoHoje||'...')}”</p><div class="lens"><strong>Na prática.</strong> ${esc(D.l)}</div><p class="q">${esc(D.p)}</p>`}
renderVerso();
if(D.ref){pBiblia.then(()=>refText(D.ref)).then(t=>{versoHoje=t;refHoje=refLabel(D.ref);renderVerso()}).catch(()=>{})}
const textoHoje=()=>`“${versoHoje}”\n(${refHoje})\n\n${D.l}\n\n${D.p}${ASSIN}`;
const pd=PENS[doyOf(new Date())%PENS.length];
$('#h-thinker').innerHTML=`<div class="row"><div class="ico" aria-hidden="true">${ICON(pd.c%12)}</div><div><h3>${esc(pd.w)}</h3><p class="ref">${esc(pd.d)}</p></div></div><p style="margin:10px 0 0">${esc(pd.i)}</p><p style="margin:12px 0 0"><button class="btn ghost" data-go="mente">Ver todos os pensadores</button></p>`;
function renderPlanoHoje(){const ativo=SDS.PLANOS.find(p=>S.planos[p.id]&&!planoFeito(p));const el=$('#h-plano');
 if(ativo){const n=(S.planos[ativo.id].lidos||[]).length;const d=ativo.dias[Math.min(n,ativo.dias.length-1)];
  el.innerHTML=`<p class="lbl"><b>Plano de leitura</b> ${esc(ativo.titulo)} · dia ${n+1} de ${ativo.dias.length}</p><h3>${esc(d[1])}</h3><p class="ref">${esc(refLabel(d[0]))}</p><div class="btns"><button class="btn" data-go="plano-${ativo.id}">Continuar</button></div>`}
 else el.innerHTML=`<p class="lbl"><b>Bíblia</b> Planos de leitura</p><h3>Leia a Bíblia com um propósito</h3><p style="margin:8px 0 0">Planos curtos para momentos da vida: ansiedade, recomeço, luto e saudade.</p><div class="btns"><button class="btn ghost" data-go="planos">Ver planos</button></div>`}

/* ---------- Teste do Mapa ---------- */
const AREAS=SDS.AREAS,QS=SDS.PERGUNTAS;let Q=null;
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function quizStart(){Q={i:0,sc:{},hist:[],ops:QS.map(q=>shuffle(q[1]))};renderQuiz()}
function quizResult(){const pri=['borda','sombra','portal','fratura','trama','circulo'];
 const rank=pri.slice().sort((a,b)=>(Q.sc[b]||0)-(Q.sc[a]||0)||pri.indexOf(a)-pri.indexOf(b));
 S.mapa={a:rank[0],b:(Q.sc[rank[1]]||0)>=2?rank[1]:null,t:Date.now()};lsSet('sds-mapa',S.mapa);Q=null;marcarDia();renderQuiz()}
function renderQuiz(){const el=$('#quiz');
 if(Q){const [q]=QS[Q.i];el.innerHTML=`<p class="lbl"><b>Mapa</b> Pergunta ${Q.i+1} de ${QS.length}</p><div class="bar"><i style="width:${Q.i/QS.length*100}%"></i></div><p class="qtext">${esc(q)}</p>${Q.ops[Q.i].map((o,k)=>`<button class="opt" data-opt="${k}">${esc(o[0])}</button>`).join('')}<div class="btns">${Q.i?'<button class="link" id="q-back">Voltar</button>':''}<button class="link" id="q-quit" style="margin-left:auto">Sair do teste</button></div>`;return}
 if(S.mapa&&AREAS[S.mapa.a]){const A=AREAS[S.mapa.a],B=S.mapa.b&&AREAS[S.mapa.b];
  const quando=new Date(S.mapa.t).toLocaleDateString('pt-BR',{day:'numeric',month:'long'});
  el.innerHTML=`<p class="lbl"><b>Seu mapa</b> resultado de ${quando}</p><div class="res"><div class="ico" aria-hidden="true">${ICON(A.c)}</div><div><h2>${A.t}</h2><span class="tag">Lugar no mapa: ${A.n}</span></div></div><p style="margin:12px 0 0">${A.d}</p>
   <div class="lens"><p class="verse" style="font-size:19px;margin:0">“${A.v}”</p><p class="ref" style="margin:4px 0 0">${A.r}</p></div>
   <p class="q">Três passos pequenos para esta semana</p><ul class="steps">${A.s.map(x=>`<li>${x}</li>`).join('')}</ul>
   ${B?`<p class="note">Também apareceu forte no seu teste: <strong>${B.n}</strong>. ${B.t}.</p>`:''}
   ${S.mapa.a=='borda'?'<p class="note">Se o peso estiver grande demais, ligue para o <a href="tel:188" style="color:var(--ver)">CVV 188</a>, 24h e de graça.</p>':''}
   <label class="f" for="step">Qual destes passos você vai dar? Escreva com suas palavras.</label><textarea id="step" rows="2"></textarea>
   <div class="btns"><button class="btn" id="step-save">Guardar no diário</button><button class="btn ghost" id="share-map">Compartilhar</button><button class="link" id="q-start">Refazer o teste</button></div>`;return}
 el.innerHTML=`<p class="lbl"><b>Mapa</b> Teste de 2 minutos</p><h2>Descubra onde você está no Mapa</h2><p style="margin:8px 0 0">Sete perguntas sobre a sua semana, o seu sono e o que passa pela sua cabeça. No fim, você descobre em que ponto do caminho está e recebe passos práticos para hoje.</p><div class="btns"><button class="btn" id="q-start">Fazer o teste</button></div>`}

/* ---------- Bíblia: leitor e planos ---------- */
let sel=new Set(),cap=null;
function limparSel(){sel.clear();document.querySelectorAll('.vs.sel').forEach(e=>e.classList.remove('sel'));$('#selbar').classList.remove('on')}
const credito='<p class="note">Texto bíblico: Bíblia Livre (BLIVRE), © 2018 Diego Santos, Mario Sérgio e Marco Teles. Licença Creative Commons Atribuição.</p>';
async function renderBiblia(h){const el=$('#biblia');await pBiblia;
 if(!LIVROS.length){el.innerHTML='<div class="err">Não foi possível abrir a Bíblia. Feche e abra o app de novo.</div>';return}
 if(h.startsWith('ler-')){const [,b,c]=h.split('-');return renderCapitulo(b,+c)}
 if(h.startsWith('livro-')){const L=LIVRO[h.slice(6)];if(!L)return ir('biblia');
  el.innerHTML=`<div class="sec"><button class="link" data-go="biblia">‹ Livros</button><h1>${L.nome}</h1><p>${L.caps} ${L.caps>1?'capítulos':'capítulo'}</p></div><div class="chaps">${Array.from({length:L.caps},(_,i)=>`<button data-go="ler-${L.code}-${i+1}">${i+1}</button>`).join('')}</div>`;return}
 if(h.startsWith('plano-'))return renderPlano(h.slice(6));
 const aba=h=='planos'?'planos':'ler';
 let html=`<div class="sec"><h1>Bíblia</h1></div><div class="seg"><button aria-pressed="${aba=='ler'}" data-go="biblia">Ler</button><button aria-pressed="${aba=='planos'}" data-go="planos">Planos</button></div>`;
 if(aba=='ler'){const P=S.pos&&LIVRO[S.pos.b];
  if(P)html+=`<div class="card"><p class="lbl"><b>Continuar lendo</b></p><h3>${P.nome} ${S.pos.c}</h3><div class="btns"><button class="btn" data-go="ler-${P.code}-${S.pos.c}">Abrir</button></div></div>`;
  const grid=l=>`<div class="books">${l.map(b=>`<button data-go="livro-${b[0]}">${b[1]}</button>`).join('')}</div>`;
  html+=`<div class="sec"><h2>Antigo Testamento</h2></div>${grid(LIVROS.slice(0,39))}<div class="sec"><h2>Novo Testamento</h2></div>${grid(LIVROS.slice(39))}${credito}`}
 else{html+=SDS.PLANOS.map(p=>{const st=S.planos[p.id],n=st?(st.lidos||[]).length:0;return`<div class="card"><p class="lbl"><b>${p.dias.length} dias</b>${st?` ${n==p.dias.length?'Concluído':`dia ${n+1}`}`:''}</p><h3>${esc(p.titulo)}</h3><div class="bar"><i style="width:${n/p.dias.length*100}%"></i></div><div class="btns"><button class="btn ${st?'':'ghost'}" data-go="plano-${p.id}">${st?(n==p.dias.length?'Ver de novo':'Continuar'):'Começar'}</button></div></div>`}).join('')+
  '<div class="sec"><h2>Versículos do Codex</h2><p>As doze passagens ligadas aos conceitos do Open Codex.</p></div>'+
  C.map((x,i)=>`<details><summary><div class="ico" aria-hidden="true">${ICON(i)}</div><div class="t"><h3>${esc(x.s)}</h3><span>${esc(x.r)}</span></div></summary><div class="in"><p class="verse">“${esc(x.v)}”</p><div class="lens"><strong>Na prática.</strong> ${esc(x.l)}</div><p class="q">${esc(x.p)}</p><button class="btn ghost" data-sharec="${i}">Compartilhar</button></div></details>`).join('')}
 el.innerHTML=html}
async function renderCapitulo(b,c){const el=$('#biblia'),L=LIVRO[b];if(!L||!(c>=1&&c<=L.caps))return ir('biblia');
 el.innerHTML='<p class="note">Abrindo...</p>';let ch;try{ch=(await livro(b))[c-1]}catch(e){el.innerHTML='<div class="err">Não foi possível abrir este capítulo.</div>';return}
 cap={b,c,vs:ch};S.pos={b,c};lsSet('sds-pos',S.pos);marcarDia();
 const prev=c>1?`ler-${b}-${c-1}`:(L.i>0?`ler-${LIVROS[L.i-1][0]}-${LIVROS[L.i-1][3]}`:null);
 const next=c<L.caps?`ler-${b}-${c+1}`:(L.i<65?`ler-${LIVROS[L.i+1][0]}-1`:null);
 el.innerHTML=`<div class="sec"><button class="link" data-go="livro-${b}">‹ ${L.nome}</button><h1>${L.nome} ${c}</h1></div>
  <div class="btns" style="margin:0 4px"><button class="btn ghost speak" id="speak-cap">Ouvir capítulo</button></div>
  <div class="card reader"><p>${ch.map((t,i)=>`<span class="vs" data-v="${i+1}"><sup>${i+1}</sup>${esc(t)} </span>`).join('')}</p></div>
  <p class="note" style="margin:8px 4px">Toque num versículo para compartilhar ou ouvir.</p>
  <div class="chnav">${prev?`<button class="btn ghost" data-go="${prev}">‹ Anterior</button>`:'<span></span>'}${next?`<button class="btn ghost" data-go="${next}">Próximo ›</button>`:''}</div>${credito}`}
function selRef(){const v=[...sel].sort((a,b)=>a-b);const L=LIVRO[cap.b];let r=`${L.nome} ${cap.c}:${v[0]}`;if(v.length>1)r+=(v[v.length-1]-v[0]==v.length-1)?`-${v[v.length-1]}`:v.slice(1).map(x=>','+x).join('');return{v,r}}
function renderPlano(id){const p=SDS.PLANOS.find(x=>x.id==id);if(!p)return ir('planos');const st=S.planos[id];const lidos=st?st.lidos||[]:[];
 $('#biblia').innerHTML=`<div class="sec"><button class="link" data-go="planos">‹ Planos</button><h1>${esc(p.titulo)}</h1><p>${p.dias.length} dias · ${lidos.length} lidos</p><div class="bar"><i style="width:${lidos.length/p.dias.length*100}%"></i></div></div>
  ${st?'':`<div class="btns" style="margin:0 4px"><button class="btn" data-pstart="${id}">Começar este plano</button></div>`}
  ${p.dias.map((d,i)=>`<details ${st&&i==lidos.length?'open':''}><summary><div class="ico" aria-hidden="true">${lidos.includes(i)?ICON(1):`<span style="font:600 18px Inter">${i+1}</span>`}</div><div class="t"><h3>${esc(d[1])}</h3><span>${esc(refLabel(d[0]))}</span></div>${lidos.includes(i)?'<span class="ok">Lido</span>':''}</summary><div class="in"><div class="reader" data-ptext="${esc(d[0])}"><p class="note">Carregando o texto...</p></div><p class="q">${esc(d[2])}</p><div class="btns">${st?`<button class="btn ${lidos.includes(i)?'ghost':''}" data-pdia="${id}:${i}">${lidos.includes(i)?'Desmarcar':'Marcar como lido'}</button>`:''}<button class="btn ghost" data-pshare="${id}:${i}">Compartilhar</button></div></div></details>`).join('')}${credito}`;
 document.querySelectorAll('[data-ptext]').forEach(async e=>{try{e.innerHTML=`<p>${esc(await refText(e.dataset.ptext))}</p>`}catch(x){e.innerHTML='<p class="note">Texto indisponível.</p>'}})}
const planoFeito=p=>(S.planos[p.id]?.lidos||[]).length>=p.dias.length;

/* ---------- Mente ---------- */
function renderMente(){const op=[...document.querySelectorAll('#thinkers details')].map(d=>d.open);const tot=PENS.length;const n=PENS.filter((x,i)=>S.prog[i]).length;
 $('#prog').style.width=(n/tot*100)+'%';$('#prog-t').textContent=`${n} de ${tot} estudados`+(S.ciclos?` · ${S.ciclos} ${S.ciclos>1?'ciclos completos':'ciclo completo'}`:'');
 $('#cycle').innerHTML=n==tot?`<div class="card seal"><div class="ico" aria-hidden="true">${ICON(11)}</div><h2>Ciclo completo</h2><p style="margin:8px 0 0">Você percorreu todos os pensadores e conceitos do Codex, do Zero aos Números. Como as estações, o caminho recomeça, e cada volta é mais funda que a anterior.</p><div class="btns" style="justify-content:center"><button class="btn" id="cycle-new">Começar novo ciclo</button><button class="btn ghost" id="cycle-share">Compartilhar</button></div></div>`:'';
 const hj=doyOf(new Date())%tot;
 $('#thinkers').innerHTML=PENS.map((x,i)=>`<details ${(op.length?op[i]:i==hj)?'open':''}><summary><div class="ico" aria-hidden="true">${ICON(x.c%12)}</div><div class="t"><h3>${esc(x.w)}</h3><span>${i+1} · ${esc(C[x.c%12].n)} · ${esc(x.d)}</span></div>${S.prog[i]?'<span class="ok">Estudado</span>':''}</summary><div class="in"><p>${esc(x.i)}</p><div class="lens"><strong>E o que isso tem a ver com a fé?</strong> ${esc(x.b)}</div><div class="btns"><button class="btn ${S.prog[i]?'ghost':''}" data-study="${i}">${S.prog[i]?'Desmarcar':'Marcar como estudado'}</button><button class="btn ghost speak" data-speakp="${i}">Ouvir</button></div></div></details>`).join('')}

/* ---------- Corpo ---------- */
const faixa=id=>Math.max(0,SDS.FAIXAS.findIndex(f=>id>=f[0]&&id<=f[1]));
function jornada(){const p=S.perfil;if(!p)return[];const f=faixa(p.idade);const l=SDS.JORNADAS[f].slice();const G=SDS.JORNADA_GENERO[p.genero];
 if(G)l.push(p.genero=='Mulher'?(p.idade>=45?G[1]:G[0]):(p.idade>=45?G[1]:p.idade>=18?G[0]:null));return l.filter(Boolean)}
let editPerfil=false;
function renderCorpo(){const p=S.perfil,el=$('#perfil');
 if(!p||editPerfil){el.innerHTML=`<p class="lbl"><b>Sua jornada</b> Leva 10 segundos</p><h2>Conte um pouco sobre você</h2><p style="margin:8px 0 0">Corpo e espírito andam juntos. A sua idade e o seu momento de vida guiam as práticas e as metas que aparecem para você.</p>
  <label class="f" for="idade">Sua idade</label><input type="number" id="idade" inputmode="numeric" min="13" max="120" value="${p?esc(p.idade):''}">
  <p style="margin:12px 0 6px;font-size:14px;color:var(--mute)">Você é</p><div class="chips">${['Mulher','Homem','Prefiro não dizer'].map(g=>`<button class="chip" data-gen="${g}" aria-pressed="${!!(p&&p.genero==g)}">${g}</button>`).join('')}</div>
  <div class="btns"><button class="btn" id="perfil-save">Montar minha jornada</button>${p?'<button class="link" id="perfil-cancel">Cancelar</button>':''}</div><p class="note">Fica guardado só neste celular.</p>`;$('#jornada').innerHTML='';renderHabitos();return}
 const f=SDS.FAIXAS[faixa(p.idade)];
 el.innerHTML=`<p class="lbl"><b>Sua jornada</b> ${f[3]}${p.genero!='Prefiro não dizer'?' · '+p.genero:''}</p><h2>${f[2]}</h2><p style="margin:8px 0 0">Práticas escolhidas para o seu momento. Cada uma vem com uma palavra para lembrar que cuidar do corpo também é oração.</p><div class="btns"><button class="link" id="perfil-edit">Alterar idade ou gênero</button></div>`;
 $('#jornada').innerHTML=jornada().map(x=>`<div class="card"><div class="row"><div class="ico" aria-hidden="true">${ICON(4)}</div><div><h3>${x[0]}</h3><p class="ref">${x[1]}</p></div></div><p style="margin:10px 0 0">${x[2]}</p><div class="lens" style="font:italic 500 17px/1.4 'EB Garamond',serif">${x[3]}</div></div>`).join('');renderHabitos()}
let habVer='agua';
const HAB={agua:['Água','copos',1,0,20],sono:['Sono','horas',.5,0,14],mov:['Movimento','min',10,0,300]};
function meta(){return SDS.METAS[S.perfil?faixa(S.perfil.idade):1]}
function okHab(k,v){const m=meta();if(v==null)return false;return k=='sono'?v>=m.sono[0]&&v<=m.sono[1]+1:v>=m[k]}
function renderHabitos(){const k=hoje(),d=S.hab[k]||{},m=meta();
 const linha=(id)=>{const [n,u]=HAB[id];const v=d[id]??0;const alvo=id=='sono'?`${m.sono[0]} a ${m.sono[1]} h`:`${m[id]} ${u}`;
  return`<div class="hab"><div><strong>${n}</strong><p class="ref" style="margin:2px 0 0">Meta: ${alvo}${okHab(id,d[id])?' · cumprida':''}</p></div><div class="step"><button data-hab="${id}:-1" aria-label="Menos ${n}">−</button><output>${String(v).replace('.',',')}</output><button data-hab="${id}:1" aria-label="Mais ${n}">+</button></div></div>`};
 let bars='',lbl='';const max=HAB[habVer][4]&&habVer=='agua'?Math.max(m.agua,10):habVer=='sono'?10:Math.max(m.mov*1.5,60);
 for(let i=6;i>=0;i--){const dd=addDias(new Date(),-i),v=(S.hab[ymd(dd)]||{})[habVer]??0;bars+=`<span class="${okHab(habVer,(S.hab[ymd(dd)]||{})[habVer])?'ok':''}" style="height:${Math.min(100,v/max*100)}%" title="${v}"></span>`;lbl+=`<span>${'DSTQQSS'[dd.getDay()]}</span>`}
 $('#habitos').innerHTML=`<p class="lbl"><b>Hábitos de hoje</b> Templo cuidado</p>${linha('agua')}${linha('sono')}${linha('mov')}
  <div class="seg" style="grid-template-columns:repeat(3,1fr)">${Object.keys(HAB).map(id=>`<button aria-pressed="${habVer==id}" data-habver="${id}">${HAB[id][0]}</button>`).join('')}</div>
  <div class="week" aria-label="Últimos 7 dias">${bars}</div><div class="wl">${lbl}</div><p class="note">As metas são referências gerais para a sua idade. Siga sempre a orientação do seu médico.</p>`}
$('#practices').innerHTML=SDS.PRATICAS.map(p=>`<div class="card"><div class="row"><div class="ico" aria-hidden="true">${ICON(p[1])}</div><div><h3>${p[0]}</h3><p class="ref">${p[2]}</p></div></div><p style="margin:10px 0 0">${p[3]}</p>${p[4]?`<p style="margin:12px 0 0"><button class="btn ghost" data-ex="${p[4]}">Escrever no diário</button></p>`:''}</div>`).join('');
let bt=null;
function breathStop(msg){clearTimeout(bt);bt=null;$('#bstart').textContent='Começar';$('#orb').style.transitionDuration='1s';$('#orb').style.transform='scale(.55)';$('#phase').textContent=msg||'Quando quiser, comece'}
function breathRun(){const P=[['Puxe o ar',4,1],['Segure',2,1],['Solte devagar',6,.55]];let cyc=0,k=0;
 const step=()=>{if(k==3){k=0;cyc++}if(cyc==5){breathStop('Pronto. Corpo e alma no mesmo compasso.');marcarDia();return}
  const [n,s,sc]=P[k++];$('#phase').textContent=`${n} · ${s}s`;$('#phase-n').textContent=`Vez ${cyc+1} de 5`;
  const o=$('#orb');o.style.transitionDuration=s+'s';o.style.transform=`scale(${sc})`;bt=setTimeout(step,s*1000)};step()}

/* ---------- Diário ---------- */
const EX=SDS.EXERCICIOS;
$('#ex').innerHTML=Object.entries(EX).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('');
function renderForm(){const e=EX[$('#ex').value];$('#ex-src').textContent=e[1]=='Diário'?'':'Do Open Codex: '+e[1];
 $('#exf').innerHTML=e[2].map((q,i)=>`<label class="f" for="q${i}">${q}</label><textarea id="q${i}" rows="${e[2].length==1?7:3}"></textarea>`).join('')}
let apagar=null;
function renderDiario(){$('#count').textContent=S.entries.length?`${S.entries.length} no total`:'';
 $('#entries').innerHTML=S.entries.length?S.entries.map(x=>`<div class="entry"><h4>${esc(x.titulo)}</h4><time>${esc(new Date(x.t).toLocaleString('pt-BR',{dateStyle:'medium',timeStyle:'short'}))}</time><dl>${(x.campos||[]).map(f=>`<dt>${esc(f.q)}</dt><dd>${esc(f.a)}</dd>`).join('')}</dl>${apagar==x.id?`<button class="del" data-delok="${esc(x.id)}" style="color:var(--ver)">Confirmar: apagar este registro</button> <button class="del" data-delno>Cancelar</button>`:`<button class="del" data-del="${esc(x.id)}">Apagar</button>`}</div>`).join(''):'<p class="note" style="margin:0">Nada escrito ainda. Comece por "Quando estou dividido": é o mais rápido.</p>'}
function addEntry(titulo,campos){const x={id:'l'+Date.now(),t:Date.now(),titulo,campos};S.entries.unshift(x);lsSet('sds-diario',S.entries);renderDiario();marcarDia();toast('Guardado no diário')}

/* ---------- Ajustes ---------- */
function aplicarAjustes(){const a=S.aj;const r=document.documentElement;
 if(a.tema=='auto')r.removeAttribute('data-theme');else r.setAttribute('data-theme',a.tema);
 try{if(N&&N.setTextZoom)N.setTextZoom(a.zoom);else document.body.style.zoom=a.zoom/100}catch(e){}
 try{if(N&&N.setTheme)N.setTheme(a.tema)}catch(e){}}
const salvarAj=()=>{lsSet('sds-ajustes',S.aj);aplicarAjustes()};
let confirmarApagar=false;
function renderAjustes(){const a=S.aj;const ch=(nome,ops,val)=>`<div class="chips">${ops.map(([v,l])=>`<button class="chip" data-aj="${nome}:${v}" aria-pressed="${String(val)==String(v)}">${l}</button>`).join('')}</div>`;
 $('#ajustes').innerHTML=`<div class="sec"><button class="link" data-go="hoje">‹ Voltar</button><h1>Ajustes</h1></div>
 <div class="card"><p class="lbl"><b>Leitura</b></p><p style="margin:0">Tamanho da letra</p>${ch('zoom',[[90,'Pequena'],[100,'Normal'],[115,'Grande'],[130,'Muito grande']],a.zoom)}
  <p style="margin:10px 0 0">Tema</p>${ch('tema',[['auto','Igual ao celular'],['light','Claro'],['dark','Escuro']],a.tema)}</div>
 <div class="card"><p class="lbl"><b>Lembrete diário</b></p><div class="setrow"><div><strong>Receber a palavra do dia</strong><p class="ref" style="margin:2px 0 0">Uma notificação por dia, no horário que você escolher</p></div><button class="switch" role="switch" aria-checked="${a.lembrete}" id="lemb-sw" aria-label="Lembrete diário"></button></div>
  <div class="setrow"><label for="lemb-hora"><strong>Horário</strong></label><input type="time" id="lemb-hora" value="${esc(a.hora)}"></div></div>
 <div class="card"><p class="lbl"><b>Sobre</b></p><h3>${esc(SDS.SOBRE.titulo)}</h3>${SDS.SOBRE.texto.map(t=>`<p>${esc(t)}</p>`).join('')}<div class="btns"><button class="btn ghost" id="rever-onb">Rever as boas-vindas</button></div></div>
 <div class="card"><p class="lbl"><b>Créditos e privacidade</b></p><p style="margin:0 0 8px">Texto bíblico: Bíblia Livre (BLIVRE), © 2018 Diego Santos, Mario Sérgio e Marco Teles, licença Creative Commons Atribuição. Fontes EB Garamond e Inter, licença SIL Open Font.</p><p style="margin:0"><a href="https://dreduardomarchiori.github.io/DivinoSaber/privacidade.html" style="color:var(--lapis-ink)">Política de privacidade</a></p></div>
 <div class="card"><p class="lbl"><b>Seus dados</b></p><p style="margin:0">Tudo fica só neste celular. Apagar remove o diário, o progresso, os hábitos e os ajustes.</p><div class="btns">${confirmarApagar?'<button class="btn" id="apagar-ok" style="background:var(--ver)">Sim, apagar tudo</button><button class="link" id="apagar-no">Cancelar</button>':'<button class="btn ghost" id="apagar">Apagar meus dados</button>'}</div></div>
 <p class="note" style="margin:12px 4px 24px">Divino Saber versão ${VERSAO}</p>`}

/* ---------- Lembrete ---------- */
async function textosLembrete(){await pBiblia;const out=[];const ano=new Date().getFullYear();
 for(let i=1;i<=366;i++){const d=diaDe(new Date(ano,0,i));let v=d.v,r=d.refTxt;if(d.ref){try{v=await refText(d.ref);r=refLabel(d.ref)}catch(e){v=''}}
  const corpo=v?`“${v.length>110?v.slice(0,107).trim()+'...':v}” ${r}`:d.p;out.push([d.tit,corpo])}return out}
async function ligarLembrete(){const a=S.aj;if(!(N&&N.setReminder)){a.lembrete=false;salvarAj();toast('O lembrete funciona no app instalado no celular');renderAjustes();return}
 if(N.notifAllowed&&!N.notifAllowed()){N.requestNotif();return}
 const [h,m]=a.hora.split(':').map(Number);try{N.setReminder(h,m,JSON.stringify(await textosLembrete()));a.lembrete=true;salvarAj();toast(`Lembrete marcado para as ${a.hora}`)}catch(e){a.lembrete=false;salvarAj();toast('Não foi possível marcar o lembrete')}
 if($('#v-ajustes').classList.contains('on'))renderAjustes()}
window.onNotifPerm=ok=>{if(ok)ligarLembrete();else{S.aj.lembrete=false;salvarAj();toast('Sem permissão de notificação. Você pode liberar nas configurações do Android.');if($('#v-ajustes').classList.contains('on'))renderAjustes()}};
function desligarLembrete(){try{if(N&&N.cancelReminder)N.cancelReminder()}catch(e){}S.aj.lembrete=false;salvarAj()}

/* ---------- Boas-vindas ---------- */
let onbI=0;
const ONB=[[1,'Bem-vindo ao Divino Saber',SDS.SOBRE.texto[0]],[11,'Mente, corpo e espírito','Todo dia, uma palavra da Bíblia, um pensador, uma prática para o corpo e um espaço para escrever. Um passo por dia, sem pressa.'],[4,'Seu caminho é só seu','Sem cadastro e sem anúncios. O que você escreve e registra fica só no seu celular.'],[7,'Um lembrete por dia?','Receba a palavra do dia no horário que preferir. Você pode mudar isso depois em Ajustes.']];
function renderOnb(){const [s,t,p]=ONB[onbI],ult=onbI==ONB.length-1;
 $('#onb').innerHTML=`<div class="in"><div class="sg">${ICON(s)}</div><h1>${t}</h1><p>${esc(p)}</p>
  ${ult?`<label class="f" for="onb-hora" style="color:rgba(255,255,255,.85)">Horário</label><input type="time" id="onb-hora" value="${esc(S.aj.hora)}"><div class="btns"><button class="btn" id="onb-lemb">Quero o lembrete</button><button class="btn ghost" id="onb-fim">Agora não</button></div>`:`<div class="btns"><button class="btn" id="onb-next">Continuar</button>${onbI==0?'':'<button class="btn ghost" id="onb-back">Voltar</button>'}</div>`}
  <div class="pg">${ONB.map((x,i)=>`<i class="${i==onbI?'on':''}"></i>`).join('')}</div></div>`;$('#onb').classList.add('on')}
function fimOnb(){S.onb=true;lsSet('sds-onb',true);$('#onb').classList.remove('on');ir('hoje')}

/* ---------- eventos ---------- */
document.addEventListener('click',e=>{const vs=e.target.closest('.vs');
 if(vs&&cap){const n=+vs.dataset.v;sel.has(n)?sel.delete(n):sel.add(n);vs.classList.toggle('sel');$('#selbar').classList.toggle('on',sel.size>0);return}
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.tab)ir(d.tab);
 else if(d.go)ir(d.go);
 else if(b.id=='share-verse'){share(textoHoje());marcarDia()}
 else if(b.id=='speak-verse'){speak(`${refHoje}. ${versoHoje}. ${D.l} ${D.p}`,b);marcarDia()}
 else if(d.sharec!=null){const x=C[+d.sharec];share(`“${x.v}”\n(${x.r})\n\n${x.l}\n\n${x.p}${ASSIN}`)}
 else if(b.id=='q-start'){quizStart();$('#quiz').scrollIntoView({block:'start'})}
 else if(d.opt!=null){const a=Q.ops[Q.i][+d.opt][1];Q.sc[a]=(Q.sc[a]||0)+1;Q.hist.push(a);Q.i++;if(Q.i==QS.length)quizResult();else renderQuiz();$('#quiz').scrollIntoView({block:'start'})}
 else if(b.id=='q-back'){Q.i--;const a=Q.hist.pop();Q.sc[a]--;renderQuiz()}
 else if(b.id=='q-quit'){Q=null;renderQuiz()}
 else if(b.id=='share-map'){const A=AREAS[S.mapa.a];share(`Fiz o teste "Descubra onde você está no Mapa" e deu: ${A.t}.\n\n${A.d}\n\n“${A.v}” (${A.r})${ASSIN}`)}
 else if(b.id=='step-save'){const A=AREAS[S.mapa.a];const a=$('#step').value.trim();const campos=[{q:'Resultado do teste',a:A.t+' ('+A.n+')'}];if(a)campos.push({q:'O passo que vou dar',a});addEntry('Meu lugar no Mapa',campos);$('#step').value=''}
 else if(b.id=='orient'){lsSet('sds-orient',new Date().toDateString());b.textContent='Dia começado com propósito';b.disabled=true;marcarDia();toast('Bom dia. Que seja um dia com sentido.')}
 else if(b.id=='speak-cap'&&cap){speak(`${LIVRO[cap.b].nome}, capítulo ${cap.c}. `+cap.vs.join(' '),b)}
 else if(b.id=='sel-share'&&cap){const {v,r}=selRef();share(`“${v.map(n=>cap.vs[n-1]).join(' ')}”\n(${r})${ASSIN}`)}
 else if(b.id=='sel-speak'&&cap){const {v,r}=selRef();speak(`${r}. `+v.map(n=>cap.vs[n-1]).join(' '),null)}
 else if(b.id=='sel-clear')limparSel();
 else if(d.pstart){S.planos[d.pstart]={inicio:hoje(),lidos:[]};lsSet('sds-planos',S.planos);renderPlano(d.pstart)}
 else if(d.pdia){const [id,i]=d.pdia.split(':');const l=S.planos[id].lidos;const k=+i;const ix=l.indexOf(k);if(ix>=0)l.splice(ix,1);else{l.push(k);marcarDia()}lsSet('sds-planos',S.planos);
  const p=SDS.PLANOS.find(x=>x.id==id);if(planoFeito(p))toast('Plano concluído! Que palavra ficou com você?');renderPlano(id)}
 else if(d.pshare){const [id,i]=d.pshare.split(':');const p=SDS.PLANOS.find(x=>x.id==id),dd=p.dias[+i];refText(dd[0]).then(t=>share(`“${t}”\n(${refLabel(dd[0])})\n\n${dd[2]}${ASSIN}`))}
 else if(d.study!=null){const i=d.study;S.prog[i]=!S.prog[i];lsSet('sds-prog',S.prog);if(S.prog[i])marcarDia();renderMente();if(PENS.every((x,k)=>S.prog[k]))$('#cycle').scrollIntoView({block:'start'})}
 else if(d.speakp!=null){const x=PENS[+d.speakp];speak(`${x.w}. ${x.i} ${x.b}`,b)}
 else if(b.id=='cycle-new'){S.ciclos++;lsSet('sds-ciclos',S.ciclos);S.prog={};lsSet('sds-prog',S.prog);renderMente();toast('Novo ciclo começou')}
 else if(b.id=='cycle-share'){share(`Completei o ciclo dos pensadores do Open Codex no app Divino Saber: do Zero aos Números.${ASSIN}`)}
 else if(d.gen){document.querySelectorAll('[data-gen]').forEach(x=>x.setAttribute('aria-pressed',x==b))}
 else if(b.id=='perfil-save'){const idade=parseInt($('#idade').value,10);const g=document.querySelector('[data-gen][aria-pressed=true]');
  if(!(idade>=13&&idade<=120)){toast(idade>0&&idade<13?'O app é para maiores de 13 anos':'Digite sua idade');return}if(!g){toast('Escolha uma opção');return}
  S.perfil={idade,genero:g.dataset.gen};lsSet('sds-perfil',S.perfil);editPerfil=false;renderCorpo();toast('Sua jornada está pronta')}
 else if(b.id=='perfil-edit'){editPerfil=true;renderCorpo()}
 else if(b.id=='perfil-cancel'){editPerfil=false;renderCorpo()}
 else if(d.hab){const [id,s]=d.hab.split(':');const k=hoje();const [,,st,mi,ma]=HAB[id];const o=S.hab[k]||(S.hab[k]={});o[id]=Math.min(ma,Math.max(mi,Math.round(((o[id]||0)+st*s)*10)/10));
  const ks=Object.keys(S.hab).sort();if(ks.length>400)ks.slice(0,ks.length-400).forEach(x=>delete S.hab[x]);lsSet('sds-hab',S.hab);marcarDia();renderHabitos()}
 else if(d.habver){habVer=d.habver;renderHabitos()}
 else if(b.id=='bstart'){bt?breathStop():(b.textContent='Parar',breathRun())}
 else if(d.ex){$('#ex').value=d.ex;renderForm();ir('diario')}
 else if(b.id=='save'){e.preventDefault();const ex=EX[$('#ex').value];const campos=ex[2].map((q,i)=>({q,a:$('#q'+i).value.trim()})).filter(f=>f.a);if(!campos.length){toast('Escreva pelo menos uma resposta');return}addEntry(ex[0],campos);renderForm()}
 else if(d.del){apagar=d.del;renderDiario()}
 else if(d.delno!=null){apagar=null;renderDiario()}
 else if(d.delok){S.entries=S.entries.filter(x=>x.id!=d.delok);apagar=null;lsSet('sds-diario',S.entries);renderDiario()}
 else if(d.aj){const [k,v]=d.aj.split(':');S.aj[k]=k=='zoom'?+v:v;salvarAj();renderAjustes()}
 else if(b.id=='lemb-sw'){if(S.aj.lembrete){desligarLembrete();toast('Lembrete desligado');renderAjustes()}else ligarLembrete()}
 else if(b.id=='rever-onb'){onbI=0;renderOnb()}
 else if(b.id=='apagar'){confirmarApagar=true;renderAjustes()}
 else if(b.id=='apagar-no'){confirmarApagar=false;renderAjustes()}
 else if(b.id=='apagar-ok'){desligarLembrete();try{Object.keys(localStorage).filter(k=>k.startsWith('sds-')).forEach(k=>localStorage.removeItem(k))}catch(x){}location.hash='';location.reload()}
 else if(b.id=='onb-next'){onbI++;renderOnb()}
 else if(b.id=='onb-back'){onbI--;renderOnb()}
 else if(b.id=='onb-fim')fimOnb();
 else if(b.id=='onb-lemb'){S.aj.hora=$('#onb-hora').value||'07:30';salvarAj();fimOnb();ligarLembrete()}
});
document.addEventListener('change',e=>{if(e.target.id=='lemb-hora'&&e.target.value){S.aj.hora=e.target.value;salvarAj();if(S.aj.lembrete)ligarLembrete()}});
$('#exf').addEventListener('submit',e=>e.preventDefault());
$('#ex').addEventListener('change',renderForm);
if(lsGet('sds-orient','')==new Date().toDateString()){const o=$('#orient');o.textContent='Dia começado com propósito';o.disabled=true}

/* ---------- início ---------- */
aplicarAjustes();renderQuiz();renderMente();renderCorpo();renderForm();renderDiario();renderConstancia();renderPlanoHoje();show();
pBiblia.then(()=>{if(rota()[0]=='biblia')show();renderPlanoHoje()});
if(!S.onb)renderOnb();
/* confirma o lembrete uma vez por dia de uso (cobre troca de aparelho e virada do ano) */
if(S.aj.lembrete&&lsGet('sds-lemb-dia','')!=hoje()){lsSet('sds-lemb-dia',hoje());ligarLembrete()}
window.SDSApp={versao:VERSAO,marcarDia,sequencia};
}
