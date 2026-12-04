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
