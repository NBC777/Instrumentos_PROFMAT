/**
 * Cria automaticamente o questionário da pesquisa no Google Forms.
 * COMO USAR (5 minutos):
 *  1. Acesse https://script.google.com com a conta Google da pesquisa e clique em 'Novo projeto'.
 *  2. Apague o conteúdo do editor e cole TODO este arquivo.
 *  3. Clique em 'Salvar' e depois em 'Executar' (função criarQuestionario).
 *  4. Autorize o acesso quando o Google pedir (a conta é sua; o script só cria o formulário).
 *  5. Abra 'Registro de execução': aparecem o link de EDIÇÃO e o link para os ESTUDANTES.
 *  6. Abra o link de edição, confira as perguntas e, na aba 'Respostas', clique em 'Vincular ao Planilhas'.
 * NÃO altere os códigos entre colchetes ([A1], [C2_AGORA] etc.): a análise depende deles.
 */
function criarQuestionario() {
  var form = FormApp.create("Questionário sobre as atividades de Matemática Financeira");
  form.setDescription("Este questionário faz parte de uma pesquisa sobre as atividades de Matemática Financeira realizadas em sala. Não existem respostas certas ou erradas. Suas respostas NÃO valem nota e NÃO terão nenhuma consequência para você. Responda com sinceridade. Use o código entregue pela professora (por exemplo, E023). Não escreva seu nome.");
  form.setCollectEmail(false);
  form.setProgressBar(true);
  form.setShuffleQuestions(false);
  var item;
  item = form.addTextItem().setTitle("Código do participante (ex.: E023)").setRequired(true);
  item.setValidation(FormApp.createTextValidation()
    .requireTextMatchesPattern('^[Ee][0-9]{3}$')
    .setHelpText('Digite a letra E seguida de 3 números, por exemplo E023.')
    .build());
  form.addMultipleChoiceItem().setTitle("Série").setChoiceValues(["2ª série", "3ª série"]).setRequired(true);
  form.addTextItem().setTitle("Turma").setRequired(true);
  form.addPageBreakItem().setTitle("Bloco A. Sobre as aulas de Matemática Financeira").setHelpText("Indique o quanto você concorda com cada frase.");
  form.addGridItem().setTitle("Bloco A. O quanto você concorda?")
    .setRows(["[A1] Tentar resolver o problema antes da explicação da professora me ajudou a entender o conteúdo.", "[A2] Discutir as estratégias com os colegas no grupo me ajudou a compreender o problema.", "[A3] Ver as resoluções dos outros grupos na apresentação para a turma me mostrou outras formas de resolver.", "[A4] Eu me senti inseguro(a) para começar um problema sem uma fórmula ou um exemplo da professora.", "[A5] Eu prefiro que a professora explique a fórmula primeiro e depois eu resolva exercícios parecidos.", "[A6] As atividades me ajudaram a resolver questões de Matemática Financeira do Enem.", "[A7] As situações dos problemas tinham relação com a minha vida ou com a minha comunidade."])
    .setColumns(["1. Discordo totalmente", "2. Discordo", "3. Nem concordo nem discordo", "4. Concordo", "5. Concordo totalmente"])
    .setRequired(true);
  form.addPageBreakItem().setTitle("Bloco B. Como você resolve problemas").setHelpText("Com que frequência você faz cada coisa quando resolve um problema de Matemática?");
  form.addGridItem().setTitle("Bloco B. Com que frequência?")
    .setRows(["[B1] Leio o problema mais de uma vez antes de começar.", "[B2] Separo os dados do problema e o que ele está pedindo.", "[B3] Faço um esquema, uma tabela ou um desenho para organizar as informações.", "[B4] Procuro primeiro uma fórmula, mesmo antes de entender bem o problema.", "[B5] Quando não lembro a fórmula, tento um caminho próprio (por exemplo, calcular mês a mês ou por partes).", "[B6] Confiro se a minha resposta faz sentido antes de terminar.", "[B7] Em questões de múltipla escolha, marco uma alternativa sem fazer os cálculos."])
    .setColumns(["1. Nunca", "2. Raramente", "3. Às vezes", "4. Frequentemente", "5. Sempre"])
    .setRequired(true);
  form.addPageBreakItem().setTitle("Bloco C. Quanto você se sente capaz").setHelpText("Responda duas vezes: primeiro pensando em como você era ANTES das atividades de Matemática Financeira; depois, em como você está AGORA.");
  form.addGridItem().setTitle("Bloco C1. ANTES das atividades, eu me sentia capaz de:")
    .setRows(["[C1_ANTES] Calcular um aumento ou um desconto percentual.", "[C2_ANTES] Calcular os juros simples de um empréstimo ou de uma compra a prazo.", "[C3_ANTES] Calcular o montante de uma aplicação a juros compostos.", "[C4_ANTES] Decidir se é melhor pagar à vista ou a prazo.", "[C5_ANTES] Resolver sozinho(a) uma questão de Matemática Financeira do Enem."])
    .setColumns(["1. Nada capaz", "2. Pouco capaz", "3. Mais ou menos capaz", "4. Capaz", "5. Totalmente capaz"])
    .setRequired(true);
  form.addGridItem().setTitle("Bloco C2. AGORA, eu me sinto capaz de:")
    .setRows(["[C1_AGORA] Calcular um aumento ou um desconto percentual.", "[C2_AGORA] Calcular os juros simples de um empréstimo ou de uma compra a prazo.", "[C3_AGORA] Calcular o montante de uma aplicação a juros compostos.", "[C4_AGORA] Decidir se é melhor pagar à vista ou a prazo.", "[C5_AGORA] Resolver sozinho(a) uma questão de Matemática Financeira do Enem."])
    .setColumns(["1. Nada capaz", "2. Pouco capaz", "3. Mais ou menos capaz", "4. Capaz", "5. Totalmente capaz"])
    .setRequired(true);
  form.addPageBreakItem().setTitle("Bloco D. Celular e inteligência artificial").setHelpText("Lembre-se: suas respostas não têm nenhuma consequência. Precisamos de respostas sinceras.");
  form.addMultipleChoiceItem().setTitle("[D1] Durante as atividades de Matemática Financeira deste período, você tentou usar celular, relógio inteligente ou inteligência artificial (por exemplo, ChatGPT, Gemini ou Photomath) para obter respostas?").setChoiceValues(["Nunca", "1 ou 2 vezes", "Várias vezes", "Em quase todas as atividades"]).setRequired(true);
  form.addCheckboxItem().setTitle("[D2] Quando você usa inteligência artificial ou aplicativos em tarefas de Matemática, geralmente é para (marque todas as opções que se aplicam):").setChoiceValues(["Obter a resposta pronta", "Entender o passo a passo", "Conferir uma resposta que eu já fiz", "Descobrir qual fórmula usar", "Não uso"]).setRequired(true);
  form.addMultipleChoiceItem().setTitle("[D3] Usar inteligência artificial ou aplicativos para resolver exercícios me ajuda a aprender Matemática.").setChoiceValues(["1. Discordo totalmente", "2. Discordo", "3. Nem concordo nem discordo", "4. Concordo", "5. Concordo totalmente"]).setRequired(true);
  form.addPageBreakItem().setTitle("Bloco E. Sobre você");
  form.addMultipleChoiceItem().setTitle("[E1] Além de estudar, você trabalha?").setChoiceValues(["Não", "Sim, na lavoura", "Sim, no comércio", "Sim, em outra atividade"]).setRequired(true);
  form.addMultipleChoiceItem().setTitle("[E2] Fora da escola, você já precisou calcular desconto ou juros, ou comparar preços à vista e a prazo?").setChoiceValues(["Nunca", "Poucas vezes", "Muitas vezes"]).setRequired(true);
  form.addMultipleChoiceItem().setTitle("[E3] Você pretende fazer o Enem?").setChoiceValues(["Sim, já fiz ou vou fazer este ano", "Sim, nos próximos anos", "Ainda não sei", "Não"]).setRequired(true);
  form.addPageBreakItem().setTitle("Bloco F. Perguntas abertas").setHelpText("Escreva com suas palavras. Não há resposta certa.");
  form.addParagraphTextItem().setTitle("[F1] O que mais ajudou você a aprender nas atividades de Matemática Financeira?").setRequired(false);
  form.addParagraphTextItem().setTitle("[F2] O que mais dificultou?").setRequired(false);
  form.addParagraphTextItem().setTitle("[F3] Quando você não lembra uma fórmula, como você começa a resolver um problema? Descreva.").setRequired(false);
  Logger.log('Link de EDIÇÃO (só para a equipe de pesquisa): ' + form.getEditUrl());
  Logger.log('Link para os ESTUDANTES: ' + form.getPublishedUrl());
}
