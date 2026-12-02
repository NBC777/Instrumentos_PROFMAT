# Instrumentos de pesquisa: Resolução de Problemas e Matemática Financeira no Ensino Médio

Este repositório reúne os instrumentos de coleta de dados da pesquisa de mestrado **"Resolução de Problemas como estratégia para o ensino de Matemática Financeira: uma sequência didática voltada para o Enem"**, desenvolvida no Mestrado Profissional em Matemática em Rede Nacional (PROFMAT) da Universidade Estadual do Norte Fluminense Darcy Ribeiro (UENF).

Os materiais estão em versão editável e em PDF, acompanhados de gabaritos, critérios de correção e orientações de análise, para que professores e pesquisadores possam aplicá-los, adaptá-los ou usá-los como modelo. Não há dados de estudantes no repositório.

## A pesquisa

A pesquisa investigou se uma sequência didática baseada na Resolução de Problemas, com problemas geradores retirados do Enem, melhora o desempenho de estudantes do Ensino Médio em porcentagem, juros simples e juros compostos, e de que forma eles resolvem problemas financeiros depois da intervenção.

O estudo foi realizado em 2026 com quatro turmas de 2ª e 3ª séries de uma escola estadual de São José de Ubá, no noroeste do estado do Rio de Janeiro, município cuja economia se apoia na produção de tomate. Essa realidade inspirou os contextos da tarefa de transferência.

## Lógica do desenho

Um pré-teste e um pós-teste, por si sós, deixam dúvidas: se os testes não têm os mesmos itens, a diferença pode refletir a dificuldade das questões, e não a aprendizagem; se a medida é feita logo após as aulas, não se sabe se o desempenho se mantém. Por isso, o desenho combina instrumentos que respondem a perguntas complementares:

| Pergunta | Instrumento |
|---|---|
| O desempenho mudou depois da intervenção? | Pré-teste e pós-teste |
| A mudança aparece quando o mesmo item é aplicado de novo? | Itens-âncora do teste de retenção |
| Quais erros persistem? | Questões de diagnóstico do teste de retenção |
| O estudante usa o conteúdo numa situação nova? | Tarefa de transferência |
| Como o estudante raciocina? | Tarefa de transferência, entrevistas e rubrica de análise |
| Como os estudantes percebem as aulas e a própria capacidade? | Questionário |
| O que aconteceu em sala que os instrumentos não captam? | Diário de campo |

A sequência completa, com a ordem das aplicações, os tempos e as regras que preservam a interpretação dos dados, está em [`docs/roteiro_da_pesquisa.md`](docs/roteiro_da_pesquisa.md).

## Estrutura do repositório

```
├── README.md
├── LICENSE
├── CITATION.cff
├── docs/
│   └── roteiro_da_pesquisa.md
└── instrumentos/
    ├── 1_pre_e_pos_teste/          referências das questões, gabaritos e resoluções
    ├── 2_teste_de_retencao/        folha do estudante, gabarito e itens-âncora
    ├── 3_tarefa_de_transferencia/  folha do estudante, gabarito e critérios
    ├── 4_questionario/             versão impressa, script do formulário e livro de códigos
    ├── 5_entrevista/               roteiro e ficha da entrevista
    ├── 6_diario_de_campo/          ficha por encontro
    └── 7_rubrica_de_polya/         rubrica de análise das resoluções escritas
```

Os arquivos `.docx` podem ser editados no Word, no LibreOffice ou no Google Docs; os `.pdf` estão prontos para impressão.

## Os instrumentos

### 1. Pré-teste e pós-teste

Dois testes de sete questões objetivas, com cinco alternativas, aplicados no início e no fim da intervenção. Cobrem aumentos percentuais, lucro sobre o custo, juros simples e montante a juros compostos. Quase todas as questões vêm do livro didático adotado pela escola e, por direitos autorais, não são transcritas: o arquivo indica página, origem, conteúdo, dados e gabarito de cada uma, com as resoluções. A questão adaptada do Enem 2019 está na íntegra.

O arquivo também registra três problemas encontrados na aplicação original (uma alternativa impressa com valor errado, uma divergência de gabarito e um distrator ambíguo) e explica por que os dois testes não devem ser tratados como equivalentes.

 [`pre_e_pos_teste.md`](instrumentos/1_pre_e_pos_teste/pre_e_pos_teste.md)

### 2. Teste de retenção

Seis questões objetivas com espaço obrigatório para os cálculos, aplicadas algumas semanas depois do pós-teste. Quatro são **itens-âncora**, repetidos sem nenhuma alteração do pré-teste (questões 5 e 7) e do pós-teste (questões 3 e 5): permitem comparar o mesmo item em dois momentos, o que contorna a não equivalência entre pré e pós. As outras duas são inéditas e têm distratores construídos a partir de erros típicos, como somar percentuais sucessivos ou confundir juros com montante, de modo que a alternativa escolhida indica o erro cometido.

A folha do estudante traz, nas questões que vêm do livro, a indicação de qual questão inserir. O arquivo de apoio contém o gabarito, o erro associado a cada distrator e a orientação de análise dos itens-âncora (teste exato de McNemar com correção de Holm).

 [`teste_de_retencao.docx`](instrumentos/2_teste_de_retencao/teste_de_retencao.docx) · [`.pdf`](instrumentos/2_teste_de_retencao/teste_de_retencao.pdf) · [`gabarito_e_itens_ancora.md`](instrumentos/2_teste_de_retencao/gabarito_e_itens_ancora.md)

### 3. Tarefa de transferência: "Problemas da nossa região"

Dois problemas abertos ambientados na economia local. No primeiro, um produtor decide entre pagar insumos à vista com desconto ou a prazo com juros simples, considerando também quanto renderia aplicar o dinheiro. No segundo, compara um empréstimo a juros simples com outro a juros compostos de taxa menor. Os valores foram escolhidos para que a opção mais vantajosa se inverta entre o 5º e o 6º mês, o que só se explica pela diferença entre crescimento linear e exponencial. Para acertar, portanto, não basta aplicar uma fórmula.

O arquivo de apoio traz as respostas de todos os itens, uma pontuação de 0 a 2 por item, regras de correção e a classificação simplificada usada no estudo.

 [`tarefa_de_transferencia.docx`](instrumentos/3_tarefa_de_transferencia/tarefa_de_transferencia.docx) · [`.pdf`](instrumentos/3_tarefa_de_transferencia/tarefa_de_transferencia.pdf) · [`gabarito_e_criterios.md`](instrumentos/3_tarefa_de_transferencia/gabarito_e_criterios.md)

### 4. Questionário

Seis blocos, respondidos em 20 a 30 minutos: percepção das aulas (A), estratégias de resolução (B), autoconfiança antes e depois das atividades, no formato de pré-teste retrospectivo (C), uso de celular e de inteligência artificial (D), caracterização (E) e perguntas abertas (F). Pode ser aplicado em papel ou em um formulário do Google, criado automaticamente pelo script `criar_formulario.gs`. Para usá-lo, acesse [script.google.com](https://script.google.com), crie um projeto, cole o código e execute a função `criarQuestionario`; os links de resposta e de edição aparecem no registro de execução.

O livro de códigos descreve cada item, as escalas, o plano de análise e os cuidados de aplicação.

📄 [`questionario_impresso.docx`](instrumentos/4_questionario/questionario_impresso.docx) · [`.pdf`](instrumentos/4_questionario/questionario_impresso.pdf) · [`criar_formulario.gs`](instrumentos/4_questionario/criar_formulario.gs) · [`livro_de_codigos.md`](instrumentos/4_questionario/livro_de_codigos.md)

### 5. Entrevista com resolução em voz alta

Roteiro para entrevistas individuais de 15 a 20 minutos, gravadas apenas em áudio e com autorização. O estudante resolve em voz alta um problema de promoção do tipo "leve 3, pague 2", em que um erro típico (responder 50% em vez de 33,3%) revela como ele interpreta a base do percentual. Em seguida, responde a sete perguntas sobre como começou, como verificou a resposta, o que mudou no seu modo de resolver problemas e como usa celular e inteligência artificial. O roteiro define o que a entrevistadora pode e não pode dizer durante a resolução e inclui uma ficha de registro.

 [`roteiro_entrevista.docx`](instrumentos/5_entrevista/roteiro_entrevista.docx) · [`.pdf`](instrumentos/5_entrevista/roteiro_entrevista.pdf)

### 6. Diário de campo

Ficha preenchida pela professora no mesmo dia de cada encontro, uma por turma. Registra presença, tentativas de uso de celular ou de inteligência artificial, pedidos de fórmula antes de tentar resolver, estudantes que não começaram após dez minutos, estratégias que surgiram, falas marcantes e imprevistos. O último campo, de reflexão, separa a interpretação da professora dos fatos observados.

 [`ficha_diario_de_campo.docx`](instrumentos/6_diario_de_campo/ficha_diario_de_campo.docx) · [`.pdf`](instrumentos/6_diario_de_campo/ficha_diario_de_campo.pdf)

### 7. Rubrica de análise das resoluções

Rubrica para codificar o processo registrado nas resoluções escritas, organizada pelas etapas de Polya: registro, compreensão, plano, execução e verificação, cada uma de 0 a 2, além da estratégia predominante (fórmula, estratégia própria, mista ou não identificável). Inclui regras de decisão, procedimento de concordância entre duas avaliadoras com kappa de Cohen e exemplos comentados. Foi elaborada para a análise qualitativa das tarefas abertas e das entrevistas.

 [`rubrica_de_polya.md`](instrumentos/7_rubrica_de_polya/rubrica_de_polya.md)

## Como adaptar

- **Contexto.** Os problemas da tarefa de transferência e as opções da pergunta E1 do questionário refletem a economia local. Ao trocar o contexto, mantenha a estrutura matemática: no Problema 2, confira em que mês a opção mais vantajosa se inverte com as novas taxas.
- **Itens-âncora.** Devem ser cópias exatas dos itens do pré-teste e do pós-teste aplicados. Se os seus testes forem outros, escolha como âncoras as questões que melhor representam cada conteúdo.
- **Questões do livro didático.** Podem ser substituídas por questões de outra fonte, desde que o gabarito e as resoluções sejam refeitos.
- **Calculadora e tempo.** Defina a regra antes do pré-teste e mantenha-a em todas as aplicações e em todas as turmas.

## Lições da aplicação original

A aplicação revelou pontos que as versões publicadas aqui já corrigem ou que merecem atenção de quem for usar os instrumentos:

1. **Não revisar o conteúdo entre o pós-teste e o teste de retenção.** No estudo de origem, uma revisão feita poucos dias antes da retenção mudou o que esse teste mede.
2. **Sortear os entrevistados.** As entrevistas foram feitas com voluntários, e não com o sorteio por série e por ganho que estava previsto, o que limita o alcance dos relatos.
3. **Ser coerente sobre a nota.** As instruções diziam que as atividades não valiam nota, mas houve ponto de participação. A frase foi retirada do teste de retenção e da tarefa de transferência publicados aqui.
4. **Revisar a folha antes de imprimir.** O teste de retenção foi impresso com uma instrução destinada apenas à professora, e uma alternativa do pré-teste saiu com valor errado.
5. **Não somar os itens do bloco A do questionário.** Eles não formaram uma escala internamente consistente (alfa de Cronbach de 0,40) e devem ser analisados um a um.

## Ética

Os instrumentos identificam os estudantes apenas por códigos (por exemplo, E001), e o nome nunca é solicitado. Em pesquisas com menores de idade, recomenda-se obter aprovação de um comitê de ética, o Termo de Consentimento Livre e Esclarecido (TCLE) dos responsáveis e o Termo de Assentimento Livre e Esclarecido (TALE) dos estudantes, com autorização específica para gravação de áudio. As gravações devem ser guardadas em local de acesso restrito e transcritas sem o uso de serviços externos.

## Como citar

[![DOI](https://zenodo.org)](https://doi.org/10.5281/zenodo.24736300)

> BAYGORREA, N.; GOMES, R. L. A. *Instrumentos de pesquisa: Resolução de Problemas e Matemática Financeira no Ensino Médio*. Versão v1.0. Campos dos Goytacazes: PROFMAT/UENF, 2026. DOI: 10.5281/zenodo.24736300. Disponível em: https://doi.org/10.5281/zenodo.24736300.

Os metadados de citação estão em [`CITATION.cff`](CITATION.cff).

## Licença

Este material está licenciado sob a [Creative Commons Atribuição 4.0 Internacional (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.pt_BR). Você pode copiar, adaptar e redistribuir o material para qualquer finalidade, desde que cite a fonte. A licença não se aplica às questões do livro didático, que são apenas referenciadas, nem às questões do Enem, elaboradas pelo Instituto Nacional de Estudos e Pesquisas Educacionais Anísio Teixeira (Inep) e reproduzidas com indicação da fonte.

## Autoras

- **Roseli Lopes de Almeida Gomes**, mestranda do PROFMAT/UENF e professora da rede estadual do Rio de Janeiro. ORCID: [0009-0005-9240-3329](https://orcid.org/0009-0005-9240-3329)
- **Nancy Baygorrea**, professora do PROFMAT/UENF e orientadora da pesquisa. ORCID: [0000-0003-3554-4131](https://orcid.org/0000-0003-3554-4131)
