// JavaScript para Mensagens de Bom Dia

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
  const moduloSelect = DOM.obter('modulo');
  // Ajuste aqui: aulaSelect não é mais um select fixo no HTML, mas será gerado dinamicamente.
  // Vamos carregar as aulas iniciais para garantir o estado correto ao carregar a página.
  if (moduloSelect) {
    moduloSelect.addEventListener('change', carregarAulas);
    // Chama carregarAulas uma vez para configurar o campo de aula inicialmente
    carregarAulas();
  }
});

// Carregar aulas do módulo selecionado
function carregarAulas() {
  const moduloSelecionado = DOM.obter('modulo').value;
  const aulaInputContainer = DOM.obter('aula-input-container'); // Novo contêiner
  aulaInputContainer.innerHTML = ''; // Limpa o conteúdo atual do contêiner

  let aulaElement; // Variável para armazenar o elemento de aula (select ou input)

  if (!moduloSelecionado) {
    aulaElement = document.createElement('select');
    aulaElement.id = 'aula';
    aulaElement.disabled = true;
    aulaElement.innerHTML = '<option value="">-- Selecione uma aula --</option>';
    aulaInputContainer.appendChild(aulaElement);
    DOM.definirConteudo('mensagem', '');
    return;
  }

  // Lógica específica para o módulo "Exploração Digital Essencial" (antigo "Ensino das Tecnologias Digitais")
  if (moduloSelecionado === 'exploracaoDigital') { // Chave atualizada
    aulaElement = document.createElement('select');
    aulaElement.id = 'aula'; // O ID continua sendo 'aula'
    aulaElement.innerHTML = '<option value="">-- Escolha uma etapa --</option>'; // Opção padrão para tecnologias
    aulaElement.disabled = false; // Habilita o select

    const aulasExploracaoDigital = [ // Nome da variável atualizado
      { value: 'etapa_inicial', text: 'Etapa Inicial (Aulas 01)' },
      { value: 'etapa_intermediaria', text: 'Etapa Intermediária (Aulas 02 a 10)' },
      { value: 'etapa_avancada', text: 'Etapa Avançada (Aulas 11 em diante)' }
    ];

    aulasExploracaoDigital.forEach(aula => { // Nome da variável atualizado
      const option = document.createElement('option');
      option.value = aula.value;
      option.textContent = aula.text;
      aulaElement.appendChild(option);
    });
  } else {
    // Lógica para outros módulos (campo fixo)
    aulaElement = document.createElement('input');
    aulaElement.id = 'aula'; // O ID continua sendo 'aula'
    aulaElement.type = 'text';
    aulaElement.value = 'Horário do Encontro'; // Texto fixo
    aulaElement.readOnly = true; // Torna o campo somente leitura
    // Opcional: adicionar uma classe para estilizar este campo fixo, se necessário
    aulaElement.classList.add('fixed-aula-input');
  }

  aulaInputContainer.appendChild(aulaElement); // Adiciona o elemento criado ao contêiner
  DOM.definirConteudo('mensagem', ''); // Limpa a mensagem ao carregar novas aulas
}

// Gerar mensagem
function gerarMensagem() {
  const modulo = DOM.obter('modulo').value;
  const aulaElement = DOM.obter('aula'); // Obter o elemento dinâmico (select ou input)
  const aulaSelecionada = aulaElement ? aulaElement.value : ''; // Obter o valor do elemento
  const data = DOM.obter('data').value;
  const hora = DOM.obter('hora').value;

  // Validar campos
  let camposParaValidar = {
    'Módulo': modulo,
    'Data': data,
    'Hora': hora
  };

  // A aula só é obrigatória se o módulo for "Exploração Digital Essencial"
  if (modulo === 'exploracaoDigital') { // Chave atualizada
    // Para o módulo de tecnologias, precisamos que uma aula seja de fato selecionada
    if (aulaSelecionada === '-- Escolha uma etapa --' || aulaSelecionada === '') {
        camposParaValidar['Aula'] = ''; // Força a validação como vazia se a opção padrão for selecionada
    } else {
        camposParaValidar['Aula'] = aulaSelecionada;
    }
  }

  const validacao = Utils.validarCampos(camposParaValidar);

  if (!validacao.valido) {
    DOM.definirConteudo('mensagem', 'Por favor, preencha todos os campos obrigatórios.');
    Utils.mostrarNotificacao('Por favor, preencha todos os campos obrigatórios.', 'warning');
    return;
  }

  const moduloData = MODULOS_DATA[modulo];
  const moduloNome = moduloData.nome;
  const diaSemana = Utils.obterDiaSemana(data);
  const dataFormatada = Utils.formatarData(data);

  let mensagem;

  // Lógica de mensagens para o módulo "Exploração Digital Essencial"
  if (modulo === 'exploracaoDigital') { // Chave atualizada
    if (aulaSelecionada === 'etapa_inicial') {
      mensagem = `Bem-vindos ao universo digital! 🌐\n\n`;
      mensagem += `Hoje é nosso *ENCONTRO DE BOAS-VINDAS* online! Prepare-se para um dia cheio de novidades:\n\n`;
      mensagem += `⏰ *Horário do Início:* ${hora}\n\n`;
      mensagem += `O link da nossa sala de conexão será enviado em breve! Fique atento!\n\n`;
      mensagem += `💡 Para otimizar seu aprendizado, dê uma olhada no *GUIA RÁPIDO DO ALUNO* a partir da página *12*.`; // Texto aleatório
    } else if (aulaSelecionada === 'etapa_intermediaria') {
      mensagem = `☀️ Bom dia, exploradores digitais! Lembrete: hoje tem mais uma jornada no *${moduloNome}*!\n\n`;
      mensagem += `🗓 ${diaSemana}, ${dataFormatada}\n`;
      mensagem += `⏰ Hora: ${hora}\n`;
      mensagem += `\n🔗 Para garantir o acesso, consulte o *MANUAL DO PARTICIPANTE* nas páginas 20 e 21.\n`; // Texto aleatório
      mensagem += `\nContamos com sua presença! 💻✨`; // Texto aleatório
    } else if (aulaSelecionada === 'etapa_avancada') {
      mensagem = `☀️ Bom dia, mestres digitais! Lembrete: hoje é dia de aprofundar no *${moduloNome}*!\n\n`;
      mensagem += `🗓 ${diaSemana}, ${dataFormatada}\n`;
      mensagem += `⏰ Hora: ${hora}\n`;
      mensagem += `\nContamos com sua presença para mais um dia de descobertas! 🚀💡`; // Texto aleatório
    } else {
      mensagem = 'Por favor, selecione uma etapa válida para o módulo de Exploração Digital Essencial.'; // Texto atualizado
      Utils.mostrarNotificacao(mensagem, 'warning');
      return;
    }
  } else {
    // Lógica existente para outros módulos
    mensagem = `☀️ Olá, turma! Lembrete: hoje é dia de mais um encontro do *${moduloNome}*!\n\n`;
    mensagem += `🗓 ${diaSemana}, ${dataFormatada}\n`;
    mensagem += `⏰ Hora: ${hora}\n`;
    mensagem += `\nAguardamos todos vocês para uma aula incrível! ✨`; // Texto aleatório
  }

  DOM.definirConteudo('mensagem', mensagem);
  Utils.mostrarNotificacao('Mensagem de bom dia gerada!', 'success');
}

// Copiar mensagem
async function copiarMensagem() {
  const texto = DOM.obter('mensagem').textContent;

  if (!texto || texto.trim() === '') {
    Utils.mostrarNotificacao('Nenhuma mensagem para copiar!', 'warning');
    return;
  }

  await Clipboard.copiar(texto);
}

// Limpar campos
function limparCampos() {
  DOM.obter('modulo').value = '';
  const aulaInputContainer = DOM.obter('aula-input-container');
  aulaInputContainer.innerHTML = `
    <select id="aula" disabled>
      <option value="">-- Selecione uma etapa --</option>
    </select>
  `; // Reinicia o contêiner para o select desabilitado padrão
  DOM.obter('data').value = Utils.obterDataAtual();
  DOM.obter('hora').value = '';
  DOM.definirConteudo('mensagem', '');

  Utils.mostrarNotificacao('Campos limpos!', 'info');
}