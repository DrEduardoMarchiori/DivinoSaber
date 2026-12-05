/* ============================================================
   CONTEÚDO DO DIVINO SABER
   Este arquivo guarda todos os textos do app. Para mudar ou
   acrescentar conteúdo, edite só este arquivo.
   Referências bíblicas usam o código do livro + capítulo:versículo,
   por exemplo "JHN 3:16" ou "PSA 23:1-6" (lista de códigos em biblia/livros.json).
   Textos bíblicos: Bíblia Livre (BLIVRE), licença Creative Commons Atribuição.
   ============================================================ */
window.SDS = window.SDS || {};

/* ---------- Sobre a SDS (tela de boas-vindas e Ajustes) ---------- */
SDS.SOBRE = {
  titulo: 'Sociedade do Divino Saber',
  texto: [
    'A Sociedade do Divino Saber (SDS) é uma comunidade de fé que une a Escritura, a filosofia, a matemática e o cuidado com o corpo num só caminho.',
    'O nosso mapa é o Open Codex: doze conceitos, do Zero aos Números, que ajudam a entender a vida, a dor, a fé e o sentido, sem pedir que ninguém abandone o que já acredita.',
    'Este app é um companheiro de caminhada: um pouco por dia, com os pés no chão e o coração aberto.'
  ]
};

/* ---------- Os 12 conceitos do Open Codex ----------
   n: nome no Codex · s: título do dia · e: explicação simples
   v/r: versículo e referência · l: leitura prática · p: pergunta do dia
   w/d/i/b: pensador ligado ao conceito (nome, datas, ideia, ponte com a fé) */
SDS.CONCEITOS = [
 {n:'Zero',s:'A folha em branco',e:'Antes de qualquer começo existe um silêncio cheio de possibilidades. Como a massa antes de virar pão: ainda não é nada, mas pode virar tudo.',
  v:'E a terra estava desordenada e vazia, e as trevas estavam sobre a face do abismo, e o Espírito de Deus se movia sobre a face das águas.',r:'Gênesis 1:2',
  l:'Antes do primeiro dia, Deus não estava parado: o Espírito pairava sobre as águas. O seu "ainda não" também não é vazio. É espaço para Deus agir.',p:'O que na sua vida ainda é só um "quem sabe", esperando a hora certa?',
  w:'Brahmagupta',d:'598-668, Índia',i:'Foi o primeiro a tratar o zero como número de verdade, com regras para somar e multiplicar, por volta do ano 628.',b:'Sem o zero não existiria dez, cem, nem o saldo da sua conta no banco. O "nada" sustenta toda a conta. Assim é o Zero do Codex.'},
 {n:'Um',s:'Eu estou aqui',e:'O simples fato de existir. Antes de ser pai, mãe, chefe ou funcionário, você é. E isso já é um milagre.',
  v:'Deus respondeu a Moisés: EU SOU O QUE SOU.',r:'Êxodo 3:14',
  l:'Quando Moisés pergunta o nome de Deus, a resposta é um verbo: Eu Sou. Antes de qualquer título, o sagrado é presença. E você também é.',p:'Em que momento de hoje você sentiu simplesmente: estou vivo?',
  w:'Plotino',d:'204-270, Alexandria e Roma',i:'Ensinou que tudo vem de uma fonte única, o Uno, e que a alma sente saudade de voltar para casa.',b:'Sabe aquela saudade sem nome que bate num domingo à tarde? Para Plotino, é a alma lembrando de onde veio.'},
 {n:'Eco',s:'Tudo vibra',e:'Coração batendo, respiração, maré, estações do ano. A vida não fica parada: ela pulsa, como música.',
  v:'No princípio era a Palavra, e a Palavra estava junto de Deus, e a Palavra era Deus.',r:'João 1:1',
  l:'No começo era a Palavra. Deus cria falando, e palavra é som, é vibração. O mundo nasceu como um canto.',p:'Qual é o ritmo do seu dia: corrido, arrastado ou no compasso certo?',
  w:'Pitágoras',d:'c. 570-495 a.C., Grécia',i:'Percebeu que as notas que soam bonitas juntas vêm de contas simples: a corda pela metade dá a oitava (2 para 1), e dois terços dela dão a quinta (3 para 2).',b:'A matemática virou música. Para o Codex, a vida também é música: às vezes desafina, mas tem compasso.'},
 {n:'Fratura',s:'Dividido por dentro',e:'Parte de você quer ficar, parte quer ir embora. Quer paz, mas também quer brigar. Isso não é defeito: é ser gente.',
  v:'E viu Deus que a luz era boa: e separou Deus a luz das trevas.',r:'Gênesis 1:4',
  l:'Na criação, Deus separa luz e trevas e chama isso de bom. Separar faz parte de criar. O seu conflito por dentro pode ser o começo de algo novo.',p:'Entre quais duas vontades você está dividido hoje?',
  w:'René Descartes',d:'1596-1650, França',i:'Duvidou de tudo até achar uma certeza: "penso, logo existo". E separou a mente do corpo.',b:'Essa separação ajudou a ciência, mas deixou muita gente sentindo que mente e corpo vivem brigando. O Codex quer os dois conversando de novo.'},
 {n:'Círculo',s:'O que te segura',e:'Família, rotina, igreja, os amigos de sempre. São os círculos que te seguram quando tudo balança. Podem ser abrigo ou prisão.',
  v:'Ele é o que está sentado sobre o globo da terra…',r:'Isaías 40:22',
  l:'No hebraico, Deus está sentado sobre o "círculo" da terra: Ele segura o todo. Os seus círculos também deveriam ser casa, não cela.',p:'A sua rotina hoje é abrigo ou é gaiola?',
  w:'Arquimedes',d:'c. 287-212 a.C., Siracusa',i:'Calculou o valor de pi cercando o círculo com polígonos de 96 lados, há mais de dois mil anos, sem calculadora.',b:'Ele nunca chegou ao número exato, mas chegou bem perto. Assim é a fé madura: abraça o mistério sem precisar esgotá-lo.'},
 {n:'Portais',s:'Antes e depois',e:'O dia do casamento, da demissão, do diagnóstico, do nascimento de um filho. Tem dia que divide a vida em antes e depois.',
  v:'Porque estreita é a porta, e apertado o caminho que leva à vida; e são poucos os que a acham.',r:'Mateus 7:14',
  l:'A porta é estreita porque não dá para passar carregando tudo. Todo portal pede que a gente largue alguma coisa.',p:'Qual foi o dia que dividiu a sua vida em antes e depois?',
  w:'Euclides',d:'c. 300 a.C., Alexandria',i:'Provou, há uns 2300 anos, que os números primos nunca acabam: sempre existe mais um.',b:'Primos são números que não se dividem. Os grandes dias da vida também não: não dá para viver pela metade. E sempre vai haver um próximo.'},
 {n:'Borda',s:'No limite',e:'Quando o copo está cheio até a boca e qualquer gota derrama. Aquele cansaço que nem o fim de semana resolve.',
  v:'Minha graça te basta, porque meu poder se aperfeiçoa na fraqueza.',r:'2 Coríntios 12:9',
  l:'Paulo não fingiu ser forte. Admitiu a fraqueza e ali encontrou a graça. No limite, a resposta não é vergonha: é cuidado.',p:'Qual é a gota que está para derramar o seu copo?',
  w:'Blaise Pascal',d:'1623-1662, França',i:'Gênio da matemática e homem de fé, escreveu que o ser humano é um caniço, a coisa mais frágil da natureza, mas um caniço que pensa.',b:'Ser frágil não é derrota, é ser humano. Reconhecer o limite é o primeiro passo para ser cuidado.'},
 {n:'Bússola',s:'Para onde você aponta',e:'Três perguntas para qualquer decisão: isso é verdade? Isso cuida de alguém? Isso respeita o que é sagrado?',
  v:'Que mais o SENHOR pede de ti, a não ser fazer o que é justo, amar a bondade, e andar humildemente com teu Deus?',r:'Miqueias 6:8',
  l:'O profeta resume tudo em três: fazer o que é justo, amar a bondade e andar humilde com Deus. É a bússola do Codex.',p:'Quando ninguém está olhando, para onde a sua bússola aponta?',
  w:'Immanuel Kant',d:'1724-1804, Alemanha',i:'Escreveu que duas coisas o enchiam de admiração: o céu estrelado lá em cima e a consciência aqui dentro.',b:'Olhar para o céu e escutar a consciência: os dois lados da mesma bússola.'},
 {n:'Trama',s:'Ninguém é uma ilha',e:'Você carrega o jeito da sua avó, as manias do seu pai, as dores da sua família. E o que você faz chega nos outros.',
  v:'O cordão de três dobras não se rompe tão depressa.',r:'Eclesiastes 4:12',
  l:'Um cordão de três fios não arrebenta fácil. Sozinho a gente quebra; entrelaçado, aguenta.',p:'Que herança da sua família você quer continuar, e qual quer que pare em você?',
  w:'Martin Buber',d:'1878-1965, Áustria e Israel',i:'Ensinou que a vida de verdade acontece no encontro: quando o outro deixa de ser "aquele ali" e vira "você".',b:'Na Trama, cada pessoa é um "você". Cuidar do fio do outro é cuidar do tecido inteiro.'},
 {n:'Sombra',s:'O que a gente esconde',e:'Inveja, raiva, mágoa, aquela vontade que dá vergonha. O que a gente varre para debaixo do tapete não some: cresce.',
  v:'Pois o bem que quero, não faço; mas o mal que não quero, isso faço.',r:'Romanos 7:19',
  l:'Até Paulo confessou: faço o mal que não quero. Admitir não é aprovar. É acender a luz naquele quarto que a gente fingia que não existia.',p:'O que você sente mas tem vergonha de admitir?',
  w:'Carl Gustav Jung',d:'1875-1961, Suíça',i:'Chamou de sombra a parte de nós que a gente não quer ver, e mostrou que ela aparece quando menos esperamos.',b:'Quem conhece a própria sombra julga menos os outros e se assusta menos consigo mesmo.'},
 {n:'Retorno',s:'A última porta',e:'Todo mundo vai passar por ela. Pensar nisso não é mórbido: ajuda a lembrar o que importa de verdade.',
  v:'E o pó volte à terra, assim como era; e o espírito volte a Deus, que o deu.',r:'Eclesiastes 12:7',
  l:'O pó volta à terra e o espírito volta a Deus. O texto não fala em sumir: fala em voltar para casa.',p:'Se contassem a sua vida em três frases, o que você gostaria que dissessem?',
  w:'Agostinho de Hipona',d:'354-430, Norte da África',i:'Escreveu que o nosso coração vive inquieto até descansar em Deus.',b:'A inquietação não é castigo, é bússola: ela aponta para casa.'},
 {n:'Números',s:'A ordem escondida',e:'Sete dias, doze meses, a Trindade. Os números da fé não são mágica: são padrões que a gente reconhece na própria vida.',
  v:'Ele conta o número das estrelas; chama todas elas pelos seus nomes.',r:'Salmo 147:4',
  l:'Deus conta as estrelas e chama cada uma pelo nome. Existe ordem no universo e existe um nome para cada um, inclusive você, mesmo quando a vida parece uma bagunça.',p:'Tem algum número ou data que marcou a sua história?',
  w:'Kurt Gödel',d:'1906-1978, Áustria e EUA',i:'Provou em 1931 que nenhum sistema de regras, por mais perfeito, consegue provar todas as verdades que contém.',b:'Sempre sobra mistério. Por isso o Codex é aberto: nenhuma explicação fecha Deus numa caixa.'}
];

/* ---------- Devocional de 365 dias ----------
   Enquanto esta lista estiver vazia, o app gira os 12 conceitos acima.
   Cada dia: { titulo, ref (ex.: "PSA 23:1-3"), texto (reflexão), pergunta, conceito (0 a 11) }
   O texto bíblico é buscado sozinho na Bíblia pela referência. */
SDS.DEVOCIONAL = [];

/* ---------- Pensadores ----------
   Hoje: os 12 dos conceitos. Para chegar a 52, acrescente itens em PENSADORES_EXTRA:
   { w:'Nome', d:'datas, lugar', i:'a ideia em linguagem simples', b:'a ponte com a fé', c: número do conceito (0 a 11) } */
SDS.PENSADORES_EXTRA = [];

/* ---------- Teste: Descubra onde você está no Mapa ---------- */
SDS.AREAS = {
 borda:{c:6,t:'Você está no limite',n:'Borda',d:'O copo está cheio até a boca. Você vem dando conta de tudo, mas o corpo e a cabeça estão pedindo socorro. Não é fraqueza: é sinal de que algo precisa mudar antes de quebrar.',
  v:'Minha graça te basta, porque meu poder se aperfeiçoa na fraqueza.',r:'2 Coríntios 12:9',
  s:['Hoje, durma meia hora mais cedo, mesmo que fique coisa por fazer.','Mande para alguém de confiança: "tô cansado, posso te ligar?"','Nada de decisão grande nesta semana. Primeiro respirar, depois decidir.']},
 circulo:{c:4,t:'Você está no piloto automático',n:'Círculo',d:'Acorda, trabalha, resolve, dorme, repete. A rotina te segura, e isso é bom, mas talvez tenha virado gaiola. A vida está rodando, só que sem você perceber.',
  v:'Suas misericórdias não têm fim. Elas são novas a cada manhã; grande é a tua fidelidade.',r:'Lamentações 3:22-23',
  s:['Mude uma coisa pequena hoje: outro caminho, outra música, outro horário.','Faça uma refeição sem celular, agradecendo de verdade.','Pergunte-se à noite: o que hoje foi diferente de ontem?']},
 portal:{c:5,t:'Você está diante de uma porta',n:'Portal',d:'Alguma coisa grande está acontecendo ou para acontecer: emprego, mudança, relação, fé. Dá medo porque, depois de passar, não tem volta. E tudo bem: portas existem para ser atravessadas.',
  v:'Olha que te mando que te esforces e sejas valente: não temas nem desmaies, porque o SENHOR teu Deus será contigo onde quer que fores.',r:'Josué 1:9',
  s:['Escreva numa frase: o que eu ganho e o que eu deixo se atravessar?','Converse com uma pessoa que já passou por algo parecido.','Escolha uma data para decidir, em vez de adiar sem fim.']},
 fratura:{c:3,t:'Você está dividido',n:'Fratura',d:'Uma parte de você quer uma coisa, outra parte quer o contrário. Ficar ou ir, perdoar ou cobrar, insistir ou largar. Isso cansa, mas também mostra que você leva a vida a sério.',
  v:'Se algum de vós tem falta de sabedoria, peça a Deus, que concede generosamente a todos sem repreender, e lhe será dada.',r:'Tiago 1:5',
  s:['Pegue um papel e deixe cada lado falar: "uma parte de mim diz... outra diz..."','Você não precisa decidir hoje. Dê um prazo para a resposta.','Ore pedindo sabedoria, não uma resposta pronta.']},
 sombra:{c:9,t:'Tem algo pedindo luz',n:'Sombra',d:'Uma mágoa, uma raiva, uma inveja ou uma vergonha está agindo por trás das cortinas. Você reage e depois nem entende por quê. O que a gente esconde não some: só cresce no escuro.',
  v:'Examina-me, Deus, e conhece meu coração; prova-me, e conhece meus pensamentos.',r:'Salmo 139:23',
  s:['Escreva o que você sente, sem se julgar. Ninguém vai ler.','Diga em voz baixa: "isso também é meu, mas não manda em mim".','Se pesar demais, procure alguém para conversar: pastor, padre, terapeuta, amigo.']},
 trama:{c:8,t:'Você está carregando os outros',n:'Trama',d:'O problema nem é seu, mas o peso está nas suas costas: família, filhos, trabalho, amigos. Cuidar é bonito, mas ninguém aguenta carregar todo mundo sozinho.',
  v:'Levai as cargas uns dos outros, e assim cumprireis a lei de Cristo.',r:'Gálatas 6:2',
  s:['Liste o que é seu e o que é do outro. Devolva o que não é seu.','Peça ajuda para uma tarefa nesta semana. Pedir também é cuidar.','Reserve meia hora só para você, sem culpa.']}
};
SDS.PERGUNTAS = [
 ['Como foi a sua última semana?',[['Igual às outras: acorda, trabalha, dorme, repete.','circulo'],['Aconteceu ou está para acontecer algo grande.','portal'],['Corrida demais, sem tempo nem para respirar.','borda'],['Fiquei dividido, sem saber o que fazer.','fratura'],['Tive reações que nem eu entendi.','sombra'],['Girou em torno dos problemas dos outros.','trama']]],
 ['Como você tem dormido?',[['Normal, no automático.','circulo'],['Mal, pensando numa mudança que vem aí.','portal'],['Pouco. Acordo já cansado.','borda'],['Fico rolando na cama pesando prós e contras.','fratura'],['Acordo de madrugada lembrando coisas que prefiro esquecer.','sombra'],['Durmo preocupado com alguém.','trama']]],
 ['Se um amigo perguntasse "e aí, tudo bem?", a resposta sincera seria:',[['Tudo na mesma.','circulo'],['Tô num momento de virada.','portal'],['Tô no limite, mas vou levando.','borda'],['Sei lá, tô dividido.','fratura'],['Tô bem... (mas não tô).','sombra'],['Eu tô bem, o problema é lá em casa.','trama']]],
 ['O que mais ocupa a sua cabeça hoje?',[['As contas e a rotina.','circulo'],['Uma mudança: emprego, cidade, relação ou fé.','portal'],['Conseguir dar conta de tudo.','borda'],['Uma escolha entre dois caminhos.','fratura'],['Uma mágoa ou raiva que não conto para ninguém.','sombra'],['Um parente, um filho ou um colega.','trama']]],
 ['Quando o celular vibra, o que você sente?',[['Tédio. Mais do mesmo.','circulo'],['Expectativa: pode ser a notícia.','portal'],['Um aperto no peito: mais uma cobrança.','borda'],['Vontade de não responder.','sombra'],['Medo de ter acontecido algo com alguém.','trama'],['Depende de quem é, fico dividido.','fratura']]],
 ['Qual ditado combina mais com você agora?',[['Em time que está ganhando não se mexe.','circulo'],['Quem não arrisca não petisca.','portal'],['Devagar com o andor que o santo é de barro.','borda'],['Nem tanto ao céu, nem tanto à terra.','fratura'],['Roupa suja se lava em casa.','sombra'],['Uma andorinha só não faz verão.','trama']]],
 ['O que você mais precisa ouvir hoje?',[['Você pode mudar uma coisa pequena.','circulo'],['Pode atravessar, você não vai sozinho.','portal'],['Pode parar e descansar.','borda'],['Você não precisa decidir hoje.','fratura'],['O que você sente não faz de você uma pessoa ruim.','sombra'],['Você não precisa carregar todo mundo.','trama']]]
];

/* ---------- Corpo: jornadas por fase da vida ----------
   [título, frequência, explicação, versículo] */
SDS.FAIXAS = [[13,17,'Juventude','13 a 17 anos'],[18,29,'Começo da vida adulta','18 a 29 anos'],[30,44,'Meio da caminhada','30 a 44 anos'],[45,59,'Maturidade','45 a 59 anos'],[60,130,'Sabedoria','60 anos ou mais']];
SDS.JORNADAS = [
 [['Corpo em movimento','Todo dia','Uma hora por dia de algo que mexe o corpo: bola, bicicleta, dança, brincadeira. Corpo que se mexe aprende melhor e dorme melhor.','Eu te louvarei porque de um jeito assombroso e maravilhoso eu fui feito. Salmo 139:14'],
  ['Celular fora do quarto','Toda noite','Deixe o celular carregando fora do quarto. Sono é quando o corpo cresce e a cabeça se organiza.','Eu deitarei, e dormirei em paz. Salmo 4:8'],
  ['Quem sou eu fora da tela?','10 min','Escreva três coisas que você gosta em você e que nenhuma rede social mostra.','O homem olha o que está diante de seus olhos, mas o SENHOR olha o coração. 1 Samuel 16:7']],
 [['Energia com rumo','3 vezes por semana','Escolha um exercício que dê prazer: futebol, corrida, dança, academia. Força e fôlego agora são reserva para a vida inteira.','Todo aquele que luta, tenha domínio próprio sobre tudo. 1 Coríntios 9:25'],
  ['Meia hora sem tela antes de dormir','Toda noite','Troque o celular por um livro, uma conversa ou uma oração curta. O descanso começa antes de deitar.','Eu deitarei, e dormirei em paz. Salmo 4:8'],
  ['Comer com presença','1 refeição por dia','Uma refeição sem celular, comendo devagar e agradecendo de verdade pelo prato.','O pão nosso de cada dia nos dá hoje. Mateus 6:11']],
 [['Pausa de 5 minutos','A cada 2 horas','Levante, alongue as costas e o pescoço, beba água. Quem cuida de tanta gente precisa cuidar da própria coluna.','Vinde vós à parte a um lugar deserto, e descansai um pouco. Marcos 6:31'],
  ['Caminhada com conversa','2 vezes por semana','Caminhe 20 minutos com filho, cônjuge ou amigo. O corpo se mexe e a relação também.','Dois são melhores do que um. Eclesiastes 4:9'],
  ['Descanso é mandamento','1 vez por semana','Reserve meio dia sem trabalho, sem cobrança e sem culpa. Até Deus descansou no sétimo dia.','Tu te lembrarás do dia do repouso, para santificá-lo. Êxodo 20:8']],
 [['Força que sustenta','2 vezes por semana','Exercícios de força: agachar, subir escada, carregar peso leve. Músculo forte protege osso, coluna e independência.','Os que confiam no SENHOR renovarão as forças. Isaías 40:31'],
  ['Check-up sem medo','1 vez por ano','Marque os exames recomendados para a sua idade. Saber cedo é cuidar do templo, não falta de fé.','Não sabeis vós, que sois o templo de Deus? 1 Coríntios 3:16'],
  ['Pensar no legado','15 min por semana','Escreva o que você quer deixar para quem vem depois: valores, histórias, um jeito de viver.','Ensina-nos a contar nossos dias de tal maneira que alcancemos um coração sábio. Salmo 90:12']],
 [['Passos firmes','Todo dia','Caminhe um pouco todo dia e treine o equilíbrio: ficar num pé só, segurando na pia. Equilíbrio evita quedas e garante liberdade.','Pôs os meus pés sobre uma rocha; ele firmou meus passos. Salmo 40:2'],
  ['Memória viva','1 vez por semana','Conte uma história da família para alguém mais novo. A memória exercitada fica forte, e a história não se perde.','Não me desampares, Deus; enquanto eu não tiver anunciado a força de teu braço a esta geração. Salmo 71:18'],
  ['Mesa cheia','1 vez por semana','Marque um café, um almoço ou uma visita. Solidão também adoece o corpo.','Vede como é bom e agradável que irmãos convivam em união! Salmo 133:1']]
];
SDS.JORNADA_GENERO = {
 Mulher:[['Respeitar os ciclos','Todo mês','Perceba como a sua energia muda ao longo do mês e organize o que der em volta disso, sem culpa nos dias mais lentos.','Para todas as coisas há um tempo determinado. Eclesiastes 3:1'],
  ['Atravessar a menopausa','Nesta fase','A menopausa é um portal: o corpo muda, e não é o fim de nada. Converse com a ginecologista sobre sintomas e cuidados.','Eis que farei uma coisa nova, agora surgirá. Isaías 43:19']],
 Homem:[['Pedir ajuda é força','Sempre','Ir ao médico e falar do que sente não diminui ninguém. Jesus chorou diante do túmulo do amigo.','Jesus chorou. João 11:35'],
  ['Coração e próstata em dia','1 vez por ano','A partir desta fase, converse com o médico sobre exames de coração e próstata. Cuidar cedo é coragem.','Acima de tudo o que se deve guardar, guarda o teu coração. Provérbios 4:23']]
};
/* Metas de referência dos hábitos, por faixa (água em copos, sono em horas, movimento em minutos por dia) */
SDS.METAS = [{agua:8,sono:[8,10],mov:60},{agua:8,sono:[7,9],mov:30},{agua:8,sono:[7,9],mov:30},{agua:8,sono:[7,9],mov:30},{agua:8,sono:[7,8],mov:30}];
SDS.PRATICAS = [
 ['Começar o dia com propósito',7,'2 min · pela manhã','Antes de pegar o celular, diga: "Hoje vou tentar falar a verdade, cuidar de alguém e respeitar o que é sagrado."'],
 ['Caminhada de gratidão',0,'10 min','Caminhe sem fone. Repare no céu, numa árvore, nos seus passos. Agradeça por três coisas que você viu.'],
 ['Tarde sem tela',9,'Meio dia por semana','Desligue o celular por uma tarde. Repare no que aparece por dentro quando a distração para.'],
 ['Plano para os dias pesados',6,'10 min','Escreva o que você costuma fazer quando está no limite, quem te ajuda e o que vai fazer antes de qualquer decisão grande.','borda']
];

/* ---------- Diário: exercícios ---------- */
SDS.EXERCICIOS = {
 fratura:['Quando estou dividido','Fratura',['Hoje estou dividido entre...','Uma parte de mim diz...','Outra parte de mim diz...']],
 circulos:['Quem e o que me segura','Círculo',['Pessoas e hábitos que me fazem bem','Pessoas e hábitos que me cansam','Uma coisa que eu quero fortalecer, mudar ou largar']],
 portais:['Os dias que mudaram minha vida','Portais',['Dias que dividiram minha vida em antes e depois','Quais eu escolhi e quais simplesmente aconteceram?']],
 borda:['Plano para os dias pesados','Borda',['Quando estou no limite, eu costumo...','As pessoas e coisas que me ajudam de verdade são...','Antes de qualquer decisão grande, vou primeiro...']],
 codigo:['Minha bússola em três linhas','Bússola',['Verdade: tenho sido sincero comigo e com os outros?','Cuidado: de quem tenho cuidado, e quem tenho esquecido?','Respeito ao sagrado: que espaço Deus tem tido no meu dia?','A pessoa que eu quero me tornar']],
 trama:['Minha família e minha história','Trama',['O que herdei da minha família e quero continuar','O que herdei e quero que pare em mim','Onde posso ser mais verdadeiro ou mais cuidadoso esta semana']],
 carta:['Carta para a parte de mim que sofre','Sombra',['Para a parte de mim que está sofrendo agora,']],
 linhas:['Como quero ser lembrado','Retorno',['Se um dia contassem minha vida em poucas frases, eu queria que dissessem...','Um passo pequeno nessa direção esta semana']],
 numeros:['Números e datas da minha vida','Números',['Datas e números que marcaram minha história, e o que eles significam']],
 livre:['Escrita livre','Diário',['O que está no meu coração hoje']]
};

/* ---------- Planos de leitura ----------
   dias: [referência, título do dia, pergunta para pensar] */
SDS.PLANOS = [
 {id:'ansiedade',titulo:'Quando a ansiedade aperta',dias:[
  ['PHP 4:6-7','Entregar em vez de remoer','O que você pode entregar a Deus hoje, em vez de ficar remoendo?'],
  ['MAT 6:25-34','Um dia de cada vez','Qual preocupação é de amanhã e pode esperar?'],
  ['PSA 23:1-6','O pastor que conduz','Em que parte do caminho você precisa ser conduzido agora?'],
  ['1KI 19:1-8','Comer, dormir, recomeçar','Seu corpo está pedindo o quê: comida, sono ou descanso?'],
  ['MRK 4:35-41','Jesus no barco','Qual tempestade parece maior do que é?'],
  ['ISA 41:10','Não temas','Quem está segurando a sua mão hoje?'],
  ['1PE 5:6-7','Lançar a ansiedade','Escreva numa frase o peso que você vai lançar hoje.']]},
 {id:'recomeco',titulo:'Recomeçar',dias:[
  ['LAM 3:21-26','Novas a cada manhã','O que hoje pode ser diferente de ontem?'],
  ['LUK 15:11-24','O filho que voltou','De onde você precisa voltar?'],
  ['JHN 21:15-19','Pedro depois da queda','Que nova chance você está recebendo?'],
  ['ISA 43:18-19','Coisa nova','O que você precisa parar de olhar para trás?'],
  ['PHP 3:12-14','Prosseguir para o alvo','Qual é o próximo passo pequeno?'],
  ['RUT 1:16-22','Rute e o recomeço','Quem caminha com você neste recomeço?'],
  ['2CO 5:17','Nova criatura','Que parte de você está nascendo de novo?']]},
 {id:'luto',titulo:'Luto e saudade',dias:[
  ['JHN 11:32-36','Jesus chorou','Você se permite chorar?'],
  ['PSA 34:18','Perto dos quebrantados','Onde dói mais hoje?'],
  ['ECC 3:1-8','Tempo de chorar','Que tempo você está vivendo agora?'],
  ['MAT 5:4','Bem-aventurados os que choram','Que consolo você recebeu sem esperar?'],
  ['ROM 8:38-39','Nada nos separa','Que lembrança boa você quer guardar?'],
  ['REV 21:3-5','Toda lágrima enxugada','Que esperança fica de pé em você?'],
  ['1TH 4:13-14','Esperança no luto','Com quem você pode falar sobre essa saudade?']]}
];

/* ============================================================
   ABERTURA, VERSÕES E CAMADAS
   Versão pela idade: infantil (6 a 12), jovem (13 a 17), adulto (18+).
   Camada pelo conhecimento: neófito, acólito, sábio.
   ============================================================ */
SDS.VERSOES = {
 infantil:{nome:'Infantil',min:6,max:12,desc:'Histórias, atividades e curiosidades para crianças, de preferência com um adulto por perto.'},
 jovem:{nome:'Jovem',min:13,max:17,desc:'O caminho completo do Codex, com práticas pensadas para a juventude.'},
 adulto:{nome:'Adulto',min:18,max:130,desc:'O caminho completo do Codex: palavra, pensadores, corpo e diário.'}
};
/* Tradição que a pessoa segue (pergunta da abertura) e como chamar os seus livros */
SDS.FES = [['catolico','Católica','a Bíblia'],['protestante','Evangélica ou protestante','a Bíblia'],['judaismo','Judaica','a Torá'],['isla','Islâmica','o Alcorão'],['hinduismo','Hindu','a Bhagavad Gita ou outros textos sagrados'],['budismo','Budista','os sutras e o Dhammapada'],['taoismo','Taoista','o Tao Te Ching'],['espiritismo','Espírita','as obras de Allan Kardec'],['outra','Outra tradição','os textos sagrados da sua tradição'],['nenhuma','Nenhuma, ou estou buscando','textos espirituais ou filosóficos']];
SDS.CAMADAS = [
 {id:'neofito',nome:'Neófito',desc:'Para quem está começando. O essencial, em linguagem simples.'},
 {id:'acolito',nome:'Acólito',desc:'Para quem já caminha. Cada dia ganha um "Ir mais fundo" com o pensamento do Open Codex.'},
 {id:'sabio',nome:'Sábio',desc:'Para quem estuda. Além do aprofundamento, vêm as conexões com filosofia, matemática e teologia, e as fontes para ler.'}
];
/* Perguntas da abertura. Cada opção: [texto, pontos de 0 a 2] */
SDS.ABERTURA = {
 adulto:[
  ['Com que frequência você lê {LIVRO}?',[['Quase nunca',0],['De vez em quando',1],['Leio e estudo com frequência',2]]],
  ['Filosofia, para você, é...',[['Um assunto que nunca estudei',0],['Já li alguns autores',1],['Algo que estudo e discuto',2]]],
  ['Você conhece o Open Codex e ideias como o Zero, a Fratura e os Portais?',[['Nunca ouvi falar',0],['Conheço um pouco',1],['Conheço bem',2]]],
  ['Quem escreveu "penso, logo existo"?',[['Platão',0],['René Descartes',2],['Aristóteles',0],['Não sei',0]]],
  ['Qual destes é um número primo?',[['9',0],['15',0],['13',2],['Não sei',0]]],
  ['Qual tradição tem o Tao Te Ching como livro central?',[['Hinduísmo',0],['Taoísmo',2],['Budismo',0],['Não sei',0]]]
 ],
 infantil:[
  ['Você já ouviu histórias sagradas, como as da Bíblia ou de outras religiões?',[['Ainda não',0],['Algumas',1],['Muitas!',2]]],
  ['Você gosta de fazer perguntas difíceis, tipo "de onde veio tudo?"',[['Não muito',0],['Às vezes',1],['Adoro!',2]]],
  ['Você gosta de desafios de matemática?',[['Não muito',0],['Um pouco',1],['Muito!',2]]]
 ]
};

/* Ir mais fundo: a = Acólito (pensamento do Open Codex); s = Sábio (conexões); f = fontes para estudar */
SDS.APROFUNDAR = [
 {a:'No Open Codex, o Zero não é ausência: é potencial contido, a quietude que existia antes de qualquer começo. Toda teologia, filosofia e lei científica é escrita depois desse ponto. A pergunta do acólito é: o que em mim ainda está dobrado, esperando para se desdobrar?',
  s:'A tradição mística deu muitos nomes a esse fundo: Ein Sof na Cabala, a via negativa de Dionísio Areopagita, que só diz de Deus o que Ele não é. Na matemática, o zero de Brahmagupta torna possível a escrita por posição: o vazio é o que dá valor ao lugar.',
  f:'Open Codex, cap. I · Gênesis 1:1-2 · Pseudo-Dionísio, Teologia Mística · Brahmagupta, Brāhmasphuṭasiddhānta (628)'},
 {a:'Para o Codex, o Um é o primeiro fato: algo existe em vez de nada. Antes de qualquer papel social, há o espanto de ser. É desse espanto que nasce a reverência.',
  s:'Parmênides afirmou que o ser é e o não-ser não é. Plotino, nas Enéadas, descreve o Uno além do próprio ser, de onde tudo procede e para onde tudo retorna. Tomás de Aquino lê Êxodo 3:14 como o nome mais próprio de Deus: aquele cuja essência é existir.',
  f:'Open Codex, cap. I · Êxodo 3:14 · Plotino, Enéadas VI.9 · Tomás de Aquino, Suma Teológica I, q.13, a.11'},
 {a:'O Codex chama de Eco a primeira vibração: antes da luz, há contraste e ritmo, "mais aqui, menos ali". Você também é feito de ecos: batimento, respiração, ciclos de humor. Cuidar dos seus ritmos é trabalhar com algo muito antigo.',
  s:'Pitágoras falou da música das esferas, e Kepler, em Harmonices Mundi (1619), procurou razões musicais nas órbitas dos planetas. Na física, toda onda é diferença no tempo, e informação é diferença que pode ser lida. Em João 1:1, Logos é palavra, razão e proporção ao mesmo tempo.',
  f:'Open Codex, cap. II · João 1:1-5 · Kepler, Harmonices Mundi (1619) · Boécio, De institutione musica'},
 {a:'Para o Codex, sem fratura não haveria "você": a primeira linha separa dentro e fora, eu e não-eu. A questão não é se você está dividido, mas o que faz com a fratura que você é. Fratura que respira vira relação; fratura sem ar vira fragmentação.',
  s:'Descartes separa a coisa pensante da coisa extensa nas Meditações (1641). Paulo, em Romanos 7, descreve a divisão interior séculos antes da psicologia. Hoje, a terapia dos sistemas familiares internos, de Richard Schwartz, trata a mente como uma pequena sociedade de partes.',
  f:'Open Codex, cap. III · Gênesis 1:4 · Romanos 7:14-25 · Descartes, Meditações (1641)'},
 {a:'O círculo é o que contém a fratura: centro, raio e limite. Seu "eu" ao longo do tempo é um círculo interior; família, igreja e cultura são círculos de fora. Um bom círculo é firme o bastante para não se desfazer e flexível o bastante para deixar a vida entrar.',
  s:'Arquimedes, em A medida do círculo, cerca o π entre 3 10/71 e 3 1/7 pelo método da exaustão. Nicolau de Cusa usou o círculo infinito como imagem de Deus. O Codex propõe um teste para círculos coletivos: aqui é possível dizer a verdade, mudar e ir embora sem ser tratado como traidor?',
  f:'Open Codex, cap. IV · Isaías 40:22 · Arquimedes, A medida do círculo · Nicolau de Cusa, A douta ignorância (1440)'},
 {a:'O Codex distingue portais dados (que acontecem), escolhidos (que você atravessa) e revelados (que você finalmente enxerga). Um portal primo não se divide em partes menores: é um antes e um depois. Cuidado com portais falsos, vendidos por quem diz ser dono da porta.',
  s:'Euclides prova que os primos são infinitos (Elementos IX.20). O Teorema Fundamental da Aritmética diz que todo número inteiro se escreve de um só jeito como produto de primos, como uma vida feita de seus portais. Na Bíblia, o Mar Vermelho e o Jordão são limiares que criam um povo novo.',
  f:'Open Codex, cap. V · Mateus 7:13-14 · Êxodo 14 · Josué 3 · Euclides, Elementos IX.20'},
 {a:'Borda é o limite da capacidade, e é diferente do portal: no portal você atravessa, na borda você fica. O Codex alerta para dois enganos: fugir de todo desconforto e romantizar o colapso. Na borda, nada de decisões que não têm volta: primeiro descanso, presença e ajuda.',
  s:'Pascal, nos Pensamentos, coloca o ser humano entre dois infinitos. Elias, debaixo do zimbro (1 Reis 19), recebe pão e sono antes de qualquer revelação. O psiquiatra Daniel Siegel chama de "janela de tolerância" a faixa em que conseguimos sentir sem desabar.',
  f:'Open Codex, cap. VI · 2 Coríntios 12:7-10 · 1 Reis 19:1-8 · Pascal, Pensamentos'},
 {a:'O Codex propõe três eixos: verdade ou negação, cuidado ou exploração, reverência ou desprezo. Orientação não é perfeição: é a direção em que você se corrige ao longo do tempo. Compare o código que você diz ter com o que você realmente vive.',
  s:'Miqueias 6:8 resume a ética dos profetas em três movimentos. Aristóteles define virtude como hábito, não como ato isolado. O Codex aponta três desvios: o cinismo (verdade sem cuidado), o fanatismo (reverência sem verdade) e a dormência (a bússola desligada).',
  f:'Open Codex, cap. VII · Miqueias 6:8 · Aristóteles, Ética a Nicômaco II · Kant, Crítica da razão prática (conclusão)'},
 {a:'Você é um fio entre fios: verticais (ancestrais, linhagens) e horizontais (pares, sistemas). Ninguém é culpado pelo que não escolheu, mas responde pelo que faz com o que recebeu. Tanto a cura quanto o dano viajam pela trama.',
  s:'Buber, em Eu e Tu (1923), distingue o encontro Eu-Tu do uso Eu-Isso. Paulo descreve a comunidade como um corpo de muitos membros. A teoria de sistemas e a imagem budista da rede de Indra falam da mesma interdependência.',
  f:'Open Codex, cap. VIII · Eclesiastes 4:9-12 · 1 Coríntios 12:12-27 · Buber, Eu e Tu (1923)'},
 {a:'Para o Codex, o sofrimento não é desperdício nem é sagrado por si só: é material perigoso. Sombra é tudo o que você se recusa a ver como seu. O caminho tem quatro movimentos: ver, conter, integrar e soltar o que não é seu.',
  s:'Jung desenvolve a ideia de sombra em Aion (1951). Romanos 7 talvez seja a primeira descrição da sombra em primeira pessoa. O Codex separa a dor limpa, que pertence ao fato, da dor em laço, que é a história que contamos por cima dele.',
  f:'Open Codex, cap. IX · Salmo 139 · Romanos 7:19 · Jung, Aion (1951)'},
 {a:'A morte é o último portal primo. O Codex rejeita tanto a negação quanto a obsessão e propõe fazer companhia à própria finitude. O que certamente continua: a matéria, a trama e a história. O que talvez continue, cada tradição imagina de um jeito, e o Codex nunca usa o mistério como ameaça.',
  s:'Agostinho, no livro XI das Confissões, pensa o tempo como distensão da alma. Eclesiastes fala do pó que volta à terra e do espírito que volta a Deus. Ernest Becker, em A negação da morte, mostra culturas inteiras se organizando para não olhar para ela.',
  f:'Open Codex, cap. X · Eclesiastes 12:1-7 · Agostinho, Confissões XI · Ernest Becker, A negação da morte (1973)'},
 {a:'Para o Codex, números são lentes, não algemas: 1 é existência, 2 é fratura, 3 é relação, 4 é estrutura, 7 é transformação, 12 é completude organizada e 13 é o passo além. Os primos são movimentos indivisíveis. Use os números para enxergar padrões, nunca para prever ou controlar.',
  s:'Gödel (1931) provou que todo sistema formal consistente que contém a aritmética tem verdades que não consegue provar: nenhum mapa se fecha sobre si. Sabedoria 11:20 diz que Deus dispôs tudo com medida, número e peso.',
  f:'Open Codex, cap. XI · Sabedoria 11:20 · Salmo 147:4 · Kurt Gödel, Sobre proposições formalmente indecidíveis (1931)'}
];

/* ---------- Versão infantil ----------
   Para cada conceito: t título · h história · v/r versículo · p pergunta para conversar em família
   at atividade · sab curiosidade (Acólito) · des desafio (Sábio) */
SDS.INFANTIL = {
 conceitos:[
  {t:'Antes de tudo',h:'Antes de existir o mundo, não tinha céu, nem mar, nem bichos. Mas Deus já estava lá, cheio de ideias. Uma folha em branco também parece vazia, mas pode virar o desenho mais lindo!',v:'No princípio criou Deus os céus e a terra.',r:'Gênesis 1:1',p:'Se você pudesse criar uma coisa nova no mundo, o que seria?',at:'Pegue uma folha em branco e desenhe o que você imaginar.',sab:'O número zero foi inventado na Índia há mais de mil anos. Antes dele, ninguém conseguia escrever o 10 ou o 100 do jeito que a gente escreve!',des:'Quantos zeros tem o número mil?'},
  {t:'Você é único',h:'No mundo inteiro não existe ninguém igual a você. Nem a sua impressão digital é igual à de outra pessoa! Deus já te conhecia antes mesmo de você nascer.',v:'Antes que te formasse no ventre eu te conheci.',r:'Jeremias 1:5',p:'O que você tem de especial?',at:'Pinte a ponta do dedão com caneta e carimbe num papel: essa marca é só sua.',sab:'Cada pessoa tem uma impressão digital diferente. Até os gêmeos idênticos!',des:'Qual número, quando você multiplica por qualquer outro, deixa o outro do mesmo jeito?'},
  {t:'Tudo faz música',h:'Seu coração faz tum-tum, a chuva faz plic-ploc, os passarinhos cantam. O mundo inteiro é cheio de sons, como uma grande música para Deus.',v:'Tudo quanto tem fôlego, louve ao SENHOR! Aleluia!',r:'Salmo 150:6',p:'Qual é o som que você mais gosta?',at:'Feche os olhos por um minuto e conte quantos sons diferentes você escuta.',sab:'Pitágoras, um sábio da Grécia antiga, descobriu que a música tem matemática: uma corda pela metade toca a mesma nota, só que mais fininha.',des:'Ponha a mão no peito: quantas batidas o seu coração dá em 10 segundos?'},
  {t:'Quando a gente sente duas coisas',h:'Às vezes a gente quer brincar e também quer ficar quietinho. Ou fica bravo com quem a gente ama. Sentir coisas diferentes ao mesmo tempo é normal. O importante é não machucar ninguém.',v:'Quando irardes, não pequeis; o sol não se ponha sobre a vossa ira.',r:'Efésios 4:26',p:'Teve um momento hoje em que você ficou bravo? O que você fez?',at:'Desenhe duas carinhas: uma de como você estava de manhã e outra de agora.',sab:'Temos muitas emoções: alegria, tristeza, raiva, medo, nojo. Todas ajudam a gente de algum jeito.',des:'Consegue fazer cara de alegria e de medo ao mesmo tempo? Tente no espelho!'},
  {t:'Quem cuida de mim',h:'Família, amigos, professores, a igreja: são as pessoas que formam um círculo de cuidado em volta de você. Quando você tem medo, é para elas que você corre.',v:'O amigo ama em todo tempo, e o irmão nasce para ajudar na angústia.',r:'Provérbios 17:17',p:'Quem são as pessoas do seu círculo?',at:'Desenhe um círculo grande e escreva dentro o nome das pessoas que cuidam de você.',sab:'Arquimedes descobriu que a volta de qualquer círculo é um pouco mais de 3 vezes a sua largura. Esse número se chama pi.',des:'Com um barbante, meça a volta de um copo. Quantas vezes a largura do copo cabe nela?'},
  {t:'Coragem para começar',h:'Primeiro dia de aula, aprender a andar de bicicleta, mudar de casa. Coisas novas dão um friozinho na barriga. Deus promete ir junto em cada porta nova.',v:'Não temas nem desmaies, porque o SENHOR teu Deus será contigo onde quer que fores.',r:'Josué 1:9',p:'Qual coisa nova você tem vontade (ou medo) de fazer?',at:'Desenhe uma porta e, do outro lado, o que você quer encontrar.',sab:'Números primos são números especiais: só dá para dividir por 1 e por eles mesmos. O 2, o 3, o 5 e o 7 são primos.',des:'O 11 é primo? E o 12?'},
  {t:'Quando estou cansado',h:'Tem dia que a gente fica muito cansado, com sono ou chateado. Até Jesus descansava! Quando estiver assim, pare, respire fundo e peça um abraço.',v:'Vinde a mim todos vós que estais cansados e sobrecarregados, e eu vos farei descansar.',r:'Mateus 11:28',p:'O que te ajuda quando você está cansado?',at:'Faça a respiração do balão: encha a barriga de ar contando até 4 e solte devagar contando até 6.',sab:'Crianças precisam dormir de 9 a 12 horas por noite para crescer e aprender bem.',des:'Quantas horas você dormiu esta noite?'},
  {t:'Fazer o que é certo',h:'Uma bússola mostra o caminho. A nossa bússola é simples: falar a verdade, cuidar dos outros e respeitar a Deus. Jesus ensinou: trate os outros como você gostaria de ser tratado.',v:'Tudo o que quiserdes que os outros vos façam, fazei-lhes vós também assim.',r:'Mateus 7:12',p:'Como você gostaria que te tratassem hoje? Você tratou alguém assim?',at:'Faça uma boa ação secreta hoje: ajude alguém sem contar para ninguém.',sab:'A agulha da bússola aponta sempre para o norte por causa do ímã gigante que é a Terra.',des:'De que lado o sol nasce?'},
  {t:'Todos ligados',h:'Somos como os fios de uma rede: o que eu faço chega no outro. Quando um amigo está triste, a gente ajuda a carregar a tristeza dele.',v:'Levai as cargas uns dos outros, e assim cumprireis a lei de Cristo.',r:'Gálatas 6:2',p:'Quem você pode ajudar esta semana?',at:'Pegue três barbantes e faça uma trança. Viu como juntos ficam mais fortes?',sab:'Uma trança de três fios aguenta muito mais peso do que três fios soltos.',des:'Consegue fazer uma trança com quatro fios?'},
  {t:'Medo do escuro',h:'Todo mundo tem medo de alguma coisa: do escuro, de errar, de ficar sozinho. Ter medo não é feio. A Bíblia ensina a contar para Deus o que nos assusta, e também para um adulto de confiança.',v:'No dia em que eu tiver medo, eu confiarei em ti.',r:'Salmo 56:3',p:'Do que você tem medo? Já contou para alguém?',at:'Brinque de fazer sombras com uma lanterna na parede: o escuro fica menos assustador quando a gente acende a luz.',sab:'A sombra aparece quando alguma coisa fica na frente da luz. Sem luz, não existe sombra!',des:'Por que a sua sombra fica comprida no fim da tarde?'},
  {t:'Para onde vamos',h:'Às vezes alguém que a gente ama morre, até um bichinho de estimação. Dá muita saudade. Jesus prometeu que na casa do Pai tem lugar para todos.',v:'Na casa de meu Pai há muitas moradas; vou para vos preparar lugar.',r:'João 14:2',p:'De quem você sente saudade?',at:'Desenhe uma lembrança feliz com alguém de quem você sente falta.',sab:'As folhas que caem das árvores viram adubo e ajudam novas plantas a nascer.',des:'Pergunte a alguém da família: qual é a lembrança mais bonita que ele tem?'},
  {t:'Deus conta as estrelas',h:'Você já tentou contar as estrelas? São tantas que ninguém consegue! Mas a Bíblia diz que Deus conhece cada uma pelo nome. E conhece você também.',v:'Ele conta o número das estrelas; chama todas elas pelos seus nomes.',r:'Salmo 147:4',p:'Qual é o seu número preferido? Por quê?',at:'À noite, olhe para o céu e tente contar as estrelas de um pedacinho dele.',sab:'Só na nossa galáxia, a Via Láctea, existem centenas de bilhões de estrelas.',des:'Quantos dias tem uma semana? E quantas semanas tem um ano?'}
 ],
 /* Como você está hoje? [sentimento, palavra, versículo, referência] */
 humores:[
  ['Feliz','Que bom! Agradeça a Deus por uma coisa boa de hoje e conte para alguém.','Este é o dia em que o SENHOR agiu; alegremos e enchamos de alegria nele.','Salmo 118:24'],
  ['Triste','Tudo bem ficar triste. Conte para alguém da sua família o que aconteceu e peça um abraço.','Benditos são os que choram, porque eles serão consolados.','Mateus 5:4'],
  ['Bravo','Respire fundo três vezes antes de falar. Depois, conte o que te deixou bravo, sem gritar.','Quando irardes, não pequeis; o sol não se ponha sobre a vossa ira.','Efésios 4:26'],
  ['Com medo','Deus está com você. Conte o seu medo para um adulto de confiança: medo dividido fica menor.','Não temas, porque eu estou contigo.','Isaías 41:10'],
  ['Cansado','Seu corpo está pedindo descanso. Que tal deitar um pouco, beber água ou dormir mais cedo hoje?','Eu deitarei, e dormirei em paz; porque só tu, SENHOR, me fazes descansar seguro.','Salmo 4:8'],
  ['Com saudade','Saudade é o amor que ficou. Desenhe ou escreva sobre quem você sente falta.','Na casa de meu Pai há muitas moradas.','João 14:2']
 ],
 jornada:[
  ['Brincar de verdade','Todo dia','Uma hora por dia correndo, pulando, dançando ou jogando bola. Brincar é o exercício das crianças!','Jesus crescia em sabedoria, em estatura, e em graça. Lucas 2:52'],
  ['Dormir cedo','Toda noite','Desligue as telas antes de dormir e durma de 9 a 12 horas. É dormindo que o corpo cresce.','Eu deitarei, e dormirei em paz. Salmo 4:8'],
  ['Água e frutas','Todo dia','Beba água várias vezes ao dia e coma frutas e verduras coloridas. Seu corpo é um presente de Deus.','Eu te louvarei porque de um jeito assombroso e maravilhoso eu fui feito. Salmo 139:14'],
  ['Oração antes de dormir','Toda noite','Agradeça por três coisas do dia e peça por alguém que você ama.','Deixai vir as crianças a mim, e não as impeçais. Marcos 10:14']
 ],
 metas:{agua:6,sono:[9,12],mov:60},
 caderno:{
  gratidao:['Hoje eu agradeço','Gratidão',['Hoje eu agradeço a Deus por...']],
  legal:['Uma coisa legal de hoje','Alegria',['Uma coisa legal que aconteceu hoje foi...']],
  dificil:['Uma coisa difícil','Coragem',['Uma coisa difícil de hoje foi...','Quem pode me ajudar com isso?']],
  oracao:['Minha oração','Oração',['Querido Deus,']],
  desenho:['Sobre o meu desenho','Imaginação',['Hoje eu desenhei...']]
 },
 /* Histórias da Bíblia para ler com um adulto: [título, capítulo] */
 historias:[['A criação do mundo','GEN 1'],['A arca de Noé','GEN 7'],['José e seus irmãos','GEN 37'],['O bebê Moisés no rio','EXO 2'],['O mar que se abriu','EXO 14'],['Davi e Golias','1SA 17'],['Daniel e os leões','DAN 6'],['Jonas e o grande peixe','JON 1'],['O nascimento de Jesus','LUK 2'],['Jesus acalma a tempestade','MRK 4'],['O bom samaritano','LUK 10'],['Zaqueu sobe na árvore','LUK 19']]
};

/* ============================================================
   VERSÃO INFANTIL: SABER (dicionário, crenças, ritos, festas),
   PRÁTICAS (jornadas longas) e PONTOS E MEDALHAS
   Textos em rascunho para revisão da SDS.
   ============================================================ */

/* Dicionário da fé: [palavra, explicação] */
SDS.INFANTIL.dicionario = [
 ['Aleluia','Palavra hebraica que quer dizer "louvem a Deus!". É um grito de alegria.'],
 ['Altar','Mesa especial onde se fazem orações e ofertas a Deus. Nas igrejas, costuma ficar na frente, num lugar de destaque.'],
 ['Amém','Quer dizer "assim seja" ou "é verdade". A gente fala no fim da oração para concordar de coração.'],
 ['Anjo','Mensageiro de Deus. Na Bíblia, os anjos levam recados, como o anjo Gabriel, que falou com Maria.'],
 ['Apóstolo','Quer dizer "enviado". Eram os amigos de Jesus que ele mandou contar a boa notícia para o mundo.'],
 ['Arca','Na Bíblia há duas arcas famosas: o barco gigante de Noé e a caixa sagrada onde ficavam as tábuas dos Dez Mandamentos.'],
 ['Batismo','Rito com água que mostra que a pessoa faz parte da família de Deus. Jesus foi batizado no rio Jordão.'],
 ['Bênção','Uma palavra boa que pede o cuidado de Deus para alguém. Abençoar é desejar o bem em nome de Deus.'],
 ['Bíblia','Quer dizer "livros". É uma biblioteca inteira: 66 livros nas Bíblias evangélicas e 73 nas católicas, escritos ao longo de muitos séculos.'],
 ['Codex','O mapa de ideias da Sociedade do Divino Saber, com 12 conceitos, do Zero aos Números.'],
 ['Compaixão','Sentir a dor do outro e querer ajudar. Jesus sentia compaixão das pessoas tristes e doentes.'],
 ['Comunhão','Estar unido: com Deus e com os irmãos. Também é outro nome da Santa Ceia.'],
 ['Discípulo','Aluno que segue um mestre. Os discípulos de Jesus aprendiam andando com ele todos os dias.'],
 ['Disciplina','Vem da mesma palavra que discípulo. É treinar um pouquinho todo dia para ficar mais forte por dentro e por fora.'],
 ['Evangelho','Quer dizer "boa notícia". São os quatro livros que contam a vida de Jesus: Mateus, Marcos, Lucas e João.'],
 ['Fé','Confiar em Deus mesmo sem ver, como a gente confia que o sol vai nascer amanhã.'],
 ['Graça','Um presente de Deus que a gente não precisa merecer. É amor de graça!'],
 ['Hosana','Quer dizer "salva, por favor!". O povo gritou "Hosana!" quando Jesus entrou em Jerusalém.'],
 ['Igreja','Não é só o prédio: é o povo que segue Jesus, reunido para orar, aprender e ajudar.'],
 ['Jejum','Ficar um tempo sem alguma coisa para lembrar de Deus. Crianças fazem jejuns pequenos, como ficar sem tela, sempre com a ajuda dos pais.'],
 ['Louvor','Cantar e falar coisas boas sobre Deus.'],
 ['Meditação','Ficar em silêncio, prestando atenção na respiração ou numa palavra de Deus, para acalmar o coração.'],
 ['Messias','Quer dizer "ungido", o escolhido de Deus. Em grego, a mesma palavra é "Cristo".'],
 ['Milagre','Algo maravilhoso que Deus faz e que a gente não consegue explicar, como Jesus acalmando a tempestade.'],
 ['Oração','Conversar com Deus. Pode ser em voz alta, baixinho ou só no pensamento.'],
 ['Parábola','Historinha que Jesus contava para ensinar uma verdade, como a do bom samaritano.'],
 ['Pecado','Quando a gente escolhe o mal ou se afasta do amor de Deus. A boa notícia é que existe perdão.'],
 ['Perdão','Deixar de cobrar o mal que alguém fez. Deus perdoa a gente, e a gente aprende a perdoar.'],
 ['Profeta','Pessoa que fala em nome de Deus, como Isaías, Jeremias e Jonas.'],
 ['Ressurreição','Voltar à vida. A Bíblia conta que Jesus ressuscitou no terceiro dia.'],
 ['Rito','Um jeito especial e combinado de celebrar algo importante, como o batismo ou a Santa Ceia.'],
 ['Salmo','Música-oração. O livro dos Salmos tem 150, e muitos foram escritos pelo rei Davi.'],
 ['Shalom','Palavra hebraica que quer dizer paz completa: paz com Deus, com os outros e com a gente mesmo.'],
 ['Templo','Casa de oração. Em Jerusalém havia um templo famoso. A Bíblia diz que o nosso corpo também é templo de Deus.'],
 ['Trindade','Deus é um só, em três pessoas: Pai, Filho e Espírito Santo. É um mistério tão grande que até os adultos continuam aprendendo sobre ele.'],
 ['Versículo','Um pedacinho numerado da Bíblia. "João 3:16" quer dizer: livro de João, capítulo 3, versículo 16.']
];

/* O que cremos: [título, explicação, versículo, referência] */
SDS.INFANTIL.cremos = [
 ['Deus criou tudo','Tudo o que existe, das estrelas às formigas, foi criado por Deus com carinho.','No princípio criou Deus os céus e a terra.','Gênesis 1:1'],
 ['Deus é amor','Deus não só ama: Ele é o próprio amor. Por isso, quem ama está perto de Deus.','Deus é amor.','1 João 4:8'],
 ['Um só Deus em três pessoas','Pai, Filho e Espírito Santo: um só Deus. É a Trindade, um mistério bonito.','Batizando-os em nome do Pai, do Filho, e do Espírito Santo.','Mateus 28:19'],
 ['Jesus é o Filho de Deus','Deus amou tanto o mundo que mandou Jesus para viver entre nós e nos mostrar o caminho.','Porque Deus amou ao mundo de tal maneira, que deu o seu Filho unigênito.','João 3:16'],
 ['Jesus venceu a morte','Jesus morreu na cruz, mas no terceiro dia ressuscitou. Por isso a Páscoa é a festa da vida.','Ele não está aqui, mas já ressuscitou.','Lucas 24:6'],
 ['O Espírito Santo está conosco','Jesus prometeu que o Espírito Santo ficaria sempre perto da gente, consolando e ensinando.','Ele vos dará outro Consolador, para que fique sempre convosco.','João 14:16'],
 ['Cada pessoa tem valor','Todo ser humano foi feito à imagem de Deus. Por isso ninguém vale menos que ninguém.','E criou Deus o ser humano à sua imagem.','Gênesis 1:27'],
 ['Amar a Deus e ao próximo','Jesus ensinou que o mandamento mais importante é amar a Deus e amar os outros como a gente mesmo.','Amarás o teu próximo como a ti mesmo.','Mateus 22:39'],
 ['Deus perdoa','Quando erramos e pedimos perdão, Deus perdoa. E nos ensina a perdoar também.','Perdoando-vos uns aos outros, como também Deus vos perdoou em Cristo.','Efésios 4:32'],
 ['A Palavra ilumina o caminho','A Bíblia é como uma lanterna que ajuda a gente a enxergar o caminho certo.','Tua palavra é lâmpada para meus pés e luz para meu caminho.','Salmo 119:105']
];

/* Ritos: [nome, o que é, como acontece, versículo, referência] */
SDS.INFANTIL.ritos = [
 ['Batismo','Mostra que a pessoa faz parte da família de Deus.','Com água: algumas igrejas jogam um pouquinho de água na cabeça, outras mergulham a pessoa. A água lembra limpeza e vida nova.','E tendo Jesus sido batizado, subiu logo da água.','Mateus 3:16'],
 ['Santa Ceia','Lembra a última refeição de Jesus com os amigos. Também se chama Eucaristia ou Comunhão.','Os irmãos partilham pão e vinho (ou suco de uva), lembrando o amor de Jesus.','Fazei isto em memória de mim.','Lucas 22:19'],
 ['Pai Nosso','A oração que o próprio Jesus ensinou. É rezada no mundo inteiro, em todas as línguas.','Pode ser rezada sozinho ou junto, em casa, na igreja ou antes de dormir.','Pai nosso, que estás nos céus, santificado seja o teu nome.','Mateus 6:9'],
 ['Bênção das crianças','Os pais e a comunidade pedem a Deus que cuide da criança.','Alguém coloca a mão sobre a cabeça da criança e faz uma oração.','Então, tomando-as entre seus braços, e pondo as mãos sobre elas, ele as abençoou.','Marcos 10:16'],
 ['Culto ou missa','O encontro da comunidade para louvar, orar e ouvir a Palavra.','Tem música, leitura da Bíblia, oração e, às vezes, a Santa Ceia.','Não abandonando a nossa reunião.','Hebreus 10:25'],
 ['Casamento','Duas pessoas prometem diante de Deus cuidar uma da outra por toda a vida.','Os noivos fazem promessas, trocam alianças e recebem uma bênção.','E serão uma só carne.','Gênesis 2:24'],
 ['Despedida','Quando alguém morre, a comunidade se reúne para agradecer pela vida da pessoa e consolar a família.','Há orações, músicas e lembranças. Pode chorar: Jesus também chorou.','Eu sou a ressurreição, e a vida.','João 11:25']
];

/* Festas e tradições: [nome, quando, o que se celebra, versículo, referência] */
SDS.INFANTIL.festas = [
 ['Advento','As quatro semanas antes do Natal','Tempo de esperar e preparar o coração para o nascimento de Jesus. Muitas famílias acendem uma vela por semana.','Porque um menino nos nasceu, um filho nos foi dado.','Isaías 9:6'],
 ['Natal','25 de dezembro','O nascimento de Jesus em Belém, numa manjedoura. É a festa de Deus que veio morar com a gente.','Hoje na cidade de Davi vos nasceu o Salvador.','Lucas 2:11'],
 ['Dia de Reis','6 de janeiro','A visita dos magos que seguiram uma estrela e levaram ouro, incenso e mirra ao menino Jesus.','Ofereceram-lhe presentes: ouro, incenso, e mirra.','Mateus 2:11'],
 ['Quaresma','Os 40 dias antes da Páscoa','Tempo de silêncio, oração e pequenos jejuns, lembrando os 40 dias de Jesus no deserto.','E depois de jejuar quarenta dias e quarenta noites, teve fome.','Mateus 4:2'],
 ['Domingo de Ramos','O domingo antes da Páscoa','Jesus entra em Jerusalém montado num jumentinho, e o povo o recebe com ramos e gritos de Hosana!','Hosana ao Filho de Davi!','Mateus 21:9'],
 ['Páscoa','Entre março e abril','A festa mais importante: Jesus ressuscitou! É a vitória da vida sobre a morte.','Ele não está aqui, mas já ressuscitou.','Lucas 24:6'],
 ['Pentecostes','50 dias depois da Páscoa','O Espírito Santo desceu sobre os discípulos, e eles começaram a falar em muitas línguas. É o aniversário da Igreja.','E eles foram todos cheios do Espírito Santo.','Atos 2:4'],
 ['Shabat','Toda semana','O dia de descanso, herança do povo judeu: parar o trabalho para descansar, estar com a família e lembrar de Deus.','Tu te lembrarás do dia do repouso, para santificá-lo.','Êxodo 20:8'],
 ['Pessach','Na primavera de Israel, perto da Páscoa','A Páscoa judaica lembra a libertação do povo de Israel no Egito. Jesus celebrava essa festa.','E hoje vos será em memória, e tereis de celebrá-lo.','Êxodo 12:14'],
 ['Hanucá','No inverno de Israel, perto do Natal','A festa das luzes, que lembra a reconsagração do Templo. Jesus estava no Templo nessa festa.','E era a festa da renovação do Templo em Jerusalém.','João 10:22']
];

/* Introdução às práticas: [nome, o que é, por que faz bem, versículo] */
SDS.INFANTIL.praticas = [
 ['Oração','Conversar com Deus, com palavras simples, como quem conversa com alguém que ama a gente.','Acalma o coração e ajuda a lembrar que nunca estamos sozinhos.','Ora a teu Pai, que está em segredo. Mateus 6:6'],
 ['Meditação','Ficar quietinho, prestando atenção na respiração ou numa palavra de Deus.','Ajuda a acalmar a raiva e o medo e a prestar atenção nas coisas boas.','Ficai quietos, e sabei que eu sou Deus. Salmo 46:10'],
 ['Disciplina','Fazer um pouquinho todo dia, mesmo sem vontade: arrumar a cama, guardar os brinquedos, estudar.','Como um treino: cada dia deixa a gente mais forte por dentro.','Todo aquele que luta, tenha domínio próprio sobre tudo. 1 Coríntios 9:25'],
 ['Gratidão','Perceber as coisas boas e dizer obrigado a Deus e às pessoas.','Deixa o coração mais feliz e as pessoas em volta também.','Agradecei em tudo. 1 Tessalonicenses 5:18'],
 ['Serviço','Ajudar os outros sem esperar nada em troca.','Jesus ensinou que quem serve é grande no Reino de Deus.','Não veio o Filho do homem para ser servido, mas para servir. Marcos 10:45']
];

/* Jornadas longas de práticas curtas.
   p: as práticas, que se repetem em níveis; {m} vira os minutos daquele nível.
   m: minutos por semana (a jornada fica um pouco mais longa a cada semana). */
SDS.INFANTIL.jornadas = [
 {id:'oracao',nome:'Jornada da Oração',dias:21,ico:7,desc:'21 dias conversando com Deus, um pouquinho mais a cada semana.',m:[1,2,3],p:[
  ['Pai Nosso devagar','Reze o Pai Nosso bem devagar, pensando em cada frase. Depois fique {m} minuto(s) em silêncio.'],
  ['Três obrigados','Agradeça a Deus por três coisas de hoje. Depois converse com Ele por {m} minuto(s).'],
  ['Oração dos cinco dedos','Polegar: ore por quem está perto. Indicador: por quem te ensina. Médio: por quem cuida do país. Anelar: por quem está doente. Mindinho: por você. Leve {m} minuto(s).'],
  ['Oração antes de comer','Antes de uma refeição, agradeça pela comida e por quem a preparou.'],
  ['Oração por alguém','Escolha uma pessoa e ore por ela durante {m} minuto(s). Se puder, conte para ela!'],
  ['Pedir perdão','Lembre de algo que você fez de errado, peça perdão a Deus e, se precisar, à pessoa.'],
  ['Ouvir depois de falar','Ore e depois fique {m} minuto(s) em silêncio, só ouvindo. Deus também fala no silêncio.']]},
 {id:'silencio',nome:'Jornada do Silêncio',dias:21,ico:2,desc:'21 dias aprendendo a meditar, começando com 1 minuto.',m:[1,2,3],p:[
  ['Respiração do balão','Encha a barriga de ar contando até 4 e solte devagar contando até 6. Faça por {m} minuto(s).'],
  ['Contar respirações','Feche os olhos e conte 10 respirações. Se perder a conta, comece de novo, sem pressa. Por {m} minuto(s).'],
  ['Escutar os sons','Fique {m} minuto(s) de olhos fechados ouvindo todos os sons em volta.'],
  ['Viagem pelo corpo','Preste atenção nos pés, nas pernas, na barriga, nos braços e na cabeça, relaxando cada parte. Leve {m} minuto(s).'],
  ['Uma palavra só','Repita bem baixinho uma palavra, como "paz" ou "amém", junto com a respiração, por {m} minuto(s).'],
  ['Olhar com calma','Olhe uma planta, uma nuvem ou uma pedra por {m} minuto(s), percebendo cada detalhe.'],
  ['O bom pastor','Ouça o Salmo 23 (peça para alguém ler) e imagine um campo verde e tranquilo por {m} minuto(s).']]},
 {id:'disciplina',nome:'Jornada da Disciplina',dias:30,ico:4,desc:'30 dias treinando pequenas tarefas, como um discípulo.',m:[1,1,2,2,3],p:[
  ['Cama arrumada','Arrume a sua cama assim que acordar, sem ninguém pedir.'],
  ['Brinquedos no lugar','Guarde tudo o que você usou hoje no lugar certo.'],
  ['Dentes brilhando','Escove os dentes depois das refeições sem ninguém precisar lembrar.'],
  ['Tela na hora certa','Desligue a tela no horário combinado com a sua família, sem reclamar.'],
  ['Leitura do dia','Leia ou ouça uma história por {m5} minutos.'],
  ['Mãos que ajudam','Ajude numa tarefa da casa: pôr a mesa, regar uma planta, dobrar roupa.'],
  ['Promessa cumprida','Prometa uma coisa pequena hoje e cumpra.']]},
 {id:'servico',nome:'Jornada da Gratidão e do Serviço',dias:14,ico:8,desc:'14 dias de boas ações e de obrigados.',m:[1,2],p:[
  ['Boa ação secreta','Faça algo bom para alguém sem contar para ninguém.'],
  ['Elogio sincero','Diga a alguém uma coisa boa e verdadeira sobre ele.'],
  ['Dividir','Divida um lanche, um brinquedo ou o seu tempo com alguém.'],
  ['Ligar para quem está longe','Mande um recado ou ligue para um avô, uma avó ou um amigo.'],
  ['Cuidar da criação','Cuide de uma planta ou de um animal, ou recolha um lixo do chão.'],
  ['Obrigado em voz alta','Agradeça a {m} pessoa(s) hoje, olhando nos olhos.'],
  ['Ajudar sem pedir','Perceba algo que precisa ser feito e faça antes de alguém pedir.']]},
 {id:'peregrino',nome:'Grande Jornada do Peregrino',dias:40,ico:5,desc:'40 dias, como os 40 dias de Jesus no deserto, misturando todas as práticas.',m:[1,1,2,2,3,3],p:null}
];

/* Pontos e níveis (os níveis lembram os Frutos do Espírito: da semente à árvore com frutos) */
SDS.INFANTIL.niveis = [[0,'Semente'],[50,'Broto'],[150,'Plantinha'],[300,'Árvore'],[600,'Árvore florida'],[1000,'Árvore com frutos']];
/* Medalhas: [id, nome, como ganhar] */
SDS.INFANTIL.medalhas = [
 ['primeiro','Primeiro passo','Ganhe os seus primeiros pontos'],
 ['dias7','Uma semana com Deus','7 dias seguidos usando o app'],
 ['dias21','Hábito de luz','21 dias seguidos'],
 ['dias40','40 dias no caminho','40 dias seguidos'],
 ['ouvir7','Bons ouvidos','Ouça a palavra do dia em 7 dias diferentes'],
 ['coracao7','Coração sincero','Conte como você está em 7 dias diferentes'],
 ['caderno5','Pequeno escritor','Escreva 5 vezes no caderno'],
 ['palavras10','Explorador de palavras','Aprenda 10 palavras do dicionário'],
 ['palavras','Dicionário completo','Aprenda todas as palavras do dicionário'],
 ['cremos','Firme na fé','Leia tudo de "O que cremos"'],
 ['ritos','Conhecedor dos ritos','Leia todos os ritos'],
 ['festas','Guardião das festas','Leia todas as festas e tradições'],
 ['codex','Pequeno sábio do Codex','Aprenda as 12 curiosidades'],
 ['oracao','Pequeno orante','Complete a Jornada da Oração'],
 ['silencio','Mestre do silêncio','Complete a Jornada do Silêncio'],
 ['disciplina','Discípulo firme','Complete a Jornada da Disciplina'],
 ['servico','Coração que serve','Complete a Jornada da Gratidão e do Serviço'],
 ['peregrino','Peregrino','Complete a Grande Jornada de 40 dias']
];
