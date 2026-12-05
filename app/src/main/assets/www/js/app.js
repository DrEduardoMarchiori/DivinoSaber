/* Divino Saber · lógica do app. O conteúdo fica em conteudo.js */
{
const VERSAO='1.0.0';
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
 dias:lsGet('sds-dias',[]),hab:lsGet('sds-hab',{}),pos:lsGet('sds-pos',null),planos:lsGet('sds-planos',{}),aj:lsGet('sds-ajustes',{zoom:100,tema:'auto',lembrete:false,hora:'07:30'}),abertura:lsGet('sds-abertura',false),humor:lsGet('sds-humor',null),progk:lsGet('sds-progk',{}),
 pts:lsGet('sds-pts',0),ganhos:lsGet('sds-ganhos',{}),med:lsGet('sds-med',{}),lidos:lsGet('sds-lidos',{dic:{},crer:{},rito:{},festa:{}}),jor:lsGet('sds-jor',{}),meus:lsGet('sds-meus-planos',[]),planoAtual:lsGet('sds-plano-atual',null)};
/* migração: planos prontos da versão anterior viram planos da pessoa */
if(S.planos&&Object.keys(S.planos).length&&!lsGet('sds-planos-migrados',false)){(SDS.PLANOS||[]).forEach(p=>{const st=S.planos[p.id];if(!st)return;const id='p'+p.id;
 S.meus.push({id,titulo:p.titulo,tipo:'momento',criado:st.inicio||ymd(new Date()),dias:p.dias.map(d=>[{k:'ref',ref:d[0],t:d[1],p:d[2]}]),lidos:st.lidos||[]});if(!S.planoAtual&&(st.lidos||[]).length<p.dias.length)S.planoAtual=id});
 lsSet('sds-meus-planos',S.meus);lsSet('sds-plano-atual',S.planoAtual);lsSet('sds-planos-migrados',true)}
lsSet('sds-versao',4);
const CAMS=['neofito','acolito','sabio'];
const versaoPorIdade=i=>i<=12?'infantil':i<=17?'jovem':'adulto';
const VER=()=>(S.perfil&&S.perfil.versao)||'adulto';const KID=()=>VER()=='infantil';
const CAMI=()=>Math.max(0,CAMS.indexOf((S.perfil&&S.perfil.camada)||'neofito'));
const nomeCam=i=>SDS.CAMADAS[i].nome;
const salvarPerfil=()=>lsSet('sds-perfil',S.perfil);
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
 if(window.speechSynthesis){const u=new SpeechSynthesisUtterance(text);u.lang='pt-BR';const a=S.aj||{};u.rate=(a.vel||1)*.95;u.pitch=a.tom||1;const vv=speechSynthesis.getVoices().find(v=>v.name==a.voz);if(vv)u.voice=vv;u.onend=()=>window.onTtsDone();speechSynthesis.speak(u);return}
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
/* Palavra do dia: segue a jornada da pessoa (plano de leitura, teste do Mapa) ou é sorteada
   entre as fontes da tradição que ela segue. "Outra palavra" sorteia de novo. */
const OT=new Set((SDS.TANAKH||[]).flatMap(x=>x[1]));
const REF_CONC=['GEN','EXO','JHN','GEN','ISA','MAT','2CO','MIC','ECC','ROM','ECC','PSA'];
const BIBLICAS=['catolico','protestante','espiritismo','nenhuma','outra'];
const trad=()=>(S.perfil&&S.perfil.tradicao)||'nenhuma';
const nomeTrad=id=>{const t=(SDS.TRADICOES||[]).find(x=>x.id==id);return t?t.nome:''};
function poolPalavras(){const t=trad(),out=[];
 const conc=i=>{const x=C[i];return{c:i,tit:x.s,exp:x.e,v:x.v,refTxt:x.r,l:x.l,p:x.p}};
 if(BIBLICAS.includes(t))C.forEach((x,i)=>out.push(conc(i)));
 if(t=='judaismo')C.forEach((x,i)=>{if(OT.has(REF_CONC[i]))out.push(conc(i))});
 const trads=(t=='nenhuma'||t=='outra')?(SDS.TRADICOES||[]).map(x=>x.id):[t];
 (SDS.TEMAS||[]).forEach(T=>trads.forEach(id=>{const c=T.t[id];if(!c||!c.l)return;
  out.push({c:T.conceito,tit:T.nome,exp:T.intro,ref:c.l.ref||null,v:c.l.ref?null:c.l.t,refTxt:c.l.ref?'':c.l.f,l:c.e,p:T.pergunta,trad:id})}));
 return out}
function sortearPalavra(){const pool=poolPalavras();if(!pool.length)return diaDe(new Date());const ult=lsGet('sds-ult-palavra',-1);let k=0;
 if(pool.length>1)do{k=Math.floor(Math.random()*pool.length)}while(k==ult);lsSet('sds-ult-palavra',k);return pool[k]}
function palavraDaJornada(){const t=trad();
 const at=S.meus&&S.meus.find(p=>p.id==S.planoAtual);
 if(at&&at.lidos.length<at.dias.length){let n=0;while(at.lidos.includes(n))n++;const it=at.dias[n][0],base={c:Math.floor(Math.random()*12),exp:`Dia ${n+1} do plano "${at.titulo}".`,jornada:'plano-'+at.id,l:'Leia com calma, sem pressa. Depois marque o dia como lido no plano.'};
  if(it.k=='ref')return{...base,tit:it.t,ref:it.ref,p:it.p};
  if(it.k=='cap'){const [b,c]=it.ref.split(' ');return{...base,tit:refLabel(it.ref),ref:`${b} ${c}:1-3`,p:'O que mais chamou a sua atenção na leitura de hoje?'}}
  const T=(SDS.TEMAS||[]).find(x=>x.id==it.tema),cc=T&&T.t[it.trad];if(cc)return{...base,c:T.conceito,tit:`${T.nome} · ${nomeTrad(it.trad)}`,ref:cc.l.ref||null,v:cc.l.ref?null:cc.l.t,refTxt:cc.l.ref?'':cc.l.f,l:cc.e,p:T.pergunta,trad:it.trad}}
 if(BIBLICAS.includes(t)){
  if(S.mapa&&SDS.AREAS[S.mapa.a]&&Date.now()-S.mapa.t<7*864e5){const A=SDS.AREAS[S.mapa.a];return{c:A.c,tit:A.t,exp:A.d,v:A.v,refTxt:A.r,l:A.s[Math.floor(Math.random()*A.s.length)],p:'Qual passo pequeno você vai dar hoje?',jornada:'mapa'}}}
 return null}
let D=null;let kidIdx=Math.floor(Math.random()*12);
function novaPalavra(sorteio){D=(!sorteio&&palavraDaJornada())||sortearPalavra();kidIdx=Math.floor(Math.random()*12)}

/* ---------- constância ---------- */
const MARCOS=[7,21,40,100,365];
function sequencia(){const set=new Set(S.dias);let n=0,d=new Date();if(!set.has(ymd(d)))d=addDias(d,-1);while(set.has(ymd(d))){n++;d=addDias(d,-1)}return n}
function marcarDia(){const k=hoje();if(S.dias.includes(k))return;S.dias.push(k);if(S.dias.length>800)S.dias=S.dias.slice(-800);lsSet('sds-dias',S.dias);
 const n=sequencia();if(MARCOS.includes(n))toast(n==40?'40 dias seguidos! Como os 40 dias no deserto: você atravessou.':`${n} dias seguidos! Que bela constância.`);renderConstancia()}
function renderConstancia(){const n=sequencia(),set=new Set(S.dias);const prox=MARCOS.find(m=>m>n)||n+1;
 if(KID())renderPontos();else $('#streak-chip').textContent=n?`${n} ${n>1?'dias':'dia'}`:'';if(!$('#constancia'))return;
 let dots='';for(let i=6;i>=0;i--){const d=addDias(new Date(),-i);dots+=`<i class="${set.has(ymd(d))?'on':''}">${'DSTQQSS'[d.getDay()]}</i>`}
 $('#constancia').innerHTML=`<p class="lbl"><b>Constância</b> Um passo por dia</p><div class="row"><div><span class="big">${n}</span> <span>${n==1?'dia seguido':'dias seguidos'}</span></div></div><div class="dots" aria-label="Últimos 7 dias">${dots}</div><p class="note">${n?`Faltam ${prox-n} para o marco de ${prox} dias.`:(KID()?'Ouça a palavra, faça a atividade ou escreva no caderno: tudo conta!':'Leia a palavra, ore, escreva ou cuide do corpo: qualquer passo conta para o dia.')}</p>`}

/* ---------- pontos, níveis e medalhas (versão infantil) ---------- */
const I=SDS.INFANTIL;
function nivel(p=S.pts){let k=0;I.niveis.forEach((n,i)=>{if(p>=n[0])k=i});const prox=I.niveis[k+1];return{i:k,nome:I.niveis[k][1],prox:prox?prox[0]:null,base:I.niveis[k][0]}}
const contar=pre=>Object.keys(S.ganhos).filter(k=>k.startsWith(pre)).length;
function ganhar(pts,chave){if(!KID())return;if(chave){if(S.ganhos[chave])return;S.ganhos[chave]=hoje();lsSet('sds-ganhos',S.ganhos)}
 const antes=nivel().i;S.pts+=pts;lsSet('sds-pts',S.pts);toast(`+${pts} ${pts==1?'ponto':'pontos'}`);renderPontos();
 const fila=[];if(nivel().i>antes)fila.push({nivel:nivel().nome});checarMedalhas(fila);if(fila.length)celebrar(fila)}
function jorFeitos(id){return(S.jor[id]&&S.jor[id].feitos)||[]}
function checarMedalhas(fila=[]){const seq=sequencia(),todos=(o,l)=>l.every(x=>o[x[0]]);
 const cond={primeiro:S.pts>0,dias7:seq>=7,dias21:seq>=21,dias40:seq>=40,ouvir7:contar('ouvir:')>=7,coracao7:contar('humor:')>=7,caderno5:S.entries.length>=5,
  palavras10:Object.keys(S.lidos.dic).length>=10,palavras:todos(S.lidos.dic,I.dicionario),cremos:todos(S.lidos.crer,I.cremos),ritos:todos(S.lidos.rito,I.ritos),festas:todos(S.lidos.festa,I.festas),
  codex:I.conceitos.every((x,i)=>S.progk[i])};
 I.jornadas.forEach(j=>cond[j.id]=jorFeitos(j.id).length>=j.dias);
 I.medalhas.forEach(([id,nome,desc])=>{if(cond[id]&&!S.med[id]){S.med[id]=hoje();fila.push({id,nome,desc})}});lsSet('sds-med',S.med);return fila}
function medSVG(on,i=0){const cores=['#2a3bb0','#d4372a','#1f7a5a','#b8860b'];const c=cores[i%4];
 return`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M34 6h12l8 30H42zM66 6H54l-8 30h12z" fill="${on?c:'#999'}" opacity=".85"/><circle cx="50" cy="62" r="30" fill="${on?c:'#bbb'}"/><circle cx="50" cy="62" r="23" fill="none" stroke="#fff" stroke-width="2.5" opacity=".7"/><path d="M50 46l4.7 9.6 10.6 1.5-7.7 7.5 1.8 10.5L50 70l-9.4 5.1 1.8-10.5-7.7-7.5 10.6-1.5z" fill="#fff"/></svg>`}
function celebrar(fila){const el=$('#celebra');if(el.classList.contains('on')&&fila!==celebrar.fila){celebrar.fila=(celebrar.fila||[]).concat(fila);return}const x=fila.shift();if(!x)return;const ix=x.id?I.medalhas.findIndex(m=>m[0]==x.id):0;
 el.innerHTML=`<div class="in">${x.id?medSVG(true,ix):SV(SIG[4])}<p class="lbl" style="justify-content:center;margin-top:10px"><b>${x.id?'Nova medalha!':'Você subiu de nível!'}</b></p><h2>${esc(x.id?x.nome:x.nivel)}</h2><p>${esc(x.id?x.desc:'Sua árvore está crescendo. Continue cuidando dela um pouquinho todo dia!')}</p><button class="btn" id="celebra-ok">Oba!</button></div>`;
 el.classList.add('on');celebrar.fila=fila}
function renderPontos(){if(!KID())return;$('#streak-chip').textContent=`${S.pts} ${S.pts==1?'ponto':'pts'}`;const el=$('#arvore');if(!el)return;const n=nivel(),tot=I.medalhas.length,tem=Object.keys(S.med).length;
 const pct=n.prox?Math.round((S.pts-n.base)/(n.prox-n.base)*100):100;
 el.innerHTML=`<p class="lbl"><b>Minha árvore</b> ${S.pts} ${S.pts==1?"ponto":"pontos"}</p><div class="row"><div class="ico" aria-hidden="true">${ICON(4)}</div><div><h3>${n.nome}</h3><p class="ref">${n.prox?`Faltam ${n.prox-S.pts} pontos para o próximo nível`:'Nível máximo!'}</p></div></div><div class="bar"><i style="width:${pct}%"></i></div><p class="note">Medalhas: ${tem} de ${tot}</p><div class="btns"><button class="btn ghost" data-go="medalhas">Ver medalhas</button></div>`}
function renderMedalhas(){const n=nivel();
 $('#medalhas').innerHTML=`<div class="sec"><button class="link" data-go="hoje">‹ Voltar</button><h1>Minhas medalhas</h1><p>${S.pts} pontos · nível ${n.nome}</p></div>
 <div class="card"><p class="lbl"><b>Níveis</b> Da semente à árvore com frutos</p>${I.niveis.map((v,i)=>`<div class="setrow"><span>${i<=n.i?'<strong>':''}${v[1]}${i<=n.i?'</strong>':''}</span><span class="ref">${v[0]} pts</span></div>`).join('')}</div>
 <div class="meds">${I.medalhas.map((m,i)=>`<div class="med ${S.med[m[0]]?'':'off'}">${medSVG(!!S.med[m[0]],i)}<h4>${esc(m[1])}</h4><p>${esc(m[2])}</p></div>`).join('')}</div>
 <div class="card"><p class="lbl"><b>Como ganhar pontos</b></p><ul class="steps"><li>Dia de jornada feito: 10 pontos (e 50 ao terminar a jornada)</li><li>Curiosidade aprendida: 5 · Escrever no caderno: 5 por dia</li><li>Palavra, crença, rito ou festa aprendidos: 2 ou 3</li><li>Ouvir a palavra, ler uma história da Bíblia, respirar, contar como está: todo dia</li></ul></div>`}

/* ---------- navegação ---------- */
const TABS=[['hoje','Hoje',1],['biblia','Leitura',12],['mente','Mente',11],['corpo','Corpo',4],['diario','Diário',8]];
function renderTabs(){const nomes=KID()?{mente:'Saber',diario:'Caderno'}:{};$('#tabs').innerHTML=TABS.map(([k,l,i])=>`<button data-tab="${k}">${SV(SIG[i])}${nomes[k]||l}</button>`).join('')}
function rota(){const h=(location.hash||'#hoje').slice(1);if(/^(ler|livro|plano)-/.test(h)||h=='biblia'||h=='planos'||h=='novo-plano')return['biblia',h];if(h=='tradicoes'||h.startsWith('tema-'))return['mente',h];return[['hoje','mente','corpo','diario','ajustes','medalhas'].includes(h)?h:'hoje',h]}
function show(){const [v,h]=rota();stopSpeak();limparSel();
 document.querySelectorAll('.view').forEach(e=>e.classList.toggle('on',e.id=='v-'+v));
 document.querySelectorAll('[data-tab]').forEach(b=>{if(b.dataset.tab==v)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 if(v=='biblia')renderBiblia(h);if(v=='ajustes')renderAjustes();if(v=='mente')renderMenteRota(h);if(v=='medalhas')renderMedalhas();if(v=='hoje')renderHoje();
 window.scrollTo(0,0)}
window.addEventListener('hashchange',show);
const ir=h=>{if(location.hash=='#'+h)show();else location.hash=h};

/* ---------- Hoje ---------- */
let versoHoje='',refHoje='',falaHoje='',textoHoje='';
const saud=()=>{const h=new Date().getHours();return h<12?'Bom dia':h<18?'Boa tarde':'Boa noite'};
function renderHoje(){const el=$('#hoje-c'),nome=S.perfil&&S.perfil.nome?`, ${esc(S.perfil.nome)}`:'',data=new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
 const cam=CAMI(),k=doyOf(new Date());
 if(KID()){const x=SDS.INFANTIL.conceitos[kidIdx];versoHoje=x.v;refHoje=x.r;falaHoje=`${x.t}. ${x.h} ${x.r}: ${x.v}. ${x.p}`;textoHoje=`“${x.v}”\n(${x.r})\n\n${x.p}${ASSIN}`;
  const hist=SDS.INFANTIL.historias[k%SDS.INFANTIL.historias.length];const [hb,hc]=hist[1].split(' ');
  el.innerHTML=`<p class="date" style="margin:0 4px 10px">${saud()}${nome}! Hoje é ${data}.</p>
  <div class="hero"><div><small>História do dia</small><h1>${esc(x.t)}</h1><p>${esc(x.h)}</p></div><div class="sg">${ICON(kidIdx)}</div></div>
  <div class="card" id="arvore"></div>
  <div class="card"><p class="lbl"><b>Palavra do dia</b> ${esc(x.r)}</p><p class="verse">“${esc(x.v)}”</p><div class="btns"><button class="btn" id="speak-verse">Ouvir</button><button class="btn ghost" id="share-verse">Compartilhar</button><button class="link" id="outra-palavra">Outra história</button></div></div>
  <div class="card"><p class="lbl"><b>Para conversar</b> com a família</p><h3>${esc(x.p)}</h3><p class="q">Atividade</p><p style="margin:4px 0 0">${esc(x.at)}</p></div>
  ${cam>=1?`<div class="card"><p class="lbl"><b>Você sabia?</b></p><p style="margin:0">${esc(x.sab)}</p>${cam>=2?`<p class="q">Desafio</p><p style="margin:4px 0 0">${esc(x.des)}</p>`:''}</div>`:''}
  <div class="card" id="humor"></div>
  <div class="card" id="constancia"></div>
  <div class="card"><p class="lbl"><b>Bíblia</b> História para ler com um adulto</p><h3>${esc(hist[0])}</h3><div class="btns"><button class="btn ghost" data-go="ler-${hb}-${hc}">Ler a história</button></div></div>
  <div class="card"><p class="lbl"><b>Meu jeito de viver</b></p><p class="verse" style="font-size:19px">Hoje eu vou falar a verdade, ajudar alguém e lembrar de Deus.</p><button class="btn ghost" id="orient">Combinado!</button></div>`;
  renderHumor();renderPontos()}
 else{versoHoje=D.v||'';refHoje=D.refTxt||'';
  el.innerHTML=`<p class="date" style="margin:0 4px 10px">${saud()}${nome}. ${data}.</p>
  <div class="hero"><div><small>${D.trad?esc(nomeTrad(D.trad))+' · ':''}${C[D.c].n} · ${D.c+1} de 12</small><h1>${esc(D.tit)}</h1><p>${esc(D.exp)}</p></div><div class="sg">${ICON(D.c)}</div></div>
  <div class="card"><p class="lbl"><b>${D.jornada=='mapa'?'Para o seu momento':D.jornada?'Do seu plano de leitura':'Palavra do dia'}</b> <span id="h-ref"></span></p><div id="h-verse"></div>
   <div class="btns"><button class="btn" id="share-verse">Compartilhar</button><button class="btn ghost speak" id="speak-verse">Ouvir</button><button class="link" id="outra-palavra">Outra palavra</button></div></div>
  ${fundoHTML(D.c,cam,true)}
  <div class="card" id="quiz"></div>
  <div class="card" id="constancia"></div>
  <div class="card"><p class="lbl"><b>Orientação</b> Antes de pegar o celular</p><p class="verse" style="font-size:19px">Hoje vou tentar falar a verdade, cuidar de alguém e respeitar o que é sagrado.</p><button class="btn ghost" id="orient">Começar o dia assim</button></div>
  <div class="card"><p class="lbl"><b>Mente</b> Pensador do dia</p><div id="h-thinker"></div></div>
  <div class="card" id="h-plano"></div>`;
  renderVerso();if(D.ref){refText(D.ref).then(t=>{versoHoje=t;refHoje=refLabel(D.ref);renderVerso()}).catch(()=>{})}
  const pd=PENS[k%PENS.length];
  $('#h-thinker').innerHTML=`<div class="row"><div class="ico" aria-hidden="true">${ICON(pd.c%12)}</div><div><h3>${esc(pd.w)}</h3><p class="ref">${esc(pd.d)}</p></div></div><p style="margin:10px 0 0">${esc(pd.i)}</p><p style="margin:12px 0 0"><button class="btn ghost" data-go="mente">Ver todos os pensadores</button></p>`;
  renderQuiz();renderPlanoHoje()}
 if(lsGet('sds-orient','')==new Date().toDateString()){const o=$('#orient');o.textContent=KID()?'Combinado feito!':'Dia começado com propósito';o.disabled=true}
 renderConstancia()}
function renderVerso(){const fonte=D.trad?`${refHoje} · ${nomeTrad(D.trad)}`:refHoje;falaHoje=`${fonte}. ${versoHoje}. ${D.l} ${D.p}`;textoHoje=`“${versoHoje}”\n(${fonte})\n\n${D.l}\n\n${D.p}${ASSIN}`;
 $('#h-ref').textContent=fonte;$('#h-verse').innerHTML=`<p class="verse">“${esc(versoHoje||'...')}”</p><div class="lens"><strong>${D.trad?'O que ensina.':'Na prática.'}</strong> ${esc(D.l)}</div><p class="q">${esc(D.p)}</p>${D.jornada&&D.jornada!='mapa'?`<div class="btns"><button class="btn ghost" data-go="${D.jornada}">Abrir o plano</button></div>`:''}`}
/* Ir mais fundo, conforme a camada */
function fundoHTML(c,cam,teaser){const F=SDS.APROFUNDAR[c];if(!F)return'';
 if(cam<1)return teaser?`<div class="card"><p class="lbl"><b>Ir mais fundo</b></p><p style="margin:0">Na camada Acólito, cada dia ganha o pensamento do Open Codex sobre o tema. Você pode mudar de camada em Ajustes ou ao completar o ciclo dos pensadores.</p></div>`:'';
 return`<div class="card"><p class="lbl"><b>Ir mais fundo</b> Camada ${nomeCam(cam)}</p><p style="margin:0">${esc(F.a)}</p>${cam>=2?`<p class="q">Conexões</p><p style="margin:4px 0 0">${esc(F.s)}</p><p class="note"><strong>Para estudar:</strong> ${esc(F.f)}</p>`:''}</div>`}
function renderHumor(){const H=SDS.INFANTIL.humores,el=$('#humor');if(!el)return;const sel=S.humor&&S.humor.d==hoje()?S.humor.i:null;
 el.innerHTML=`<p class="lbl"><b>Coração</b> Como você está hoje?</p><div class="chips">${H.map((h,i)=>`<button class="chip" data-humor="${i}" aria-pressed="${sel===i}">${h[0]}</button>`).join('')}</div>${sel!=null?`<div class="lens"><p style="margin:0">${esc(H[sel][1])}</p><p class="verse" style="font-size:18px;margin:8px 0 0">“${esc(H[sel][2])}”</p><p class="ref" style="margin:4px 0 0">${esc(H[sel][3])}</p></div>${sel==1||sel==3?'<p class="note">Se alguém te machucar ou te deixar com medo, conte para um adulto de confiança. Também dá para ligar para o <a href="tel:100" style="color:var(--ver)">Disque 100</a>, de graça.</p>':''}`:''}`}
function renderPlanoHoje(){const el=$('#h-plano');if(!el)return;const at=planoAtual();
 if(at&&!planoCompleto(at)){const d=proxDia(at);el.innerHTML=`<p class="lbl"><b>Seu plano de leitura</b> dia ${d+1} de ${at.dias.length}</p><h3>${esc(at.titulo)}</h3><p class="ref">${esc(resumoDia(at.dias[d]))}</p><div class="btns"><button class="btn" data-go="plano-${at.id}">Continuar</button><button class="link" data-go="planos">Trocar de plano</button></div>`;return}
 el.innerHTML=`<p class="lbl"><b>Leitura</b> Planos de leitura</p><h3>Monte o seu plano</h3><p style="margin:8px 0 0">Um livro sagrado da sua tradição, um tema comparando tradições ou um momento da vida. Você escolhe.</p><div class="btns"><button class="btn ghost" data-go="${S.meus.length?'planos':'novo-plano'}">${S.meus.length?'Ver meus planos':'Montar meu plano'}</button></div>`}
/* ---------- Teste do Mapa ---------- */
const AREAS=SDS.AREAS,QS=SDS.PERGUNTAS;let Q=null;
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function quizStart(){Q={i:0,sc:{},hist:[],ops:QS.map(q=>shuffle(q[1]))};renderQuiz()}
function quizResult(){const pri=['borda','sombra','portal','fratura','trama','circulo'];
 const rank=pri.slice().sort((a,b)=>(Q.sc[b]||0)-(Q.sc[a]||0)||pri.indexOf(a)-pri.indexOf(b));
 S.mapa={a:rank[0],b:(Q.sc[rank[1]]||0)>=2?rank[1]:null,t:Date.now()};lsSet('sds-mapa',S.mapa);Q=null;marcarDia();renderQuiz()}
function renderQuiz(){const el=$('#quiz');if(!el)return;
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
let leituraTrad=null;
/* Leitura de tradições que não usam a Bíblia cristã como livro central */
function leituraOutra(lt){const L=SDS.LIVROS_TRAD[lt]||{},nome=nomeTrad(lt);
 if(lt=='judaismo'){const grid=l=>`<div class="books">${l.map(c=>LIVRO[c]?`<button data-go="livro-${c}">${LIVRO[c].nome}</button>`:'').join('')}</div>`;
  const P=S.pos&&LIVRO[S.pos.b]&&OT.has(S.pos.b)?LIVRO[S.pos.b]:null;
  return`${P?`<div class="card"><p class="lbl"><b>Continuar lendo</b></p><h3>${P.nome} ${S.pos.c}</h3><div class="btns"><button class="btn" data-go="ler-${P.code}-${S.pos.c}">Abrir</button></div></div>`:''}<div class="sec"><h2>${esc(L.nome)}</h2><p>${esc(L.nota)}</p></div>${SDS.TANAKH.map(([g,l])=>`<div class="sec"><h2>${g}</h2></div>${grid(l)}`).join('')}${credito}`}
 const trechos=(SDS.TEMAS||[]).map(T=>{const c=T.t[lt];return c&&c.l&&!c.l.ref?`<div class="trow"><h4>${esc(T.nome)}</h4><p style="margin:0">${esc(c.l.t)}</p><p class="ref" style="margin:2px 0 0">${esc(c.l.f)}</p></div>`:''}).join('');
 return`<div class="sec"><h2>Livros sagrados: ${esc(nome)}</h2></div>${(L.livros||[]).map(b=>`<div class="card"><div class="row"><div class="ico" aria-hidden="true">${ICON(12)}</div><div><h3>${esc(b[0])}</h3></div></div><p style="margin:8px 0 0">${esc(b[1])}</p></div>`).join('')}
  ${trechos?`<div class="card"><p class="lbl"><b>Trechos essenciais</b> resumidos com as nossas palavras</p>${trechos}</div>`:''}
  <div class="card"><p style="margin:0">O texto completo destes livros ainda não está no app. Para incluí-lo, a SDS precisa de traduções em português com autorização de uso. Enquanto isso, explore os temas em Mente, Tradições.</p><div class="btns"><button class="btn ghost" data-go="tradicoes">Ver as tradições lado a lado</button></div></div>`}
async function renderBiblia(h){const el=$('#biblia');await pBiblia;
 if(!LIVROS.length){el.innerHTML='<div class="err">Não foi possível abrir a Bíblia. Feche e abra o app de novo.</div>';return}
 if(h.startsWith('ler-')){const [,b,c]=h.split('-');return renderCapitulo(b,+c)}
 if(h.startsWith('livro-')){const L=LIVRO[h.slice(6)];if(!L)return ir('biblia');
  el.innerHTML=`<div class="sec"><button class="link" data-go="biblia">‹ Livros</button><h1>${L.nome}</h1><p>${L.caps} ${L.caps>1?'capítulos':'capítulo'}</p></div><div class="chaps">${Array.from({length:L.caps},(_,i)=>`<button data-go="ler-${L.code}-${i+1}">${i+1}</button>`).join('')}</div>`;return}
 if(h.startsWith('plano-'))return renderPlano(h.slice(6));
 if(h=='novo-plano'){if(!PL)novoPL();return renderNovoPlano()}
 const aba=h=='planos'&&!KID()?'planos':'ler';
 if(!leituraTrad){const t=trad();leituraTrad=SDS.LIVROS_TRAD[t]?t:'protestante'}
 const lt=leituraTrad,biblica=lt=='catolico'||lt=='protestante';
 let html=`<div class="sec"><h1>Leitura</h1><p>${aba=='planos'?'Planos de leitura montados por você, com os livros e as tradições que escolher.':'O que você gostaria de ler hoje?'}</p></div>${KID()?'':`<div class="seg"><button aria-pressed="${aba=='ler'}" data-go="biblia">Ler</button><button aria-pressed="${aba=='planos'}" data-go="planos">Planos</button></div>`}`;
 if(aba=='planos'){el.innerHTML=html+planosHub();return}
 if(!KID())html+=`<div class="chips sm" style="margin:10px 4px 0">${SDS.TRADICOES.map(t=>`<button class="chip" data-ltrad="${t.id}" aria-pressed="${lt==t.id}">${esc(t.nome)}</button>`).join('')}</div>`;
 if(!biblica&&!KID()){el.innerHTML=html+leituraOutra(lt);return}
 if(SDS.LIVROS_TRAD[lt]&&!KID())html+=`<p class="note" style="margin:10px 4px 0">${esc(SDS.LIVROS_TRAD[lt].nota)}</p>`;
 const P=S.pos&&LIVRO[S.pos.b];
 if(P)html+=`<div class="card"><p class="lbl"><b>Continuar lendo</b></p><h3>${P.nome} ${S.pos.c}</h3><div class="btns"><button class="btn" data-go="ler-${P.code}-${S.pos.c}">Abrir</button></div></div>`;
 const grid=l=>`<div class="books">${l.map(b=>`<button data-go="livro-${b[0]}">${b[1]}</button>`).join('')}</div>`;
 if(VER()!='adulto')html+=`<div class="sec"><h2>Histórias da Bíblia</h2><p>${KID()?'Para ler com um adulto.':'Grandes histórias para começar.'}</p></div><div class="books">${SDS.INFANTIL.historias.map(h=>{const [b,c]=h[1].split(' ');return`<button data-go="ler-${b}-${c}">${esc(h[0])}</button>`}).join('')}</div>`;
 html+=`<div class="sec"><h2>Antigo Testamento</h2></div>${grid(LIVROS.slice(0,39))}<div class="sec"><h2>Novo Testamento</h2></div>${grid(LIVROS.slice(39))}`;
 if(!KID())html+='<div class="sec"><h2>Versículos do Codex</h2><p>As doze passagens ligadas aos conceitos do Open Codex.</p></div>'+
  C.map((x,i)=>`<details><summary><div class="ico" aria-hidden="true">${ICON(i)}</div><div class="t"><h3>${esc(x.s)}</h3><span>${esc(x.r)}</span></div></summary><div class="in"><p class="verse">“${esc(x.v)}”</p><div class="lens"><strong>Na prática.</strong> ${esc(x.l)}</div><p class="q">${esc(x.p)}</p><button class="btn ghost" data-sharec="${i}">Compartilhar</button></div></details>`).join('');
 el.innerHTML=html+credito}
async function renderCapitulo(b,c){const el=$('#biblia'),L=LIVRO[b];if(!L||!(c>=1&&c<=L.caps))return ir('biblia');
 el.innerHTML='<p class="note">Abrindo...</p>';let ch;try{ch=(await livro(b))[c-1]}catch(e){el.innerHTML='<div class="err">Não foi possível abrir este capítulo.</div>';return}
 cap={b,c,vs:ch};S.pos={b,c};lsSet('sds-pos',S.pos);marcarDia();ganhar(3,'biblia:'+hoje());
 const prev=c>1?`ler-${b}-${c-1}`:(L.i>0?`ler-${LIVROS[L.i-1][0]}-${LIVROS[L.i-1][3]}`:null);
 const next=c<L.caps?`ler-${b}-${c+1}`:(L.i<65?`ler-${LIVROS[L.i+1][0]}-1`:null);
 el.innerHTML=`<div class="sec"><button class="link" data-go="livro-${b}">‹ ${L.nome}</button><h1>${L.nome} ${c}</h1></div>
  <div class="btns" style="margin:0 4px"><button class="btn ghost speak" id="speak-cap">Ouvir capítulo</button></div>
  <div class="card reader"><p>${ch.map((t,i)=>`<span class="vs" data-v="${i+1}"><sup>${i+1}</sup>${esc(t)} </span>`).join('')}</p></div>
  <p class="note" style="margin:8px 4px">Toque num versículo para compartilhar ou ouvir.</p>
  <div class="chnav">${prev?`<button class="btn ghost" data-go="${prev}">‹ Anterior</button>`:'<span></span>'}${next?`<button class="btn ghost" data-go="${next}">Próximo ›</button>`:''}</div>${credito}`}
function selRef(){const v=[...sel].sort((a,b)=>a-b);const L=LIVRO[cap.b];let r=`${L.nome} ${cap.c}:${v[0]}`;if(v.length>1)r+=(v[v.length-1]-v[0]==v.length-1)?`-${v[v.length-1]}`:v.slice(1).map(x=>','+x).join('');return{v,r}}
/* ============ Planos de leitura montados pela pessoa ============
   Tipos: um livro sagrado (Bíblia ou Tanakh), um tema comparando tradições, ou um momento da vida.
   Itens de cada dia: {k:'cap',ref:'JHN 3'} | {k:'ref',ref:'PSA 23:1-6',t,p} | {k:'tema',tema,trad} */
const MOMENTOS=[{id:'ansiedade',nome:'Quando a ansiedade aperta',temas:['oracao','sofrimento']},{id:'recomeco',nome:'Recomeçar',temas:['perdao','compaixao']},{id:'luto',nome:'Luto e saudade',temas:['morte','sofrimento']}];
const RITMOS=[[1,'5 minutos','1 leitura por dia'],[2,'10 minutos','2 leituras por dia'],[4,'20 minutos','4 leituras por dia']];
const PRESETS_LIVRO=[['um','Escolher um livro',null],['evangelhos','Os quatro Evangelhos',['MAT','MRK','LUK','JHN']],['salmos','Salmos e Provérbios',['PSA','PRO']],['tora','A Torá (os cinco livros de Moisés)',['GEN','EXO','LEV','NUM','DEU']],['biblia','A Bíblia inteira',null],['tanakh','O Tanakh inteiro',null]];
const planoAtual=()=>S.meus.find(p=>p.id==S.planoAtual);
const planoCompleto=p=>p.lidos.length>=p.dias.length;
const proxDia=p=>{for(let i=0;i<p.dias.length;i++)if(!p.lidos.includes(i))return i;return p.dias.length-1};
function salvarPlanos(){lsSet('sds-meus-planos',S.meus);lsSet('sds-plano-atual',S.planoAtual)}
function rotuloItem(it){if(it.k=='cap')return refLabel(it.ref);if(it.k=='ref')return`${it.t} · ${refLabel(it.ref)}`;const T=TM.find(t=>t.id==it.tema);return`${T?T.nome:''} · ${nomeTrad(it.trad)}`}
function resumoDia(d){if(d.every(it=>it.k=='tema'&&it.tema==d[0].tema)){const T=TM.find(t=>t.id==d[0].tema);return`${T?T.nome:''}: ${d.map(it=>nomeTrad(it.trad)).join(', ')}`}
 if(d.every(it=>it.k=='cap')&&d.length>1)return`${refLabel(d[0].ref)} a ${refLabel(d[d.length-1].ref)}`;return d.map(rotuloItem).join(' · ')}
function planosHub(){const at=planoAtual(),outros=S.meus.filter(p=>p.id!==S.planoAtual);let h='';
 if(at){const n=at.lidos.length,d=proxDia(at);h+=`<div class="card"><p class="lbl"><b>Plano atual</b> ${planoCompleto(at)?'concluído':`dia ${d+1} de ${at.dias.length}`}</p><h3>${esc(at.titulo)}</h3><div class="bar"><i style="width:${n/at.dias.length*100}%"></i></div><p class="note">${esc(resumoDia(at.dias[d]))}</p><div class="btns"><button class="btn" data-go="plano-${at.id}">${planoCompleto(at)?'Ver o plano':'Seguir com este plano'}</button><button class="btn ghost" data-go="novo-plano">Criar um novo</button></div></div>`}
 else h+=`<div class="card"><p class="lbl"><b>Novo plano</b> leva 1 minuto</p><h2>Monte o seu plano de leitura</h2><p style="margin:8px 0 0">Responda algumas perguntas: o que ler, de quais tradições e quanto tempo por dia. Você pode ler um livro sagrado inteiro, comparar tradições por tema ou escolher um plano para o momento que está vivendo.</p><div class="btns"><button class="btn" data-go="novo-plano">Montar meu plano</button></div></div>`;
 if(outros.length)h+=`<div class="sec"><h2>Planos anteriores</h2><p>Retome de onde parou quando quiser.</p></div>`+outros.map(p=>{const n=p.lidos.length;return`<div class="card"><p class="lbl"><b>${planoCompleto(p)?'Concluído':'Pausado'}</b> ${n} de ${p.dias.length} dias</p><h3>${esc(p.titulo)}</h3><div class="bar"><i style="width:${n/p.dias.length*100}%"></i></div><div class="btns">${planoCompleto(p)?`<button class="btn ghost" data-go="plano-${p.id}">Ver</button>`:`<button class="btn" data-pretomar="${p.id}">Retomar do dia ${proxDia(p)+1}</button>`}</div></div>`}).join('');
 return h}
let PL=null;
function minhaFe(){const t=trad();return SDS.LIVROS_TRAD[t]?t:null}
function novoPL(){const f=minhaFe();PL={passo:'tipo',tipo:null,trad:f||'protestante',preset:null,livro:null,temas:new Set(),trads:f?new Set([f]):new Set(TR.map(t=>t.id)),momento:null,ritmo:null,titulo:''}}
function opcoes(lista,attr){return lista.map(([v,t,sub])=>`<button class="opt" data-${attr}="${v}"><strong>${esc(t)}</strong>${sub?`<br><span class="ref">${esc(sub)}</span>`:''}</button>`).join('')}
function chipsTrads(){return`<div class="chips sm">${TR.map(t=>`<button class="chip" data-pltrad="${t.id}" aria-pressed="${PL.trads.has(t.id)}">${esc(t.nome)}</button>`).join('')}</div><div class="btns"><button class="link" data-pltodas="1">Marcar todas</button>${minhaFe()?'<button class="link" data-pltodas="0">Só a minha</button>':''}</div>`}
function renderNovoPlano(){if(!PL)novoPL();const el=$('#biblia');let h=`<div class="sec"><button class="link" ${PL.passo=='tipo'?'data-go="planos"':'id="pl-voltar"'}>‹ ${PL.passo=='tipo'?'Planos':'Voltar'}</button><h1>Novo plano</h1></div><div class="card">`;
 if(PL.passo=='tipo')h+=`<p class="lbl"><b>Pergunta 1</b></p><p class="qtext">Que tipo de plano você quer?</p>${opcoes([['livro','Ler um livro sagrado','Do começo ao fim, no seu ritmo'],['tema','Por tema, comparando tradições','Ex.: compaixão no catolicismo, no islã e no budismo'],['momento','Para um momento da vida','Ansiedade, recomeço, luto e saudade']],'pltipo')}`;
 else if(PL.passo=='fonte')h+=`<p class="lbl"><b>Pergunta 2</b></p><p class="qtext">De qual tradição?</p><div class="chips">${TR.map(t=>`<button class="chip" data-plfonte="${t.id}" aria-pressed="${PL.trad==t.id}">${esc(t.nome)}</button>`).join('')}</div>`;
 else if(PL.passo=='livro'){const judaico=PL.trad=='judaismo';const ps=PRESETS_LIVRO.filter(p=>judaico?['um','tora','salmos','tanakh'].includes(p[0]):p[0]!='tanakh');
  h+=`<p class="lbl"><b>Pergunta 3</b></p><p class="qtext">O que você quer ler?</p>${opcoes(ps.map(p=>[p[0],p[1],p[0]=='um'?'Você escolhe o livro a seguir':null]),'plpreset')}`;
  if(PL.preset=='um'){const lista=judaico?SDS.TANAKH.flatMap(x=>x[1]).map(c=>LIVRO[c]).filter(Boolean):LIVROS.map(b=>LIVRO[b[0]]);h+=`<p class="q">Escolha o livro</p><div class="books">${lista.map(L=>`<button data-pllivro="${L.code}">${L.nome}</button>`).join('')}</div>`}}
 else if(PL.passo=='semtexto')h+=`<p class="qtext">O texto completo dos livros do ${esc(nomeTrad(PL.trad))} ainda não está no app.</p><p>Você pode montar um plano por tema com os trechos essenciais dessa tradição, comparando ou não com outras.</p><div class="btns"><button class="btn" id="pl-irtema">Montar plano por tema</button></div>`;
 else if(PL.passo=='temas')h+=`<p class="lbl"><b>Pergunta 2</b></p><p class="qtext">Quais temas você quer ler?</p><div class="chips">${TM.map(T=>`<button class="chip" data-pltema="${T.id}" aria-pressed="${PL.temas.has(T.id)}">${esc(T.nome)}</button>`).join('')}</div><div class="btns"><button class="btn" id="pl-temas-ok">Continuar</button></div>`;
 else if(PL.passo=='momento')h+=`<p class="lbl"><b>Pergunta 2</b></p><p class="qtext">Que momento você está vivendo?</p>${opcoes(MOMENTOS.map(m=>[m.id,m.nome,null]),'plmomento')}`;
 else if(PL.passo=='trads')h+=`<p class="lbl"><b>Pergunta 3</b></p><p class="qtext">Com quais tradições?</p><p style="margin:0 0 8px">Escolha uma ou várias. Cada leitura mostra o texto, o ensino, os ritos e uma pergunta.</p>${chipsTrads()}<div class="btns"><button class="btn" id="pl-trads-ok">Continuar</button></div>`;
 else if(PL.passo=='ritmo')h+=`<p class="lbl"><b>Quase lá</b></p><p class="qtext">Quanto tempo por dia você quer dedicar?</p>${opcoes(RITMOS.map(r=>[r[0],r[1],r[2]]),'plritmo')}`;
 else if(PL.passo=='resumo'){const dias=montarDias();PL.dias=dias;const at=planoAtual();h+=`<p class="lbl"><b>Seu plano</b> ${dias.length} ${dias.length==1?'dia':'dias'}</p><label class="f" for="pl-titulo" style="margin-top:0">Nome do plano</label><input type="text" id="pl-titulo" maxlength="60" value="${esc(PL.titulo)}" class="busca" style="margin-top:0"><p class="q">Primeiros dias</p><ul class="steps">${dias.slice(0,3).map((d,i)=>`<li>Dia ${i+1}: ${esc(resumoDia(d))}</li>`).join('')}</ul>${at&&!planoCompleto(at)?`<p class="note">O plano atual ("${esc(at.titulo)}") fica pausado e pode ser retomado depois, de onde parou.</p>`:''}<div class="btns"><button class="btn" id="pl-criar">Começar o plano</button></div>`}
 el.innerHTML=h+'</div>'}
function montarDias(){let itens=[];const ritmo=PL.ritmo||1;
 if(PL.tipo=='livro'){let livros;const p=PL.preset;
  if(p=='um')livros=[PL.livro];else if(p=='biblia')livros=LIVROS.map(b=>b[0]);else if(p=='tanakh')livros=SDS.TANAKH.flatMap(x=>x[1]);else livros=PRESETS_LIVRO.find(x=>x[0]==p)[2];
  livros.forEach(c=>{const L=LIVRO[c];if(L)for(let i=1;i<=L.caps;i++)itens.push({k:'cap',ref:`${c} ${i}`})})}
 else{const temas=PL.tipo=='momento'?MOMENTOS.find(m=>m.id==PL.momento).temas:TM.map(t=>t.id).filter(id=>PL.temas.has(id));const trads=TR.map(t=>t.id).filter(id=>PL.trads.has(id));
  if(PL.tipo=='momento'&&trads.length==1&&['catolico','protestante'].includes(trads[0])){const cur=SDS.PLANOS.find(p=>p.id==PL.momento);if(cur)itens=cur.dias.map(d=>({k:'ref',ref:d[0],t:d[1],p:d[2]}))}
  if(!itens.length)temas.forEach(tm=>{const T=TM.find(t=>t.id==tm);trads.forEach(id=>{if(T&&T.t[id])itens.push({k:'tema',tema:tm,trad:id})})})}
 const dias=[];for(let i=0;i<itens.length;i+=ritmo)dias.push(itens.slice(i,i+ritmo));return dias}
function tituloSugerido(){if(PL.tipo=='livro'){if(PL.preset=='um')return LIVRO[PL.livro]?LIVRO[PL.livro].nome:'Leitura';return PRESETS_LIVRO.find(p=>p[0]==PL.preset)[1]}
 if(PL.tipo=='momento')return MOMENTOS.find(m=>m.id==PL.momento).nome;
 const ts=TM.filter(t=>PL.temas.has(t.id)).map(t=>t.nome);return ts.length<=2?ts.join(' e '):`${ts.length} temas`}
function criarPlano(){if(!PL.dias||!PL.dias.length){toast('O plano ficou sem leituras. Escolha outras opções.');return}const titulo=($('#pl-titulo').value||'').trim()||tituloSugerido();const p={id:'p'+Date.now(),titulo,tipo:PL.tipo,criado:hoje(),dias:PL.dias,lidos:[]};
 S.meus.push(p);S.planoAtual=p.id;salvarPlanos();PL=null;novaPalavra();toast('Plano criado. Bom caminho!');ir('plano-'+p.id)}
function itemHTML(it){if(it.k=='cap')return`<div class="trow"><h4>${esc(refLabel(it.ref))}</h4><div class="btns" style="margin-top:6px"><button class="btn ghost" data-go="ler-${it.ref.replace(' ','-')}">Ler o capítulo</button></div></div>`;
 if(it.k=='ref')return`<div class="trow"><h4>${esc(it.t)}</h4><p class="verse" style="font-size:18px;margin:0" data-bref="${esc(it.ref)}">...</p><p class="ref" style="margin:2px 0 0">${esc(refLabel(it.ref))}</p><p class="q">${esc(it.p)}</p></div>`;
 const T=TM.find(t=>t.id==it.tema),c=T&&T.t[it.trad];if(!c)return'';
 return`<div class="trow"><h4>${esc(T.nome)} · ${esc(nomeTrad(it.trad))}</h4>${livroHTML(c.l)}<p class="asp">O que ensina</p><p style="margin:0">${esc(c.e)}</p><p class="asp">Ritos e práticas</p><p style="margin:0">${esc(c.r)}</p><p class="q">${esc(T.pergunta)}</p></div>`}
let confirmaApagarPlano=null;
function renderPlano(id){const p=S.meus.find(x=>x.id==id);if(!p)return ir('planos');const n=p.lidos.length,atual=p.id==S.planoAtual,prox=proxDia(p);
 $('#biblia').innerHTML=`<div class="sec"><button class="link" data-go="planos">‹ Planos</button><h1>${esc(p.titulo)}</h1><p>${p.dias.length} dias · ${n} lidos${atual?' · plano atual':''}</p><div class="bar"><i style="width:${n/p.dias.length*100}%"></i></div></div>
  ${atual||planoCompleto(p)?'':`<div class="btns" style="margin:0 4px"><button class="btn" data-pretomar="${p.id}">Retomar este plano</button></div>`}
  ${p.dias.map((d,i)=>`<details ${i==prox&&!planoCompleto(p)?'open':''}><summary><div class="ico" aria-hidden="true">${p.lidos.includes(i)?ICON(1):`<span style="font:600 16px Inter">${i+1}</span>`}</div><div class="t"><h3>Dia ${i+1}</h3><span>${esc(resumoDia(d))}</span></div>${p.lidos.includes(i)?'<span class="ok">Lido</span>':''}</summary><div class="in">${d.map(itemHTML).join('')}<div class="btns"><button class="btn ${p.lidos.includes(i)?'ghost':''}" data-pdia="${p.id}:${i}">${p.lidos.includes(i)?'Desmarcar':'Marcar o dia como lido'}</button></div></div></details>`).join('')}
  <div class="btns" style="margin:16px 4px">${confirmaApagarPlano==p.id?`<button class="btn" data-papagarok="${p.id}" style="background:var(--ver)">Sim, apagar o plano</button><button class="link" data-papagar="">Cancelar</button>`:`<button class="link" data-papagar="${p.id}">Apagar este plano</button>`}</div>${credito}`;
 preencherBiblia()}

/* ---------- Mente ---------- */
function subirCamadaHTML(){const c=CAMI();return c<2?`<p style="margin:10px 0 0">Você está pronto para a camada <strong>${nomeCam(c+1)}</strong>: ${esc(SDS.CAMADAS[c+1].desc)}</p><div class="btns" style="justify-content:center"><button class="btn" id="subir-camada">Subir para ${nomeCam(c+1)}</button></div>`:''}
function renderMente(){const kid=KID();
 $('#mente-t').textContent=kid?'Saber':'Mente';
 $('#mente-d').textContent=kid?'Curiosidades e desafios para aprender brincando. Marque o que você já aprendeu.':'Pensadores e matemáticos que ajudam a entender a fé. Um por dia, em poucos minutos de leitura.';
 const op=[...document.querySelectorAll('#thinkers details')].map(d=>d.open);
 const lista=kid?SDS.INFANTIL.conceitos:PENS,prog=kid?S.progk:S.prog,tot=lista.length,n=lista.filter((x,i)=>prog[i]).length,hj=doyOf(new Date())%tot;
 $('#prog').style.width=(n/tot*100)+'%';$('#prog-t').textContent=`${n} de ${tot} ${kid?'aprendidos':'estudados'}`+(S.ciclos?` · ${S.ciclos} ${S.ciclos>1?'ciclos completos':'ciclo completo'}`:'');
 $('#cycle').innerHTML=n==tot?`<div class="card seal"><div class="ico" aria-hidden="true">${ICON(11)}</div><h2>Ciclo completo</h2><p style="margin:8px 0 0">${kid?'Você aprendeu todas as curiosidades! Que tal começar de novo e contar tudo para alguém da sua família?':'Você percorreu todos os pensadores e conceitos do Codex, do Zero aos Números. Como as estações, o caminho recomeça, e cada volta é mais funda que a anterior.'}</p>${subirCamadaHTML()}<div class="btns" style="justify-content:center"><button class="btn ${CAMI()<2?'ghost':''}" id="cycle-new">Começar novo ciclo</button><button class="btn ghost" id="cycle-share">Compartilhar</button></div></div>`:'';
 if(kid){renderSaber();return}
 const cam=CAMI();
 $('#thinkers').innerHTML=PENS.map((x,i)=>`<details ${(op.length?op[i]:i==hj)?'open':''}><summary><div class="ico" aria-hidden="true">${ICON(x.c%12)}</div><div class="t"><h3>${esc(x.w)}</h3><span>${i+1} · ${esc(C[x.c%12].n)} · ${esc(x.d)}</span></div>${prog[i]?'<span class="ok">Estudado</span>':''}</summary><div class="in"><p>${esc(x.i)}</p><div class="lens"><strong>E o que isso tem a ver com a fé?</strong> ${esc(x.b)}</div>${i<12&&cam>=1?`<p class="q">Ir mais fundo</p><p style="margin:4px 0 0">${esc(SDS.APROFUNDAR[i].a)}</p>${cam>=2?`<p style="margin:10px 0 0">${esc(SDS.APROFUNDAR[i].s)}</p><p class="note"><strong>Para estudar:</strong> ${esc(SDS.APROFUNDAR[i].f)}</p>`:''}`:''}<div class="btns"><button class="btn ${prog[i]?'ghost':''}" data-study="${i}">${prog[i]?'Desmarcar':'Marcar como estudado'}</button><button class="btn ghost speak" data-speakp="${i}">Ouvir</button></div></div></details>`).join('')}

/* ---------- Tradições em paralelo ---------- */
const TR=SDS.TRADICOES||[],TM=SDS.TEMAS||[];
let tradSel=new Set(TR.map(t=>t.id)),tradVista='trad',tradAsp='e';
function renderMenteRota(h){const kid=KID(),trad=!kid&&(h=='tradicoes'||h.startsWith('tema-'));
 $('#mente-seg').innerHTML=kid?'':`<div class="seg" style="margin:14px 4px 0"><button aria-pressed="${!trad}" data-go="mente">Pensadores</button><button aria-pressed="${trad}" data-go="tradicoes">Tradições</button></div>`;
 $('#mente-pens').hidden=trad;$('#mente-trad').hidden=!trad;
 if(!trad)return;if(h.startsWith('tema-'))renderTema(h.slice(5));else renderTradicoes()}
function renderTradicoes(){
 $('#mente-trad').innerHTML=`<div class="sec"><h1>Tradições</h1><p>As grandes tradições do Ocidente e do Oriente, lado a lado, tema por tema: o que cada uma ensina, como celebra, o que dizem os seus livros e quem pensou sobre isso.</p></div>
 ${TM.map(t=>`<div class="card"><p class="lbl"><b>Tema</b> ${TR.length} tradições</p><h3>${esc(t.nome)}</h3><p style="margin:6px 0 0">${esc(t.intro)}</p><div class="btns"><button class="btn ghost" data-go="tema-${t.id}">Comparar</button></div></div>`).join('')}
 <div class="sec"><h2>As tradições</h2></div>${TR.map(t=>`<details><summary><div class="ico" aria-hidden="true">${ICON(8)}</div><div class="t"><h3>${esc(t.nome)}</h3></div></summary><div class="in"><p>${esc(t.d)}</p></div></details>`).join('')}
 <p class="note" style="margin:12px 4px">Textos introdutórios, escritos com respeito a cada tradição. Para aprofundar, procure as fontes indicadas e pessoas de cada comunidade.</p>`}
function livroHTML(l){if(!l)return'';if(l.ref)return`<p class="verse" style="font-size:18px;margin:0" data-bref="${esc(l.ref)}">...</p><p class="ref" style="margin:2px 0 0">${esc(refLabel(l.ref))} · Bíblia Livre</p>`;
 return`<p style="margin:0">${esc(l.t)}</p><p class="ref" style="margin:2px 0 0">${esc(l.f)}</p>`}
function campoTxt(c,k){return k=='l'?livroHTML(c.l):`<p style="margin:0">${esc(c[k]||'')}</p>`}
async function preencherBiblia(){for(const e of document.querySelectorAll('[data-bref]')){try{e.textContent=`“${await refText(e.dataset.bref)}”`}catch(x){e.textContent=''}e.removeAttribute('data-bref')}}
function renderTema(id){const T=TM.find(t=>t.id==id);if(!T)return ir('tradicoes');const sel=TR.filter(t=>tradSel.has(t.id));
 let h=`<div class="sec"><button class="link" data-go="tradicoes">‹ Tradições</button><h1>${esc(T.nome)}</h1><p>${esc(T.intro)}</p></div>
 <div class="card"><p class="lbl"><b>Comparar</b> toque para escolher as tradições</p><div class="chips sm">${TR.map(t=>`<button class="chip" data-tsel="${t.id}" aria-pressed="${tradSel.has(t.id)}">${esc(t.nome)}</button>`).join('')}</div>
  <div class="seg"><button aria-pressed="${tradVista=='trad'}" data-tvista="trad">Por tradição</button><button aria-pressed="${tradVista=='lado'}" data-tvista="lado">Lado a lado</button></div>
  ${tradVista=='lado'?`<div class="chips sm">${SDS.ASPECTOS.map(([k,l])=>`<button class="chip" data-tasp="${k}" aria-pressed="${tradAsp==k}">${l}</button>`).join('')}</div>`:''}</div>`;
 if(!sel.length)h+='<p class="note" style="margin:12px 4px">Escolha pelo menos uma tradição.</p>';
 else if(tradVista=='lado'){const nomeAsp=SDS.ASPECTOS.find(a=>a[0]==tradAsp)[1];
  h+=`<div class="card"><p class="lbl"><b>${esc(T.nome)}</b> ${esc(nomeAsp)}</p>${sel.map(t=>{const c=T.t[t.id];return c?`<div class="trow"><h4>${esc(t.nome)}</h4>${campoTxt(c,tradAsp)}</div>`:''}).join('')}</div>`}
 else h+=sel.map(t=>{const c=T.t[t.id];if(!c)return'';return`<details><summary><div class="ico" aria-hidden="true">${ICON(8)}</div><div class="t"><h3>${esc(t.nome)}</h3><span>${esc(c.o)}</span></div></summary><div class="in">${SDS.ASPECTOS.filter(a=>a[0]!='o').map(([k,l])=>`<p class="asp">${l}</p>${campoTxt(c,k)}`).join('')}<div class="btns"><button class="btn ghost speak" data-tfalar="${T.id}:${t.id}">Ouvir</button></div></div></details>`}).join('');
 h+=`<div class="card"><p class="lbl"><b>Pontes e diferenças</b></p><p style="margin:0">${esc(T.sintese)}</p><div class="btns"><button class="btn ghost speak" data-tfalar="${T.id}:sintese">Ouvir</button></div></div>
  <p class="note" style="margin:12px 4px">Os trechos de livros que não são da Bíblia aparecem resumidos com as nossas palavras, com a referência para quem quiser ler o original.</p>`;
 $('#mente-trad').innerHTML=h;preencherBiblia()}
async function falarTema(tid,trid){const T=TM.find(t=>t.id==tid);if(trid=='sintese')return`${T.nome}. Pontes e diferenças. ${T.sintese}`;
 const c=T.t[trid],nome=TR.find(t=>t.id==trid).nome;let liv='';if(c.l)liv=c.l.ref?`Na Bíblia, ${refLabel(c.l.ref)}: ${await refText(c.l.ref)}`:`Em ${c.l.f}: ${c.l.t}`;
 return`${T.nome} no ${nome}. ${c.o} ${c.e} Ritos e práticas: ${c.r} ${liv} Pensadores e escolas: ${c.p}`}

/* ---------- Saber (versão infantil) ---------- */
let saberAba='dic',busca='';
const ABAS=[['dic','Palavras'],['codex','Codex'],['crer','Cremos'],['rito','Ritos'],['festa','Festas']];
function itemKid(tipo,i,titulo,sub,corpo,lido,pts){return`<details><summary><div class="ico" aria-hidden="true">${lido?ICON(1):ICON(tipo=='dic'?12:tipo=='festa'?2:tipo=='rito'?4:7)}</div><div class="t"><h3>${esc(titulo)}</h3>${sub?`<span>${esc(sub)}</span>`:''}</div>${lido?'<span class="ok">Aprendi</span>':''}</summary><div class="in">${corpo}<div class="btns">${lido?'':`<button class="btn" data-lido="${tipo}:${i}">Aprendi! +${pts}</button>`}<button class="btn ghost speak" data-falar="${tipo}:${i}">Ouvir</button></div></div></details>`}
function textoKid(tipo,i){const d=I.dicionario,c=I.cremos,r=I.ritos,f=I.festas;
 if(tipo=='dic')return`${d[i][0]}. ${d[i][1]}`;if(tipo=='crer')return`${c[i][0]}. ${c[i][1]} ${c[i][3]}: ${c[i][2]}`;
 if(tipo=='rito')return`${r[i][0]}. ${r[i][1]} ${r[i][2]}`;if(tipo=='festa')return`${f[i][0]}, ${f[i][1]}. ${f[i][2]}`;const x=I.conceitos[i];return`${x.sab} Desafio: ${x.des}`}
function renderSaber(){const tot=I.dicionario.length+I.cremos.length+I.ritos.length+I.festas.length+12;
 const n=Object.keys(S.lidos.dic).length+Object.keys(S.lidos.crer).length+Object.keys(S.lidos.rito).length+Object.keys(S.lidos.festa).length+I.conceitos.filter((x,i)=>S.progk[i]).length;
 $('#prog').style.width=(n/tot*100)+'%';$('#prog-t').textContent=`${n} de ${tot} aprendidos`;
 const nCx=I.conceitos.filter((x,i)=>S.progk[i]).length;
 $('#cycle').innerHTML=saberAba=='codex'&&nCx==12?`<div class="card seal"><div class="ico" aria-hidden="true">${ICON(11)}</div><h2>Ciclo completo</h2><p style="margin:8px 0 0">Você aprendeu todas as curiosidades do Codex! Que tal contar tudo para alguém da sua família?</p>${subirCamadaHTML()}<div class="btns" style="justify-content:center"><button class="btn ghost" id="cycle-new">Começar de novo</button></div></div>`:'';
 let h=`<div class="seg five">${ABAS.map(([k,l])=>`<button aria-pressed="${saberAba==k}" data-aba="${k}">${l}</button>`).join('')}</div>`;
 if(saberAba=='dic'){const q=busca.trim().toLowerCase();const lista=I.dicionario.map((d,i)=>[d,i]).filter(([d])=>!q||d[0].toLowerCase().includes(q)||d[1].toLowerCase().includes(q));
  h+=`<input class="busca" id="busca" type="search" placeholder="Procurar uma palavra" value="${esc(busca)}" aria-label="Procurar uma palavra">`+(lista.length?lista.map(([d,i])=>itemKid('dic',i,d[0],null,`<p>${esc(d[1])}</p>`,S.lidos.dic[d[0]],2)).join(''):'<p class="note">Nenhuma palavra encontrada.</p>')}
 else if(saberAba=='codex')h+=I.conceitos.map((x,i)=>`<details><summary><div class="ico" aria-hidden="true">${ICON(i)}</div><div class="t"><h3>${esc(x.t)}</h3><span>Curiosidade ${i+1}</span></div>${S.progk[i]?'<span class="ok">Aprendi</span>':''}</summary><div class="in"><p>${esc(x.sab)}</p><div class="lens"><strong>Desafio:</strong> ${esc(x.des)}</div><div class="btns"><button class="btn ${S.progk[i]?'ghost':''}" data-study="${i}">${S.progk[i]?'Desmarcar':'Aprendi! +5'}</button><button class="btn ghost speak" data-falar="codex:${i}">Ouvir</button></div></div></details>`).join('');
 else if(saberAba=='crer')h+=`<p class="note" style="margin:10px 4px 0">O que a nossa fé ensina, em poucas palavras.</p>`+I.cremos.map((c,i)=>itemKid('crer',i,c[0],c[3],`<p>${esc(c[1])}</p><p class="verse" style="font-size:18px">“${esc(c[2])}”</p>`,S.lidos.crer[i],3)).join('');
 else if(saberAba=='rito')h+=`<p class="note" style="margin:10px 4px 0">Ritos são jeitos especiais de celebrar o que é importante.</p>`+I.ritos.map((r,i)=>itemKid('rito',i,r[0],r[4],`<p>${esc(r[1])}</p><p><strong>Como acontece:</strong> ${esc(r[2])}</p><p class="verse" style="font-size:18px">“${esc(r[3])}”</p>`,S.lidos.rito[i],3)).join('');
 else h+=`<p class="note" style="margin:10px 4px 0">As festas que marcam o ano da fé.</p>`+I.festas.map((f,i)=>itemKid('festa',i,f[0],f[1],`<p>${esc(f[2])}</p><p class="verse" style="font-size:18px">“${esc(f[3])}” <span class="ref">${esc(f[4])}</span></p>`,S.lidos.festa[i],3)).join('');
 $('#thinkers').innerHTML=h}

/* ---------- Práticas (versão infantil): jornadas longas de práticas curtas ---------- */
function diaJornada(J,i){let P;if(J.p)P=J.p[i%J.p.length];else{const base=I.jornadas.filter(x=>x.p);const Jb=base[i%base.length];P=Jb.p[Math.floor(i/base.length)%Jb.p.length]}
 const m=J.m[Math.min(J.m.length-1,Math.floor(i/7))];
 const t=P[1].replace(/\{m5\}/g,m*5).replace(/\{m\} minuto\(s\)/g,m==1?'1 minuto':`${m} minutos`).replace(/\{m\} pessoa\(s\)/g,m==1?'1 pessoa':`${m} pessoas`).replace(/\{m\}/g,m);return{t:P[0],x:t,nivel:Math.min(J.m.length,Math.floor(i/7)+1)}}
function renderKidPraticas(){const el=$('#kidpraticas');if(!KID()){el.innerHTML='';return}
 const intro=I.praticas.map(p=>`<details><summary><div class="ico" aria-hidden="true">${ICON(7)}</div><div class="t"><h3>${esc(p[0])}</h3><span>O que é?</span></div></summary><div class="in"><p>${esc(p[1])}</p><p><strong>Por que faz bem:</strong> ${esc(p[2])}</p><p class="verse" style="font-size:17px">${esc(p[3])}</p></div></details>`).join('');
 const jors=I.jornadas.map(J=>{const f=jorFeitos(J.id),n=f.length,fim=n>=J.dias,hj=f.includes(hoje()),ativa=!!S.jor[J.id];
  let corpo='';if(fim)corpo=`<p class="tag">Jornada completa! Medalha conquistada.</p>`;
  else if(ativa){const d=diaJornada(J,hj?n-1:n);corpo=`<div class="jday"><p class="lbl" style="margin:0 0 4px"><b>Dia ${hj?n:n+1} de ${J.dias}</b> nível ${d.nivel}</p><h3>${esc(d.t)}</h3><p style="margin:6px 0 0">${esc(d.x)}</p></div><div class="btns">${hj?`<button class="btn ghost" disabled>Feito hoje! Volte amanhã</button>`:`<button class="btn" data-jfiz="${J.id}">Fiz! +10</button><button class="btn ghost speak" data-jfalar="${J.id}">Ouvir</button>`}</div>`}
  else corpo=`<div class="btns"><button class="btn ghost" data-jcomecar="${J.id}">Começar jornada</button></div>`;
  return`<div class="card"><div class="row"><div class="ico" aria-hidden="true">${ICON(J.ico)}</div><div><h3>${esc(J.nome)}</h3><p class="ref">${J.dias} dias · ${esc(J.desc)}</p></div></div>${ativa?`<div class="bar"><i style="width:${n/J.dias*100}%"></i></div><p class="note" style="margin-top:6px">${n} de ${J.dias} dias</p>`:''}${corpo}</div>`}).join('');
 el.innerHTML=`<div class="card"><p class="lbl"><b>Práticas</b> Para o corpo e para a alma</p><h2>Pequenas práticas, grandes jornadas</h2><p style="margin:8px 0 0">Cada dia, uma prática curtinha. Faça uma por dia em cada jornada e ganhe pontos e medalhas. Peça ajuda a um adulto quando precisar.</p></div>${jors}<div class="sec"><h2>O que são as práticas?</h2></div>${intro}<div class="sec"><h2>Cuidar do corpo</h2></div>`}

/* ---------- Corpo ---------- */
const faixa=id=>Math.max(0,SDS.FAIXAS.findIndex(f=>id>=f[0]&&id<=f[1]));
function jornada(){const p=S.perfil;if(!p)return[];if(KID())return SDS.INFANTIL.jornada;const f=faixa(p.idade);const l=SDS.JORNADAS[f].slice();const G=SDS.JORNADA_GENERO[p.genero];
 if(G)l.push(p.genero=='Mulher'?(p.idade>=45?G[1]:G[0]):(p.idade>=45?G[1]:p.idade>=18?G[0]:null));return l.filter(Boolean)}
let editPerfil=false;
function renderCorpo(){const p=S.perfil||{},el=$('#perfil'),kid=KID();
 $('#safety').innerHTML=kid?`<p class="lbl"><b>Cuidado</b> Você não está sozinho</p><p style="margin:0">Se alguém te machucar, te deixar com medo ou pedir segredo sobre o seu corpo, conte para um adulto de confiança.</p><p style="margin:10px 0 0"><a href="tel:100"><strong>Disque 100</strong></a> (de graça, todos os dias) · <a href="tel:188"><strong>CVV: 188</strong></a></p>`
  :`<p class="lbl"><b>Cuidado</b> Quando o peso é grande demais</p><p style="margin:0">Este app ajuda, mas não substitui gente de verdade. Se você pensa em se machucar ou não vê saída, fale agora com alguém.</p><p style="margin:10px 0 0"><a href="tel:188"><strong>CVV: 188</strong></a> (24h, de graça) · <a href="tel:192"><strong>SAMU: 192</strong></a></p>`;
 if(!kid&&(!p.genero||editPerfil)){el.innerHTML=`<p class="lbl"><b>Sua jornada</b> ${p.idade?esc(p.idade)+' anos':''}</p><h2>Só mais uma pergunta</h2><p style="margin:8px 0 0">Corpo e espírito andam juntos. Algumas práticas mudam conforme o corpo de cada um.</p>
  <p style="margin:12px 0 6px;font-size:14px;color:var(--mute)">Você é</p><div class="chips">${['Mulher','Homem','Prefiro não dizer'].map(g=>`<button class="chip" data-gen="${g}" aria-pressed="${p.genero==g}">${g}</button>`).join('')}</div>
  <div class="btns"><button class="btn" id="perfil-save">Montar minha jornada</button>${p.genero?'<button class="link" id="perfil-cancel">Cancelar</button>':''}</div><p class="note">Fica guardado só neste celular. A idade pode ser mudada em Ajustes.</p>`;$('#jornada').innerHTML='';renderHabitos();return}
 const tit=kid?['Corpo de criança','Brincar, dormir, comer bem e agradecer']:(()=>{const f=SDS.FAIXAS[faixa(p.idade)];return[f[2],f[3]+(p.genero!='Prefiro não dizer'?' · '+p.genero:'')]})();
 el.innerHTML=`<p class="lbl"><b>Sua jornada</b> ${esc(tit[1])}</p><h2>${esc(tit[0])}</h2><p style="margin:8px 0 0">${kid?'Seu corpo é um presente de Deus. Cuide dele com estas práticas.':'Práticas escolhidas para o seu momento. Cada uma vem com uma palavra para lembrar que cuidar do corpo também é oração.'}</p>${kid?'':'<div class="btns"><button class="link" id="perfil-edit">Alterar</button></div>'}`;
 $('#jornada').innerHTML=jornada().map(x=>`<div class="card"><div class="row"><div class="ico" aria-hidden="true">${ICON(4)}</div><div><h3>${x[0]}</h3><p class="ref">${x[1]}</p></div></div><p style="margin:10px 0 0">${x[2]}</p><div class="lens" style="font:italic 500 17px/1.4 'EB Garamond',serif">${x[3]}</div></div>`).join('');renderHabitos()}
let habVer='agua';
const HAB={agua:['Água','copos',1,0,20],sono:['Sono','horas',.5,0,14],mov:['Movimento','min',10,0,300]};
function meta(){return KID()?SDS.INFANTIL.metas:SDS.METAS[S.perfil&&S.perfil.idade?faixa(S.perfil.idade):1]}
function okHab(k,v){const m=meta();if(v==null)return false;return k=='sono'?v>=m.sono[0]&&v<=m.sono[1]+1:v>=m[k]}
function renderHabitos(){const k=hoje(),d=S.hab[k]||{},m=meta();
 const linha=(id)=>{const [n,u]=HAB[id];const v=d[id]??0;const alvo=id=='sono'?`${m.sono[0]} a ${m.sono[1]} h`:`${m[id]} ${u}`;
  return`<div class="hab"><div><strong>${n}</strong><p class="ref" style="margin:2px 0 0">Meta: ${alvo}${okHab(id,d[id])?' · cumprida':''}</p></div><div class="step"><button data-hab="${id}:-1" aria-label="Menos ${n}">−</button><output>${String(v).replace('.',',')}</output><button data-hab="${id}:1" aria-label="Mais ${n}">+</button></div></div>`};
 let bars='',lbl='';const max=HAB[habVer][4]&&habVer=='agua'?Math.max(m.agua,10):habVer=='sono'?10:Math.max(m.mov*1.5,60);
 for(let i=6;i>=0;i--){const dd=addDias(new Date(),-i),v=(S.hab[ymd(dd)]||{})[habVer]??0;bars+=`<span class="${okHab(habVer,(S.hab[ymd(dd)]||{})[habVer])?'ok':''}" style="height:${Math.min(100,v/max*100)}%" title="${v}"></span>`;lbl+=`<span>${'DSTQQSS'[dd.getDay()]}</span>`}
 $('#habitos').innerHTML=`<p class="lbl"><b>Hábitos de hoje</b> Templo cuidado</p>${linha('agua')}${linha('sono')}${linha('mov')}
  <div class="seg" style="grid-template-columns:repeat(3,1fr)">${Object.keys(HAB).map(id=>`<button aria-pressed="${habVer==id}" data-habver="${id}">${HAB[id][0]}</button>`).join('')}</div>
  <div class="week" aria-label="Últimos 7 dias">${bars}</div><div class="wl">${lbl}</div><p class="note">As metas são referências gerais para a sua idade. Siga sempre a orientação do seu médico.</p>`}
function renderPraticas(){$('#practices').innerHTML=KID()?'':SDS.PRATICAS.map(p=>`<div class="card"><div class="row"><div class="ico" aria-hidden="true">${ICON(p[1])}</div><div><h3>${p[0]}</h3><p class="ref">${p[2]}</p></div></div><p style="margin:10px 0 0">${p[3]}</p>${p[4]?`<p style="margin:12px 0 0"><button class="btn ghost" data-ex="${p[4]}">Escrever no diário</button></p>`:''}</div>`).join('');const h=document.querySelector('#practices').previousElementSibling;if(h)h.hidden=KID()}
let bt=null;
function breathStop(msg){clearTimeout(bt);bt=null;$('#bstart').textContent='Começar';$('#orb').style.transitionDuration='1s';$('#orb').style.transform='scale(.55)';$('#phase').textContent=msg||'Quando quiser, comece'}
function breathRun(){const P=[['Puxe o ar',4,1],['Segure',2,1],['Solte devagar',6,.55]];let cyc=0,k=0;
 const step=()=>{if(k==3){k=0;cyc++}if(cyc==5){breathStop('Pronto. Corpo e alma no mesmo compasso.');marcarDia();ganhar(3,'resp:'+hoje());return}
  const [n,s,sc]=P[k++];$('#phase').textContent=`${n} · ${s}s`;$('#phase-n').textContent=`Vez ${cyc+1} de 5`;
  const o=$('#orb');o.style.transitionDuration=s+'s';o.style.transform=`scale(${sc})`;bt=setTimeout(step,s*1000)};step()}

/* ---------- Diário ---------- */
const EXS=()=>KID()?SDS.INFANTIL.caderno:SDS.EXERCICIOS;
function renderDiarioTopo(){const kid=KID();$('#diario-t').textContent=kid?'Meu caderno':'Diário';$('#diario-d').textContent=kid?'Escreva sozinho ou com um adulto. Só fica guardado neste celular.':'Escrever ajuda a organizar a cabeça e o coração. Só você lê o que está aqui.';
 $('#ex').innerHTML=Object.entries(EXS()).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}
function renderForm(){const e=EXS()[$('#ex').value]||Object.values(EXS())[0];$('#ex-src').textContent=KID()||e[1]=='Diário'?'':'Do Open Codex: '+e[1];
 $('#exf').innerHTML=e[2].map((q,i)=>`<label class="f" for="q${i}">${q}</label><textarea id="q${i}" rows="${e[2].length==1?7:3}"></textarea>`).join('')}
let apagar=null;
function renderDiario(){$('#count').textContent=S.entries.length?`${S.entries.length} no total`:'';
 $('#entries').innerHTML=S.entries.length?S.entries.map(x=>`<div class="entry"><h4>${esc(x.titulo)}</h4><time>${esc(new Date(x.t).toLocaleString('pt-BR',{dateStyle:'medium',timeStyle:'short'}))}</time><dl>${(x.campos||[]).map(f=>`<dt>${esc(f.q)}</dt><dd>${esc(f.a)}</dd>`).join('')}</dl>${apagar==x.id?`<button class="del" data-delok="${esc(x.id)}" style="color:var(--ver)">Confirmar: apagar este registro</button> <button class="del" data-delno>Cancelar</button>`:`<button class="del" data-del="${esc(x.id)}">Apagar</button>`}</div>`).join(''):`<p class="note" style="margin:0">${KID()?'Nada escrito ainda. Que tal começar pelo "Hoje eu agradeço"?':'Nada escrito ainda. Comece por "Quando estou dividido": é o mais rápido.'}</p>`}
function addEntry(titulo,campos){const x={id:'l'+Date.now(),t:Date.now(),titulo,campos};S.entries.unshift(x);lsSet('sds-diario',S.entries);renderDiario();marcarDia();toast(KID()?'Guardado no caderno':'Guardado no diário');ganhar(5,'caderno:'+hoje())}

/* ---------- Ajustes ---------- */
function aplicarAjustes(){const a=S.aj;const r=document.documentElement;
 if(a.tema=='auto')r.removeAttribute('data-theme');else r.setAttribute('data-theme',a.tema);
 try{if(N&&N.setTextZoom)N.setTextZoom(a.zoom);else document.body.style.zoom=a.zoom/100}catch(e){}
 try{if(N&&N.setTheme)N.setTheme(a.tema)}catch(e){}
 try{if(N&&N.setVoice)N.setVoice(a.voz||'',a.vel||1,a.tom||1)}catch(e){}}
const salvarAj=()=>{lsSet('sds-ajustes',S.aj);aplicarAjustes()};
let confirmarApagar=false;
/* Vozes de leitura: as vozes em português instaladas no aparelho */
function listarVozes(){let l=[];
 try{if(N&&N.listVoices)l=JSON.parse(N.listVoices()||'[]');else if(window.speechSynthesis)l=speechSynthesis.getVoices().filter(v=>/^pt/i.test(v.lang)).map(v=>({id:v.name,pais:/PT$/i.test(v.lang)?'PT':'BR',rede:!v.localService,nome:v.name}))}catch(e){}
 l.sort((a,b)=>(a.pais=='BR'?0:1)-(b.pais=='BR'?0:1)||(a.rede?1:0)-(b.rede?1:0));
 const cont={BR:0,PT:0};return l.map(v=>{cont[v.pais=='PT'?'PT':'BR']++;return{...v,rot:`Voz ${cont[v.pais=='PT'?'PT':'BR']} · ${v.pais=='PT'?'Portugal':'Brasil'}${v.rede?' · precisa de internet':''}`}})}
let tentVozes=0;
function vozesHTML(){const a=S.aj,vs=listarVozes();if(!vs.length&&tentVozes<4){tentVozes++;setTimeout(()=>{if($('#v-ajustes').classList.contains('on'))renderAjustes()},1200)}
 const ch=(nome,ops,val)=>`<div class="chips sm">${ops.map(([v,l])=>`<button class="chip" data-aj="${nome}:${v}" aria-pressed="${String(val)==String(v)}">${l}</button>`).join('')}</div>`;
 return`<div class="card"><p class="lbl"><b>Voz da leitura</b></p>
  <label for="voz" style="font-size:14px;color:var(--mute)">Voz</label><select class="voz" id="voz"><option value="">Padrão do aparelho</option>${vs.map(v=>`<option value="${esc(v.id)}" ${v.id==a.voz?'selected':''}>${esc(v.rot)}</option>`).join('')}</select>
  ${vs.length?'':'<p class="note">Procurando as vozes do aparelho...</p>'}
  <p style="margin:12px 0 0">Velocidade</p>${ch('vel',[[0.8,'Devagar'],[1,'Normal'],[1.2,'Rápida']],a.vel||1)}
  <p style="margin:10px 0 0">Tom</p>${ch('tom',[[0.85,'Mais grave'],[1,'Normal'],[1.15,'Mais agudo']],a.tom||1)}
  <div class="btns"><button class="btn ghost speak" id="voz-teste">Ouvir um exemplo</button>${N&&N.openTtsSettings?'<button class="link" id="voz-mais">Baixar mais vozes</button>':''}</div>
  <p class="note">As vozes são as do próprio Android. Em "Baixar mais vozes" você pode instalar outras vozes em português.</p></div>
 <div class="card"><p class="lbl"><b>Em breve</b> Pacotes de vozes</p><h3>Vozes especiais</h3><p style="margin:6px 0 0">Pacotes com vozes de personalidades para ler a palavra do dia, os salmos e as histórias.</p></div>`}
function renderAjustes(){const a=S.aj;const ch=(nome,ops,val)=>`<div class="chips">${ops.map(([v,l])=>`<button class="chip" data-aj="${nome}:${v}" aria-pressed="${String(val)==String(v)}">${l}</button>`).join('')}</div>`;
 const p=S.perfil||{};
 $('#ajustes').innerHTML=`<div class="sec"><button class="link" data-go="hoje">‹ Voltar</button><h1>Ajustes</h1></div>
 <div class="card"><p class="lbl"><b>Seu perfil</b></p>
  <label class="f" for="aj-nome" style="margin-top:0">Nome</label><input type="text" id="aj-nome" maxlength="40" value="${esc(p.nome||'')}" style="width:100%;font:16px Inter,sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:10px 12px;min-height:44px">
  <label class="f" for="aj-idade">Idade</label><input type="number" id="aj-idade" inputmode="numeric" min="6" max="120" value="${esc(p.idade||'')}">
  <label class="f" for="aj-fe">Tradição</label><select id="aj-fe">${SDS.FES.map(f=>`<option value="${f[0]}" ${trad()==f[0]?'selected':''}>${esc(f[1])}</option>`).join('')}</select>
  <p style="margin:12px 0 0">Versão do app</p>${ch('versao',Object.entries(SDS.VERSOES).map(([k,v])=>[k,v.nome]),VER())}<p class="note" style="margin-top:0">${esc(SDS.VERSOES[VER()].desc)}</p>
  <p style="margin:10px 0 0">Camada</p>${ch('camada',SDS.CAMADAS.map(c=>[c.id,c.nome]),SDS.CAMADAS[CAMI()].id)}<p class="note" style="margin-top:0">${esc(SDS.CAMADAS[CAMI()].desc)}</p>
  <div class="btns"><button class="btn ghost" id="refazer-abertura">Refazer o questionário</button></div></div>
 <div class="card"><p class="lbl"><b>Leitura</b></p><p style="margin:0">Tamanho da letra</p>${ch('zoom',[[90,'Pequena'],[100,'Normal'],[115,'Grande'],[130,'Muito grande']],a.zoom)}
  <p style="margin:10px 0 0">Tema</p>${ch('tema',[['auto','Igual ao celular'],['light','Claro'],['dark','Escuro']],a.tema)}</div>
 ${vozesHTML()}
 <div class="card"><p class="lbl"><b>Lembrete diário</b></p><div class="setrow"><div><strong>Receber a palavra do dia</strong><p class="ref" style="margin:2px 0 0">Uma notificação por dia, no horário que você escolher</p></div><button class="switch" role="switch" aria-checked="${a.lembrete}" id="lemb-sw" aria-label="Lembrete diário"></button></div>
  <div class="setrow"><label for="lemb-hora"><strong>Horário</strong></label><input type="time" id="lemb-hora" value="${esc(a.hora)}"></div></div>
 <div class="card"><p class="lbl"><b>Sobre</b></p><h3>${esc(SDS.SOBRE.titulo)}</h3>${SDS.SOBRE.texto.map(t=>`<p>${esc(t)}</p>`).join('')}</div>
 <div class="card"><p class="lbl"><b>Créditos e privacidade</b></p><p style="margin:0 0 8px">Texto bíblico: Bíblia Livre (BLIVRE), © 2018 Diego Santos, Mario Sérgio e Marco Teles, licença Creative Commons Atribuição. Fontes EB Garamond e Inter, licença SIL Open Font.</p><p style="margin:0"><a href="https://dreduardomarchiori.github.io/DivinoSaber/privacidade.html" style="color:var(--lapis-ink)">Política de privacidade</a> · Contato: <a href="mailto:contato@eduardomarchiori.com" style="color:var(--lapis-ink)">contato@eduardomarchiori.com</a></p></div>
 <div class="card"><p class="lbl"><b>Seus dados</b></p><p style="margin:0">Tudo fica só neste celular. Apagar remove o diário, o progresso, os hábitos e os ajustes.</p><div class="btns">${confirmarApagar?'<button class="btn" id="apagar-ok" style="background:var(--ver)">Sim, apagar tudo</button><button class="link" id="apagar-no">Cancelar</button>':'<button class="btn ghost" id="apagar">Apagar meus dados</button>'}</div></div>
 <p class="note" style="margin:12px 4px 24px">Divino Saber versão ${VERSAO}</p>`}

/* ---------- Lembrete ---------- */
async function textosLembrete(){await pBiblia;const out=[];const ano=new Date().getFullYear();
 if(KID()){for(let i=1;i<=366;i++){const x=SDS.INFANTIL.conceitos[doyOf(new Date(ano,0,i))%12];out.push([x.t,`“${x.v}” ${x.r}`])}return out}
 const pool=poolPalavras();
 for(let i=1;i<=366;i++){const d=pool.length?pool[i%pool.length]:diaDe(new Date(ano,0,i));let v=d.v,r=d.refTxt;if(d.ref){try{v=await refText(d.ref);r=refLabel(d.ref)}catch(e){v=''}}
  const corpo=v?`“${v.length>110?v.slice(0,107).trim()+'...':v}” ${r}`:d.p;out.push([d.tit,corpo])}return out}
async function ligarLembrete(){const a=S.aj;if(!(N&&N.setReminder)){a.lembrete=false;salvarAj();toast('O lembrete funciona no app instalado no celular');renderAjustes();return}
 if(N.notifAllowed&&!N.notifAllowed()){N.requestNotif();return}
 const [h,m]=a.hora.split(':').map(Number);try{N.setReminder(h,m,JSON.stringify(await textosLembrete()));a.lembrete=true;salvarAj();toast(`Lembrete marcado para as ${a.hora}`)}catch(e){a.lembrete=false;salvarAj();toast('Não foi possível marcar o lembrete')}
 if($('#v-ajustes').classList.contains('on'))renderAjustes()}
window.onNotifPerm=ok=>{if(ok)ligarLembrete();else{S.aj.lembrete=false;salvarAj();toast('Sem permissão de notificação. Você pode liberar nas configurações do Android.');if($('#v-ajustes').classList.contains('on'))renderAjustes()}};
function desligarLembrete(){try{if(N&&N.cancelReminder)N.cancelReminder()}catch(e){}S.aj.lembrete=false;salvarAj()}

/* ---------- Abertura: nome, idade e conhecimento ---------- */
let AB=null;
function abrirAbertura(){const p=S.perfil||{};AB={i:0,nome:p.nome||'',idade:p.idade||'',fe:p.tradicao||null,pts:[],cam:null};renderAb()}
function perguntasAb(){return SDS.ABERTURA[+AB.idade<=12?'infantil':'adulto']}
function camadaPorPontos(){const qs=perguntasAb(),max=qs.length*2,t=AB.pts.reduce((a,b)=>a+b,0),r=t/max;return r>=.75?2:r>=.4?1:0}
function renderAb(){const el=$('#onb'),qs=AB.i>=4?perguntasAb():[],passos=4+(AB.idade?perguntasAb().length:6)+2;let h='';const i=AB.i;
 const pg=`<div class="pg">${Array.from({length:Math.min(passos,12)},(_,k)=>`<i class="${k==Math.min(i,11)?'on':''}"></i>`).join('')}</div>`;
 const inp='style="width:100%;font:20px Inter,sans-serif;background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.45);border-radius:12px;padding:12px 14px;min-height:52px"';
 if(i==0)h=`<div class="sg">${ICON(1)}</div><h1>A paz esteja com você</h1><p>${esc(SDS.SOBRE.texto[0])}</p><p>Antes de começar, vamos nos conhecer. São poucas perguntas, e as respostas ficam só no seu celular.</p><div class="btns"><button class="btn" id="ab-next">Vamos lá</button></div>`;
 else if(i==1)h=`<div class="sg">${ICON(0)}</div><h1>Como você quer ser chamado?</h1><label class="f" for="ab-nome" style="color:rgba(255,255,255,.85)">Seu nome ou apelido</label><input type="text" id="ab-nome" maxlength="40" autocomplete="given-name" value="${esc(AB.nome)}" ${inp}><div class="btns"><button class="btn" id="ab-next">Continuar</button><button class="btn ghost" id="ab-back">Voltar</button></div>`;
 else if(i==2)h=`<div class="sg">${ICON(10)}</div><h1>Quantos anos você tem${AB.nome?', '+esc(AB.nome):''}?</h1><p>A idade escolhe a versão do app: infantil, jovem ou adulto.</p><label class="f" for="ab-idade" style="color:rgba(255,255,255,.85)">Idade</label><input type="number" id="ab-idade" inputmode="numeric" min="6" max="120" value="${esc(AB.idade)}" ${inp}><div class="btns"><button class="btn" id="ab-next">Continuar</button><button class="btn ghost" id="ab-back">Voltar</button></div>`;
 else if(i==3){const kid=+AB.idade<=12;h=`<div class="sg">${ICON(8)}</div><h1 style="font-size:clamp(26px,7vw,34px)">${kid?'A sua família segue alguma religião?':'Você segue alguma tradição religiosa ou espiritual?'}</h1><p>O app respeita todas as tradições. A sua resposta ajuda a escolher as leituras e as palavras do dia.</p>${SDS.FES.map(f=>`<button class="opt" data-abfe="${f[0]}" style="background:${AB.fe==f[0]?'#fff':'rgba(255,255,255,.1)'};color:${AB.fe==f[0]?'#2a3bb0':'#fff'};border-color:rgba(255,255,255,.35)">${esc(f[1])}</button>`).join('')}<div class="btns"><button class="btn ghost" id="ab-back">Voltar</button></div>`}
 else if(i<4+qs.length){const q=qs[i-4];const livroFe=(SDS.FES.find(f=>f[0]==AB.fe)||SDS.FES[9])[2];h=`<p style="opacity:.8;margin:0 0 6px">Pergunta ${i-3} de ${qs.length}</p><h1 style="font-size:clamp(26px,7vw,34px)">${esc(q[0].replace('{LIVRO}',livroFe))}</h1>${q[1].map((o,k)=>`<button class="opt" data-abopt="${k}" style="background:rgba(255,255,255,.1);color:#fff;border-color:rgba(255,255,255,.35)">${esc(o[0])}</button>`).join('')}<div class="btns"><button class="btn ghost" id="ab-back">Voltar</button></div>`}
 else if(i==4+qs.length){const v=versaoPorIdade(+AB.idade),V=SDS.VERSOES[v];if(AB.cam==null)AB.cam=camadaPorPontos();const Cm=SDS.CAMADAS[AB.cam];
  h=`<div class="sg">${ICON(11)}</div><h1>${AB.nome?esc(AB.nome)+', este':'Este'} é o seu caminho</h1>
  <div style="background:rgba(255,255,255,.1);border-radius:14px;padding:14px;margin-top:10px"><p style="margin:0;opacity:.8;font-size:14px">Versão</p><h2>${V.nome}</h2><p style="margin:6px 0 0">${esc(V.desc)}</p></div>
  <div style="background:rgba(255,255,255,.1);border-radius:14px;padding:14px;margin-top:10px"><p style="margin:0;opacity:.8;font-size:14px">Camada</p><h2>${Cm.nome}</h2><p style="margin:6px 0 0">${esc(Cm.desc)}</p>
   <p style="margin:12px 0 6px;font-size:14px;opacity:.85">Prefere outra camada?</p><div class="chips">${SDS.CAMADAS.map((c,k)=>`<button class="chip" data-abcam="${k}" aria-pressed="${k==AB.cam}" style="color:#fff;border-color:rgba(255,255,255,.45)${k==AB.cam?';background:#fff;color:#2a3bb0':''}">${c.nome}</button>`).join('')}</div></div>
  <div class="btns"><button class="btn" id="ab-next">Continuar</button><button class="btn ghost" id="ab-back">Voltar</button></div>`}
 else h=`<div class="sg">${ICON(7)}</div><h1>Um lembrete por dia?</h1><p>${+AB.idade<=12?'O app pode te lembrar da palavra do dia. Peça para um adulto escolher o horário com você.':'Receba a palavra do dia no horário que preferir. Você pode mudar isso depois em Ajustes.'}</p><label class="f" for="onb-hora" style="color:rgba(255,255,255,.85)">Horário</label><input type="time" id="onb-hora" value="${esc(S.aj.hora)}"><div class="btns"><button class="btn" id="onb-lemb">Quero o lembrete</button><button class="btn ghost" id="onb-fim">Agora não</button></div>`;
 el.innerHTML=`<div class="in">${h}${pg}</div>`;el.classList.add('on');el.scrollTop=0;
 const f=el.querySelector('input[type=text],input[type=number]');if(f)setTimeout(()=>{try{f.focus()}catch(e){}},50)}
function abAvancar(){const i=AB.i;
 if(i==1){const n=$('#ab-nome').value.trim();if(!n){toast('Escreva seu nome ou apelido');return}AB.nome=n.slice(0,40)}
 if(i==2){const v=parseInt($('#ab-idade').value,10);if(!(v>=6&&v<=120)){toast(v>0&&v<6?'O app é para quem tem 6 anos ou mais':'Digite sua idade');return}if(String(v)!==String(AB.idade)){AB.pts=[];AB.cam=null}AB.idade=v}
 AB.i++;renderAb()}
function fimAbertura(){const old=S.perfil||{};const versao=versaoPorIdade(+AB.idade);
 S.perfil={...old,nome:AB.nome,idade:+AB.idade,tradicao:AB.fe||'nenhuma',versao,camada:CAMS[AB.cam??0],pontos:AB.pts.reduce((a,b)=>a+b,0)};
 if(versao=='infantil')delete S.perfil.genero;
 salvarPerfil();S.abertura=true;lsSet('sds-abertura',true);AB=null;$('#onb').classList.remove('on');novaPalavra();marcarDia();leituraTrad=null;renderTudo();ir('hoje')}
function renderTudo(){renderTabs();renderHoje();renderMente();renderMenteRota(rota()[1]);renderKidPraticas();renderCorpo();renderPraticas();renderDiarioTopo();renderForm();renderDiario();renderConstancia()}

/* ---------- eventos ---------- */
document.addEventListener('click',e=>{const vs=e.target.closest('.vs');
 if(vs&&cap){const n=+vs.dataset.v;sel.has(n)?sel.delete(n):sel.add(n);vs.classList.toggle('sel');$('#selbar').classList.toggle('on',sel.size>0);return}
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.tab)ir(d.tab);
 else if(d.go)ir(d.go);
 else if(d.ltrad){leituraTrad=d.ltrad;renderBiblia(location.hash=='#planos'?'planos':'biblia')}
 else if(b.id=='outra-palavra'){novaPalavra(true);renderHoje()}
 else if(b.id=='share-verse'){share(textoHoje);marcarDia()}
 else if(b.id=='speak-verse'){speak(falaHoje,b);marcarDia();ganhar(2,'ouvir:'+hoje())}
 else if(d.sharec!=null){const x=C[+d.sharec];share(`“${x.v}”\n(${x.r})\n\n${x.l}\n\n${x.p}${ASSIN}`)}
 else if(b.id=='q-start'){quizStart();$('#quiz').scrollIntoView({block:'start'})}
 else if(d.opt!=null){const a=Q.ops[Q.i][+d.opt][1];Q.sc[a]=(Q.sc[a]||0)+1;Q.hist.push(a);Q.i++;if(Q.i==QS.length)quizResult();else renderQuiz();$('#quiz').scrollIntoView({block:'start'})}
 else if(b.id=='q-back'){Q.i--;const a=Q.hist.pop();Q.sc[a]--;renderQuiz()}
 else if(b.id=='q-quit'){Q=null;renderQuiz()}
 else if(b.id=='share-map'){const A=AREAS[S.mapa.a];share(`Fiz o teste "Descubra onde você está no Mapa" e deu: ${A.t}.\n\n${A.d}\n\n“${A.v}” (${A.r})${ASSIN}`)}
 else if(b.id=='step-save'){const A=AREAS[S.mapa.a];const a=$('#step').value.trim();const campos=[{q:'Resultado do teste',a:A.t+' ('+A.n+')'}];if(a)campos.push({q:'O passo que vou dar',a});addEntry('Meu lugar no Mapa',campos);$('#step').value=''}
 else if(b.id=='orient'){lsSet('sds-orient',new Date().toDateString());ganhar(2,'orient:'+hoje());b.textContent=KID()?'Combinado feito!':'Dia começado com propósito';b.disabled=true;marcarDia();toast(KID()?'Muito bem! Deus está com você hoje.':'Bom dia. Que seja um dia com sentido.')}
 else if(b.id=='speak-cap'&&cap){speak(`${LIVRO[cap.b].nome}, capítulo ${cap.c}. `+cap.vs.join(' '),b)}
 else if(b.id=='sel-share'&&cap){const {v,r}=selRef();share(`“${v.map(n=>cap.vs[n-1]).join(' ')}”\n(${r})${ASSIN}`)}
 else if(b.id=='sel-speak'&&cap){const {v,r}=selRef();speak(`${r}. `+v.map(n=>cap.vs[n-1]).join(' '),null)}
 else if(b.id=='sel-clear')limparSel();
 else if(d.pdia){const [id,i]=d.pdia.split(':');const p=S.meus.find(x=>x.id==id),k=+i,ix=p.lidos.indexOf(k);if(ix>=0)p.lidos.splice(ix,1);else{p.lidos.push(k);marcarDia()}salvarPlanos();if(planoCompleto(p))toast('Plano concluído! Que palavra ficou com você?');novaPalavra();renderPlano(id)}
 else if(d.pretomar){S.planoAtual=d.pretomar;salvarPlanos();novaPalavra();toast('Plano retomado de onde você parou');ir('plano-'+d.pretomar)}
 else if(d.papagar!=null){confirmaApagarPlano=d.papagar||null;renderPlano(rota()[1].slice(6))}
 else if(d.papagarok){S.meus=S.meus.filter(p=>p.id!=d.papagarok);if(S.planoAtual==d.papagarok)S.planoAtual=null;confirmaApagarPlano=null;salvarPlanos();novaPalavra();ir('planos')}
 else if(d.pltipo){PL.tipo=d.pltipo;PL.passo=d.pltipo=='livro'?'fonte':d.pltipo=='tema'?'temas':'momento';renderNovoPlano()}
 else if(d.plfonte){PL.trad=d.plfonte;PL.passo=['catolico','protestante','judaismo'].includes(d.plfonte)?'livro':'semtexto';PL.preset=null;renderNovoPlano()}
 else if(d.plpreset){PL.preset=d.plpreset;if(d.plpreset!='um')PL.passo='ritmo';renderNovoPlano()}
 else if(d.pllivro){PL.livro=d.pllivro;PL.passo='ritmo';renderNovoPlano()}
 else if(b.id=='pl-irtema'){PL.tipo='tema';PL.trads=new Set([PL.trad]);PL.passo='temas';renderNovoPlano()}
 else if(d.pltema){PL.temas.has(d.pltema)?PL.temas.delete(d.pltema):PL.temas.add(d.pltema);renderNovoPlano()}
 else if(b.id=='pl-temas-ok'){if(!PL.temas.size){toast('Escolha pelo menos um tema');return}PL.passo='trads';renderNovoPlano()}
 else if(d.plmomento){PL.momento=d.plmomento;PL.passo='trads';renderNovoPlano()}
 else if(d.pltrad){PL.trads.has(d.pltrad)?PL.trads.delete(d.pltrad):PL.trads.add(d.pltrad);renderNovoPlano()}
 else if(d.pltodas!=null){PL.trads=d.pltodas=='1'?new Set(TR.map(t=>t.id)):new Set([minhaFe()]);renderNovoPlano()}
 else if(b.id=='pl-trads-ok'){if(!PL.trads.size){toast('Escolha pelo menos uma tradição');return}PL.passo='ritmo';renderNovoPlano()}
 else if(d.plritmo){PL.ritmo=+d.plritmo;PL.passo='resumo';PL.titulo=tituloSugerido();renderNovoPlano()}
 else if(b.id=='pl-criar')criarPlano();
 else if(b.id=='pl-voltar'){const ant={fonte:'tipo',livro:'fonte',semtexto:'fonte',temas:'tipo',momento:'tipo',trads:PL.tipo=='momento'?'momento':'temas',ritmo:PL.tipo=='livro'?'livro':'trads',resumo:'ritmo'};PL.passo=ant[PL.passo]||'tipo';renderNovoPlano()}
 else if(d.study!=null){const i=d.study,kid=KID(),pr=kid?S.progk:S.prog;pr[i]=!pr[i];lsSet(kid?'sds-progk':'sds-prog',pr);if(pr[i]){marcarDia();ganhar(5,`cx${S.ciclos}:${i}`)}renderMente();if((kid?SDS.INFANTIL.conceitos:PENS).every((x,k)=>pr[k]))$('#cycle').scrollIntoView({block:'start'})}
 else if(d.speakk!=null){const x=SDS.INFANTIL.conceitos[+d.speakk];speak(`${x.sab} Desafio: ${x.des}`,b)}
 else if(d.humor!=null){S.humor={d:hoje(),i:+d.humor};lsSet('sds-humor',S.humor);marcarDia();renderHumor();ganhar(1,'humor:'+hoje())}
 else if(d.aba){saberAba=d.aba;renderSaber()}
 else if(d.lido){const [t,i]=d.lido.split(':');const k=t=='dic'?I.dicionario[+i][0]:i;S.lidos[t][k]=1;lsSet('sds-lidos',S.lidos);marcarDia();renderSaber();ganhar(t=='dic'?2:3,`${t}:${k}`)}
 else if(d.falar){const [t,i]=d.falar.split(':');speak(textoKid(t,+i),b)}
 else if(d.jcomecar){S.jor[d.jcomecar]={inicio:hoje(),feitos:[]};lsSet('sds-jor',S.jor);renderKidPraticas()}
 else if(d.jfiz){const J=I.jornadas.find(x=>x.id==d.jfiz),f=S.jor[J.id].feitos;if(!f.includes(hoje())){f.push(hoje());lsSet('sds-jor',S.jor);marcarDia();renderKidPraticas();ganhar(10,`jor:${J.id}:${f.length}`);if(f.length>=J.dias)ganhar(50,`jorfim:${J.id}`)}}
 else if(d.jfalar){const J=I.jornadas.find(x=>x.id==d.jfalar);const dd=diaJornada(J,jorFeitos(J.id).length);speak(`${dd.t}. ${dd.x}`,b)}
 else if(d.tsel){tradSel.has(d.tsel)?tradSel.delete(d.tsel):tradSel.add(d.tsel);renderTema(rota()[1].slice(5))}
 else if(d.tvista){tradVista=d.tvista;renderTema(rota()[1].slice(5))}
 else if(d.tasp){tradAsp=d.tasp;renderTema(rota()[1].slice(5))}
 else if(d.tfalar){const [a,bb]=d.tfalar.split(':');falarTema(a,bb).then(t=>speak(t,b))}
 else if(b.id=='celebra-ok'){$('#celebra').classList.remove('on');if(celebrar.fila&&celebrar.fila.length)setTimeout(()=>celebrar(celebrar.fila),250)}
 else if(b.id=='subir-camada'){const c=Math.min(2,CAMI()+1);S.perfil.camada=CAMS[c];salvarPerfil();S.ciclos++;lsSet('sds-ciclos',S.ciclos);if(KID()){S.progk={};lsSet('sds-progk',S.progk)}else{S.prog={};lsSet('sds-prog',S.prog)}renderTudo();toast(`Bem-vindo à camada ${nomeCam(c)}!`)}
 else if(d.speakp!=null){const x=PENS[+d.speakp];speak(`${x.w}. ${x.i} ${x.b}`,b)}
 else if(b.id=='cycle-new'){S.ciclos++;lsSet('sds-ciclos',S.ciclos);if(KID()){S.progk={};lsSet('sds-progk',S.progk)}else{S.prog={};lsSet('sds-prog',S.prog)}renderMente();toast('Novo ciclo começou')}
 else if(b.id=='cycle-share'){share(`Completei o ciclo dos pensadores do Open Codex no app Divino Saber: do Zero aos Números.${ASSIN}`)}
 else if(d.gen){document.querySelectorAll('[data-gen]').forEach(x=>x.setAttribute('aria-pressed',x==b))}
 else if(b.id=='perfil-save'){const g=document.querySelector('[data-gen][aria-pressed=true]');if(!g){toast('Escolha uma opção');return}
  S.perfil={...(S.perfil||{}),genero:g.dataset.gen};salvarPerfil();editPerfil=false;renderCorpo();toast('Sua jornada está pronta')}
 else if(b.id=='perfil-edit'){editPerfil=true;renderCorpo()}
 else if(b.id=='perfil-cancel'){editPerfil=false;renderCorpo()}
 else if(d.hab){const [id,s]=d.hab.split(':');const k=hoje();const [,,st,mi,ma]=HAB[id];const o=S.hab[k]||(S.hab[k]={});o[id]=Math.min(ma,Math.max(mi,Math.round(((o[id]||0)+st*s)*10)/10));
  const ks=Object.keys(S.hab).sort();if(ks.length>400)ks.slice(0,ks.length-400).forEach(x=>delete S.hab[x]);lsSet('sds-hab',S.hab);marcarDia();renderHabitos()}
 else if(d.habver){habVer=d.habver;renderHabitos()}
 else if(b.id=='bstart'){bt?breathStop():(b.textContent='Parar',breathRun())}
 else if(d.ex){$('#ex').value=d.ex;renderForm();ir('diario')}
 else if(b.id=='save'){e.preventDefault();const ex=EXS()[$('#ex').value];const campos=ex[2].map((q,i)=>({q,a:$('#q'+i).value.trim()})).filter(f=>f.a);if(!campos.length){toast('Escreva pelo menos uma resposta');return}addEntry(ex[0],campos);renderForm()}
 else if(d.del){apagar=d.del;renderDiario()}
 else if(d.delno!=null){apagar=null;renderDiario()}
 else if(d.delok){S.entries=S.entries.filter(x=>x.id!=d.delok);apagar=null;lsSet('sds-diario',S.entries);renderDiario()}
 else if(d.aj){const [k,v]=d.aj.split(':');if(k=='versao'||k=='camada'){S.perfil={...(S.perfil||{}),[k]:v};salvarPerfil();renderTudo();renderAjustes();toast(k=='versao'?`Versão ${SDS.VERSOES[v].nome}`:`Camada ${SDS.CAMADAS[CAMS.indexOf(v)].nome}`)}else{S.aj[k]=['zoom','vel','tom'].includes(k)?+v:v;salvarAj();renderAjustes()}}
 else if(b.id=='voz-teste'){speak('Tua palavra é lâmpada para os meus pés e luz para o meu caminho. Salmo 119, versículo 105.',b)}
 else if(b.id=='voz-mais'){try{N.openTtsSettings()}catch(x){}}
 else if(b.id=='refazer-abertura')abrirAbertura();
 else if(b.id=='ab-next')abAvancar();
 else if(b.id=='ab-back'){AB.i=Math.max(0,AB.i-1);if(AB.i>=4&&AB.i<4+perguntasAb().length)AB.pts.length=AB.i-4;renderAb()}
 else if(d.abfe){AB.fe=d.abfe;AB.i++;renderAb()}
 else if(d.abopt!=null){const q=perguntasAb()[AB.i-4];AB.pts[AB.i-4]=q[1][+d.abopt][1];AB.cam=null;AB.i++;renderAb()}
 else if(d.abcam!=null){AB.cam=+d.abcam;renderAb()}
 else if(b.id=='lemb-sw'){if(S.aj.lembrete){desligarLembrete();toast('Lembrete desligado');renderAjustes()}else ligarLembrete()}
 else if(b.id=='apagar'){confirmarApagar=true;renderAjustes()}
 else if(b.id=='apagar-no'){confirmarApagar=false;renderAjustes()}
 else if(b.id=='apagar-ok'){desligarLembrete();try{Object.keys(localStorage).filter(k=>k.startsWith('sds-')).forEach(k=>localStorage.removeItem(k))}catch(x){}location.hash='';location.reload()}
 else if(b.id=='onb-fim')fimAbertura();
 else if(b.id=='onb-lemb'){S.aj.hora=$('#onb-hora').value||'07:30';salvarAj();fimAbertura();ligarLembrete()}
});
document.addEventListener('change',e=>{const t=e.target;
 if(t.id=='voz'){S.aj.voz=t.value;salvarAj();speak('Esta é a voz escolhida para a leitura.',null)}
 if(t.id=='lemb-hora'&&t.value){S.aj.hora=t.value;salvarAj();if(S.aj.lembrete)ligarLembrete()}
 if(t.id=='aj-fe'){S.perfil={...(S.perfil||{}),tradicao:t.value};salvarPerfil();novaPalavra();leituraTrad=null;renderTudo();renderAjustes();toast('Tradição atualizada')}
 if(t.id=='aj-nome'){S.perfil={...(S.perfil||{}),nome:t.value.trim().slice(0,40)};salvarPerfil();renderHoje()}
 if(t.id=='aj-idade'){const v=parseInt(t.value,10);if(v>=6&&v<=120){const nova=versaoPorIdade(v),mudou=nova!=VER();S.perfil={...(S.perfil||{}),idade:v,versao:nova};salvarPerfil();renderTudo();renderAjustes();if(mudou)toast(`Versão ${SDS.VERSOES[nova].nome}`)}else toast('Idade entre 6 e 120')}});
document.addEventListener('input',e=>{if(e.target.id=='busca'){busca=e.target.value;const pos=e.target.selectionStart;renderSaber();const n=$('#busca');n.focus();try{n.setSelectionRange(pos,pos)}catch(x){}}});
document.addEventListener('keydown',e=>{if(e.key=='Enter'&&AB&&(e.target.id=='ab-nome'||e.target.id=='ab-idade')){e.preventDefault();abAvancar()}});
$('#exf').addEventListener('submit',e=>e.preventDefault());
$('#ex').addEventListener('change',renderForm);

/* ---------- início ---------- */
novaPalavra();aplicarAjustes();renderTudo();show();
pBiblia.then(()=>{if(rota()[0]=='biblia')show();if(!KID())renderPlanoHoje()});
/* abertura na primeira vez, e também para quem já usava o app antes das versões */
if(!S.abertura||!S.perfil||!S.perfil.nome||!S.perfil.versao||!S.perfil.tradicao)abrirAbertura();
else marcarDia();
/* confirma o lembrete uma vez por dia de uso (cobre troca de aparelho e virada do ano) */
if(S.aj.lembrete&&lsGet('sds-lemb-dia','')!=hoje()){lsSet('sds-lemb-dia',hoje());ligarLembrete()}
window.SDSApp={versao:VERSAO,marcarDia,sequencia};
}
