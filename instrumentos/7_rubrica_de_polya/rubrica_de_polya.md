# Rubrica de análise das resoluções escritas

Rubrica para codificar o processo de resolução registrado pelos estudantes, construída a partir das quatro etapas descritas por Polya (1957): compreender o problema, elaborar um plano, executar o plano e examinar a solução obtida. Ela mede como o estudante resolveu, e não se acertou; o acerto é registrado à parte.

## Unidade de análise

Cada registro corresponde a **uma resolução de um estudante para uma questão**, identificada pelo código do estudante, pela etapa e pelo item. Etapas e itens previstos:

| Etapa | Itens |
|---|---|
| PRE (pré-teste) | Q1 a Q7 |
| PG (problemas geradores, resolução individual inicial) | PG1 a PG3 |
| POS (pós-teste) | Q1 a Q7 |
| RET (teste de retenção) | R1 a R6 |
| TRANSF (tarefa de transferência) | P1 e P2 |
| ENTREV (entrevista) | Problema da entrevista |

Se não houver tempo para codificar tudo, a ordem de prioridade é: as tarefas abertas (TRANSF e ENTREV), que foram feitas para mostrar o processo; as resoluções individuais dos problemas geradores, que mostram como o estudante começa sem a explicação do professor; as resoluções do pré-teste e do pós-teste com registro completo; e, por fim, as do teste de retenção.

## Dimensões e níveis

O primeiro passo é avaliar o **registro**. Se não houver registro (nível 0), as quatro dimensões seguintes ficam em branco, e codificam-se apenas a estratégia (N) e o acerto.

| Dimensão | 0 | 1 | 2 |
|---|---|---|---|
| Registro | Nenhum: só a alternativa marcada ou o número final. | Parcial: contas soltas, incompletas ou sem ligação clara entre si. | Completo: dá para acompanhar o raciocínio do início ao fim. |
| Compreensão | Interpretou errado os dados ou a pergunta (por exemplo, usou o valor final como capital, confundiu taxa mensal com anual ou respondeu a outra pergunta). | Identificou parte dos dados ou da pergunta, com falha que afeta a resolução (por exemplo, calculou o montante quando se pediam os juros). | Identificou corretamente os dados relevantes e o que se pede. |
| Plano | Nenhuma estratégia identificável, ou estratégia inadequada (por exemplo, juros simples num problema de juros compostos). | Estratégia adequada, mas incompleta ou adequada só a parte do problema. | Estratégia adequada e completa. |
| Execução | Erros de cálculo ou de procedimento que comprometem o resultado. | Pequenos erros (arredondamento, conta isolada) com estratégia correta. | Execução correta do plano. |
| Verificação | Nenhuma evidência de conferência. | Evidência parcial: interpreta o resultado no contexto (unidade, frase de resposta) ou o compara com as alternativas. | Verificação explícita: refaz por outro caminho, testa o resultado, avalia se faz sentido ou corrige um erro. |

As quatro dimensões após o registro somam de 0 a 8 pontos.

**Estratégia predominante.**

| Código | Descrição | Exemplos |
|---|---|---|
| F | Fórmula pronta, aplicada diretamente | $J = C \cdot i \cdot t$ ou $M = C(1+i)^n$ escrita e substituída |
| P | Estratégia própria, construída pelo estudante | Cálculo mês a mês; regra de três; decomposição (10% + 10% + 5%); tentativa e erro; teste das alternativas |
| M | Mista, combinando fórmula e estratégia própria | Calcula mês a mês e confere com a fórmula |
| N | Não identificável ou sem registro | Só a alternativa marcada |

**Acerto.** 1 se a resposta final está correta; 0 se está incorreta ou ausente. Não entra no total da rubrica.

## Regras de decisão

1. Na dúvida entre dois níveis, atribua o menor e anote o motivo.
2. Codifique o que está escrito, sem supor o que o estudante quis fazer.
3. Penalize cada erro uma única vez, na dimensão em que ele se originou. Se o estudante entendeu errado a taxa (Compreensão 0 ou 1), mas executou corretamente o que planejou, a Execução pode ser 2.
4. Resposta certa sem nenhum registro: Registro 0, dimensões em branco, Acerto 1.
5. Registro apagado, mas legível, é codificado. Rasuras que mostram correção contam como evidência de Verificação.
6. Codifique questão por questão, em ordem aleatória de estudantes, sem olhar a série nem o desempenho do estudante.

## Concordância entre avaliadoras

1. **Calibração.** Antes de começar, as duas avaliadoras codificam juntas cerca de dez resoluções que não entram no cálculo da concordância, discutindo cada decisão e registrando os ajustes de interpretação.
2. **Codificação independente.** A avaliadora A codifica todas as resoluções selecionadas. Sorteia-se uma subamostra de cerca de 25%, estratificada por etapa, que a avaliadora B codifica sem ver a codificação de A.
3. **Cálculo.** Calcula-se o kappa de Cohen por dimensão. A meta é kappa de pelo menos 0,61, que corresponde a concordância substancial segundo Landis e Koch (1977). Abaixo disso, a dimensão é rediscutida, as definições são ajustadas e a subamostra é recodificada.
4. **Consenso.** As discordâncias são discutidas e o valor de consenso é registrado. O kappa relatado é o calculado antes do consenso.

## Exemplos (Problema 1 da tarefa de transferência)

| Resolução (resumo) | Reg. | Comp. | Plano | Exec. | Verif. | Estr. |
|---|---|---|---|---|---|---|
| Escreve "8000 × 5% = 400; 8000 − 400 = 7600", "2% × 4 = 8%; 8000 + 640 = 8640" e "diferença 1040"; em d), calcula 7600 × 1,0406 = 7908 e conclui que não compensa. | 2 | 2 | 2 | 2 | 2 | P |
| Usa $M = C(1+i)^n$ na Opção 2 e obtém 8.659,46 (regime errado); acerta a) e dá em c) uma diferença coerente com b); em d), escreve "sim, porque rende", sem cálculo. | 2 | 2 | 1 | 2 | 0 | F |
| Escreve só "7600", "8640", "1040" e "não". | 0 | | | | | N |
| Calcula 8000 × 1,08 = 8640 e 8000 × 0,95 = 7600; em d), usa juros simples para a aplicação (7600 × 0,01 × 4 = 304), compara 304 com a diferença de 1.040 e conclui corretamente. | 2 | 2 | 1 | 2 | 1 | M |

Os exemplos foram construídos para o treinamento das avaliadoras e não são resoluções reais.

## Referências

LANDIS, J. R.; KOCH, G. G. The measurement of observer agreement for categorical data. *Biometrics*, v. 33, n. 1, p. 159-174, 1977.

POLYA, G. *How to solve it: a new aspect of mathematical method*. 2. ed. Princeton: Princeton University Press, 1957.
