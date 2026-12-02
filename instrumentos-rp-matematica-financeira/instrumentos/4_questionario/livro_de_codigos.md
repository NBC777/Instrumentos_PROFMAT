# Questionário: livro de códigos e plano de análise

O questionário pode ser respondido no celular, em um formulário do Google criado pelo script [`criar_formulario.gs`](criar_formulario.gs), ou em papel, na versão [`questionario_impresso.docx`](questionario_impresso.docx) ([PDF](questionario_impresso.pdf)). As duas versões têm as mesmas perguntas e os mesmos códigos. Leva de 20 a 30 minutos.

## Escalas

| Sigla | Pontos |
|---|---|
| CONC (concordância) | 1 Discordo totalmente; 2 Discordo; 3 Nem concordo nem discordo; 4 Concordo; 5 Concordo totalmente |
| FREQ (frequência) | 1 Nunca; 2 Raramente; 3 Às vezes; 4 Frequentemente; 5 Sempre |
| CAP (capacidade) | 1 Nada capaz; 2 Pouco capaz; 3 Mais ou menos capaz; 4 Capaz; 5 Totalmente capaz |

## Itens

**Identificação.** `ID` (código do participante, no formato E seguido de três algarismos), `SERIE` e `TURMA`. O nome do estudante nunca é pedido.

**Bloco A. Percepção das aulas (CONC).**

| Código | Enunciado | O que mede |
|---|---|---|
| A1 | Tentar resolver o problema antes da explicação da professora me ajudou a entender o conteúdo. | Resolução antes da explicação |
| A2 | Discutir as estratégias com os colegas no grupo me ajudou a compreender o problema. | Trabalho em grupo |
| A3 | Ver as resoluções dos outros grupos na apresentação para a turma me mostrou outras formas de resolver. | Plenária |
| A4 | Eu me senti inseguro(a) para começar um problema sem uma fórmula ou um exemplo da professora. | Dependência de modelo ou fórmula |
| A5 | Eu prefiro que a professora explique a fórmula primeiro e depois eu resolva exercícios parecidos. | Preferência pela explicação prévia |
| A6 | As atividades me ajudaram a resolver questões de Matemática Financeira do Enem. | Utilidade percebida para o Enem |
| A7 | As situações dos problemas tinham relação com a minha vida ou com a minha comunidade. | Contextualização percebida |

**Bloco B. Estratégias de resolução (FREQ).**

| Código | Enunciado | O que mede |
|---|---|---|
| B1 | Leio o problema mais de uma vez antes de começar. | Compreender o problema |
| B2 | Separo os dados do problema e o que ele está pedindo. | Compreender o problema |
| B3 | Faço um esquema, uma tabela ou um desenho para organizar as informações. | Elaborar um plano |
| B4 | Procuro primeiro uma fórmula, mesmo antes de entender bem o problema. | Uso mecânico de fórmula |
| B5 | Quando não lembro a fórmula, tento um caminho próprio (por exemplo, calcular mês a mês ou por partes). | Estratégia própria |
| B6 | Confiro se a minha resposta faz sentido antes de terminar. | Verificação |
| B7 | Em questões de múltipla escolha, marco uma alternativa sem fazer os cálculos. | Escolha sem cálculo |

Os itens B1, B2, B3, B5 e B6 correspondem às etapas de resolução descritas por Polya (1957).

**Bloco C. Autoconfiança (CAP), em pré-teste retrospectivo.** O estudante responde duas vezes aos mesmos cinco itens: primeiro como se sentia antes das atividades (`C1_ANTES` a `C5_ANTES`) e depois como se sente agora (`C1_AGORA` a `C5_AGORA`). Responder às duas grades no mesmo momento reduz o viés causado pela mudança do referencial com que o estudante se avalia (Howard, 1980).

| Código | Eu me sinto capaz de... |
|---|---|
| C1 | Calcular um aumento ou um desconto percentual. |
| C2 | Calcular os juros simples de um empréstimo ou de uma compra a prazo. |
| C3 | Calcular o montante de uma aplicação a juros compostos. |
| C4 | Decidir se é melhor pagar à vista ou a prazo. |
| C5 | Resolver sozinho(a) uma questão de Matemática Financeira do Enem. |

**Bloco D. Celular e inteligência artificial.**

| Código | Enunciado | Opções |
|---|---|---|
| D1 | Durante as atividades de Matemática Financeira deste período, você tentou usar celular, relógio inteligente ou inteligência artificial (por exemplo, ChatGPT, Gemini ou Photomath) para obter respostas? | Nunca; 1 ou 2 vezes; Várias vezes; Em quase todas as atividades |
| D2 | Quando você usa inteligência artificial ou aplicativos em tarefas de Matemática, geralmente é para... (várias respostas) | Obter a resposta pronta; Entender o passo a passo; Conferir uma resposta que eu já fiz; Descobrir qual fórmula usar; Não uso |
| D3 | Usar inteligência artificial ou aplicativos para resolver exercícios me ajuda a aprender Matemática. | Escala CONC |

**Bloco E. Caracterização.**

| Código | Enunciado | Opções |
|---|---|---|
| E1 | Além de estudar, você trabalha? | Não; Sim, na lavoura; Sim, no comércio; Sim, em outra atividade |
| E2 | Fora da escola, você já precisou calcular desconto ou juros, ou comparar preços à vista e a prazo? | Nunca; Poucas vezes; Muitas vezes |
| E3 | Você pretende fazer o Enem? | Sim, já fiz ou vou fazer este ano; Sim, nos próximos anos; Ainda não sei; Não |

As opções de E1 refletem a economia do município do estudo e podem ser adaptadas.

**Bloco F. Perguntas abertas (opcionais).** F1: O que mais ajudou você a aprender nas atividades de Matemática Financeira? F2: O que mais dificultou? F3: Quando você não lembra uma fórmula, como você começa a resolver um problema?

## Plano de análise

- **Blocos A e B:** frequência de cada categoria, mediana e percentual de respostas 4 ou 5 por item. No estudo de origem, os itens do bloco A não formaram uma escala internamente consistente (alfa de Cronbach de 0,40); por isso, recomenda-se analisá-los um a um, e não somá-los em um índice.
- **Bloco C:** comparação entre antes e agora, item a item, pelo teste de Wilcoxon pareado, com ajuste de Holm para os cinco itens, e alfa de Cronbach de cada grade. Por ser autorrelato, o resultado expressa percepção, e não desempenho.
- **Bloco D:** frequências, a confrontar com as tentativas de uso registradas no diário de campo.
- **Bloco F:** análise de conteúdo, com categorias construídas a partir das respostas e codificação por duas pessoas.

## Cuidados na aplicação

1. Aplique o questionário depois do teste de retenção e da tarefa de transferência, para que ele não influencie o desempenho.
2. Leia o texto de abertura em voz alta e explique as escalas com um exemplo neutro, como "Eu gosto de futebol".
3. Explique que, no bloco C, a primeira grade se refere a antes das atividades e a segunda, ao momento atual.
4. Não comente as perguntas nem circule entre as mesas olhando as telas.
5. Use o mesmo código de participante dos testes, para permitir o cruzamento dos dados.
6. Ao rodar o script, não altere os códigos entre colchetes (`[A1]`, `[C2_AGORA]` etc.), que identificam as colunas na planilha de respostas.

## Referências

HOWARD, G. S. Response-shift bias: a problem in evaluating interventions with pre/post self-reports. *Evaluation Review*, v. 4, n. 1, p. 93-106, 1980. DOI: 10.1177/0193841X8000400105.

POLYA, G. *How to solve it: a new aspect of mathematical method*. 2. ed. Princeton: Princeton University Press, 1957.
