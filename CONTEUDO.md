# Como enviar conteúdo novo para o Divino Saber

Todo o texto do app fica num único arquivo: `app/src/main/assets/www/js/conteudo.js`.
Você não precisa mexer nele. Mande o material em Word, Google Docs ou mesmo numa mensagem, seguindo os modelos abaixo, e o Claude encaixa no app.

## 1. Devocional de 365 dias

Um item por dia. Para cada dia:

| Campo | Exemplo |
|---|---|
| Título do dia | Quando o chão some |
| Passagem bíblica | Salmo 46:1-3 |
| Reflexão (até 600 caracteres, linguagem do dia a dia) | Tem dia em que tudo treme: o emprego, a saúde, a família... |
| Pergunta para levar | O que ainda está de pé na sua vida hoje? |
| Conceito do Codex (opcional) | Borda |

O texto bíblico não precisa ser copiado: o app busca sozinho na Bíblia Livre pela referência.
Pode mandar aos poucos (por exemplo, um mês por vez). Enquanto o ano não estiver completo, o app repete os dias que existirem.

## 2. Pensadores (para chegar a 52)

| Campo | Exemplo |
|---|---|
| Nome | Simone Weil |
| Datas e lugar | 1909-1943, França |
| A ideia, em linguagem simples (até 300 caracteres) | Dizia que prestar atenção de verdade em alguém é a forma mais rara de amor. |
| A ponte com a fé (até 300 caracteres) | Orar também é prestar atenção. |
| Conceito do Codex | Trama |

## 3. Planos de leitura

Nome do plano e, para cada dia: passagem, título do dia e uma pergunta. Hoje existem três planos de 7 dias (ansiedade, recomeço, luto e saudade), escritos como rascunho para a sua revisão.

## 4. Texto "Sobre a SDS"

Três parágrafos curtos: quem é a SDS, no que acredita e para que serve o app. Ele aparece na tela de boas-vindas e em Ajustes.

## 5. Versão infantil

Tudo fica em `SDS.INFANTIL`, no mesmo arquivo:

- **Dicionário da fé:** palavra e explicação em uma ou duas frases.
- **O que cremos, Ritos, Festas:** título, explicação simples e um versículo.
- **Jornadas de práticas:** nome, número de dias e sete práticas curtas, que se repetem subindo de nível a cada semana.
- **Medalhas e níveis:** nome e como ganhar.

Os textos atuais são rascunho para revisão. Envie no mesmo formato o que quiser trocar ou acrescentar, principalmente "O que cremos", para refletir a teologia da SDS.

## 6. Tradições em paralelo

Arquivo `app/src/main/assets/www/js/tradicoes.js`. Hoje são 6 temas (Compaixão, Oração e meditação, Perdão, Jejum e renúncia, Sofrimento, Morte e o que vem depois) e 8 tradições (Catolicismo, Protestantismo, Judaísmo, Islã, Hinduísmo, Budismo, Taoísmo, Espiritismo).

Para cada tema e cada tradição:

| Campo | O que escrever |
|---|---|
| O que é | o nome do tema naquela tradição, com os termos originais |
| O que ensina | a doutrina, em duas ou três frases |
| Ritos e práticas | como o ensino vira prática |
| Nos livros | a referência e um resumo do trecho (da Bíblia, basta a referência) |
| Pensadores e escolas | nomes, obras e escolas |

E, por tema, um parágrafo de "Pontes e diferenças". Para acrescentar uma tradição (por exemplo, Candomblé, Umbanda, Sikhismo, Confucionismo, Fé Bahá'í), basta preencher esses campos em todos os temas. Recomendo revisar cada tradição com alguém da própria comunidade.

## Créditos que precisam continuar no app

- Bíblia Livre (BLIVRE), © 2018 Diego Santos, Mario Sérgio e Marco Teles, licença Creative Commons Atribuição. A menção é obrigatória e já aparece no leitor e em Ajustes.
- Fontes EB Garamond e Inter, licença SIL Open Font.
