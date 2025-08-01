// JavaScript para Link da Aula

// Dados de Instrutores e Módulos (ALEATÓRIOS)
const INSTRUCTOR_DATA = [
  {
    "nome": "Carla Oliveira",
    "modulos": [
      { "nome": "exploracaoDigital", "link": "https://sala.reuniao.com/carlaclass" },
      { "nome": "futuroDigital", "link": "https://sala.reuniao.com/carla-avancado" },
      { "nome": "menteLivre", "link": "https://sala.reuniao.com/carla-mente" },
      { "nome": "desafioCerebral", "link": "https://sala.reuniao.com/carla-desafio" },
      { "nome": "redeDeConexoes", "link": "https://sala.reuniao.com/carla-social" },
    ]
  },
  {
    "nome": "João Almeida",
    "modulos": [
      { "nome": "exploracaoDigital", "link": "https://encontro.virtual.com/joao-digital" },
      { "nome": "futuroDigital", "link": "https://encontro.virtual.com/joao-pro" },
      { "nome": "menteLivre", "link": "https://encontro.virtual.com/joao-cognicao" },
      { "nome": "desafioCerebral", "link": "https://encontro.virtual.com/joao-brain" },
    ]
  },
  {
    "nome": "Mariana Souza",
    "modulos": [
      { "nome": "exploracaoDigital", "link": "https://webinar.plataforma.net/mariana-basic" },
      { "nome": "futuroDigital", "link": "https://webinar.plataforma.net/mariana-expert" },
      { "nome": "menteLivre", "link": "https://webinar.plataforma.net/mariana-mental" },
      { "nome": "desafioCerebral", "link": "https://webinar.plataforma.net/mariana-top" },
    ]
  },
  {
    "nome": "Pedro Rocha",
    "modulos": [
      { "nome": "menteLivre", "link": "https://meet.conexoes.org/pedro-mente" },
      { "nome": "desafioCerebral", "link": "https://meet.conexoes.org/pedro-cerebro" },
      { "nome": "redeDeConexoes", "link": "https://meet.conexoes.org/pedro-net" },
    ]
  },
  {
    "nome": "Sofia Fernandes",
    "modulos": [
      { "nome": "exploracaoDigital", "link": "https://aula.online.academy/sofia-tech" },
      { "nome": "futuroDigital", "link": "https://aula.online.academy/sofia-avancada" },
      { "nome": "cliqueCriativo", "link": "https://aula.online.academy/sofia-foto" },
    ]
  },
  {
    "nome": "Ricardo Mendes",
    "modulos": [
      { "nome": "tecerSonhos", "link": "https://croche.arte.br/ricardo-croche" },
    ]
  },
  {
    "nome": "Gabriela Castro",
    "modulos": [
      { "nome": "exploracaoDigital", "link": "https://sala.web.app/gabi-digital" },
      { "nome": "futuroDigital", "link": "https://sala.web.app/gabi-master" },
      { "nome": "menteLivre", "link": "https://sala.web.app/gabi-mentes" },
      { "nome": "desafioCerebral", "link": "https://sala.web.app/gabi-cognicao" },
      { "nome": "redeDeConexoes", "link": "https://sala.web.app/gabi-redes" },
      { "nome": "bolsoInteligente", "link": "https://sala.web.app/gabi-financas" },
    ]
  },
  {
    "nome": "Lucas Costa",
    "modulos": [
      { "nome": "exploracaoDigital", "link": "https://encontro.tech.live/lucas-inov" },
      { "nome": "futuroDigital", "link": "https://encontro.tech.live/lucas-futuro" },
      { "nome": "pratoSaudavel", "link": "https://encontro.tech.live/lucas-nutri" },
      { "nome": "saborCriativo", "link": "https://encontro.tech.live/lucas-culi" },
    ]
  },
  {
    "nome": "Beatriz Lima",
    "modulos": [
      { "nome": "exploracaoDigital", "link": "https://plataforma.estudio.io/beatriz-web" },
      { "nome": "futuroDigital", "link": "https://plataforma.estudio.io/beatriz-data" },
      { "nome": "corpoEmMovimento", "link": "https://plataforma.estudio.io/beatriz-fit" },
      { "nome": "ritmoEmocao", "link": "https://plataforma.estudio.io/beatriz-danca" },
    ]
  },
  {
    "nome": "Felipe Gomes",
    "modulos": [
      { "nome": "viagemVirtual", "link": "https://explore.mundo.xyz/felipe-turismo" },
      { "nome": "exploracaoDigital", "link": "https://explore.mundo.xyz/felipe-digital" },
      { "nome": "futuroDigital", "link": "https://explore.mundo.xyz/felipe-ia" },
    ]
  },
  {
    "nome": "Isabela Santos",
    "modulos": [
      { "nome": "exploracaoDigital", "link": "https://conexao.global.net/isabela-online" },
      { "nome": "futuroDigital", "link": "https://conexao.global.net/isabela-info" },
      { "nome": "verdeUrbano", "link": "https://conexao.global.net/isabela-plantas" },
    ]
  },
  {
    "nome": "Gustavo Pereira",
    "modulos": [
      { "nome": "telaDigital", "link": "https://arte.criativa.app/gustavo-desenho" },
      { "nome": "exploracaoDigital", "link": "https://arte.criativa.app/gustavo-app" },
      { "nome": "futuroDigital", "link": "https://arte.criativa.app/gustavo-codigo" }
    ],
  },
  {
    "nome": "Daniela Neves",
    "modulos": [
      { "nome": "cantosDaAlma", "link": "https://coral.online.br/daniela-voz" }
    ],
  }
];


// Gerar mensagem
function gerarMensagem() {
  const dataInput = DOM.obter('dataAula').value;
  const instrutorSelect = DOM.obter('instrutor').value; // Get selected instructor
  const moduloSelect = DOM.obter('modulo').value;
  const linkInput = DOM.obter('linkMeet').value.trim(); // Get link from hidden input

  // Validar campos
  const validacao = Utils.validarCampos({
    'Data da aula': dataInput,
    'Instrutor(a)': instrutorSelect, // Validate instructor
    'Módulo': moduloSelect,
    'Link da Sala': linkInput // Validate the actual link
  });

  if (!validacao.valido) {
    DOM.definirConteudo('mensagem', 'Por favor, preencha todos os campos.');
    Utils.mostrarNotificacao('Por favor, preencha todos os campos.', 'warning');
    return;
  }

  // Validar se o link parece ser um URL válido
  if (!isValidURL(linkInput)) {
    DOM.definirConteudo('mensagem', 'O link informado não parece ser um URL válido. Verifique!');
    Utils.mostrarNotificacao('O link informado não parece ser um URL válido. Verifique!', 'warning');
    return;
  }

  const dataFormatada = Utils.formatarData(dataInput);

  // Mapeamento de Emojis (atualizado para os novos nomes/chaves de módulo)
  const emojis = {
    'exploracaoDigital': '💻',
    'menteLivre': '🧠',
    'redeDeConexoes': '🤝',
    'bolsoInteligente': '💸',
    'saborCriativo': '🍝',
    'ritmoEmocao': '🕺',
    'pratoSaudavel': '🥗',
    'tecerSonhos': '🧶',
    'telaDigital': '🖌️',
    'verdeUrbano': '🌱',
    'cliqueCriativo': '📷',
    'corpoEmMovimento': '🤸',
    'performanceTotal': '🏋️',
    'cantosDaAlma': '🎶',
    'futuroDigital': '🚀',
    'desafioCerebral': '🧩',
    'viagemVirtual': '🗺️',
  };

  const emojiModulo = emojis[moduloSelect] || ''; // Obtém emoji, padrão para string vazia se não encontrado

  // Construção da mensagem com os novos textos e placeholders
  const mensagem = `É hora do seu aprendizado! 🗓️ - ${dataFormatada}\n\n*${MODULOS_DATA[moduloSelect].nome}* ${emojiModulo}\n\nConecte-se à sua aula agora - Toque no link abaixo 👇🏼\n*${linkInput}*`; // Usado MODULOS_DATA para obter o nome completo

  // Correção: Use .value para textarea
  DOM.obter('mensagem').value = mensagem;
  Utils.mostrarNotificacao('Link da aula gerado com sucesso!', 'success');
}

// Validar URL (mantida a mesma)
function isValidURL(string) {
  try {
    new URL(string);
    return true;
  } catch (_) {
    // Verificar se pelo menos parece com um link
    const urlPattern = /^(https?:\/\/)[\da-z\.-]+\.([a-z\.]{2,6})([\/\\\w \.-]*)*\/?$/i; // Added i flag for case-insensitivity
    return urlPattern.test(string);
  }
}

// Copiar mensagem (mantida a mesma)
async function copiarMensagem() {
  // Correção: Use .value para textarea
  const texto = DOM.obter('mensagem').value;

  if (!texto || texto.trim() === '') {
    Utils.mostrarNotificacao('Nada para copiar, gere o link primeiro!', 'warning');
    return;
  }

  await Clipboard.copiar(texto);
}

// Limpar mensagem (mantida a mesma)
function limparCampos() {
  DOM.obter('dataAula').value = Utils.obterDataAtual();
  DOM.obter('instrutor').value = ''; // Limpa o instrutor selecionado
  DOM.obter('modulo').innerHTML = '<option value="" disabled selected>Selecione o curso</option>'; // Reseta as opções do módulo
  DOM.obter('modulo').value = '';
  DOM.obter('linkMeet').value = ''; // Limpa o input do link escondido
  // Correção: Use .value para textarea
  DOM.obter('mensagem').value = '';
  Utils.mostrarNotificacao('Campos resetados!', 'info');
}


// Popular dropdown de instrutores e lidar com seleção de módulo/link (atualizado)
document.addEventListener('DOMContentLoaded', function () {
  const instrutorSelect = DOM.obter('instrutor');
  const moduloSelect = DOM.obter('modulo');
  const linkMeetInput = DOM.obter('linkMeet');

  // Popular dropdown de instrutores em ordem alfabética
  const uniqueInstructors = [...new Set(INSTRUCTOR_DATA.map(i => i.nome))].sort(); // Classifica instrutores alfabeticamente
  uniqueInstructors.forEach(instrutor => {
    const option = document.createElement('option');
    option.value = instrutor;
    option.textContent = instrutor;
    instrutorSelect.appendChild(option);
  });

  // Event listener para seleção de instrutor
  instrutorSelect.addEventListener('change', function () {
    const selectedInstructorName = this.value;
    moduloSelect.innerHTML = '<option value="" disabled selected>Selecione o curso</option>'; // Reseta as opções do módulo
    moduloSelect.value = ''; // Limpa o módulo selecionado
    linkMeetInput.value = ''; // Limpa o link

    if (selectedInstructorName) {
      const instructorData = INSTRUCTOR_DATA.find(i => i.nome === selectedInstructorName); // Encontra os dados do instrutor
      if (instructorData) {
        // Classifica os módulos alfabeticamente pelo nome antes de popular
        // Agora, precisamos mapear as chaves dos módulos de volta para seus nomes completos para exibição no dropdown
        const sortedModules = instructorData.modulos.slice().sort((a, b) => {
            const nameA = MODULOS_DATA[a.nome] ? MODULOS_DATA[a.nome].nome : a.nome;
            const nameB = MODULOS_DATA[b.nome] ? MODULOS_DATA[b.nome].nome : b.nome;
            return nameA.localeCompare(nameB);
        });
        sortedModules.forEach(mod => {
          const option = document.createElement('option');
          option.value = mod.nome; // Armazena a chave do módulo como valor
          option.textContent = MODULOS_DATA[mod.nome].nome; // Exibe o nome completo do módulo
          moduloSelect.appendChild(option);
        });
      }
    }
  });

  // Event listener para seleção de módulo
  moduloSelect.addEventListener('change', function () {
    const selectedInstructorName = instrutorSelect.value;
    const selectedModuleKey = this.value; // Obtém a chave do módulo do valor
    linkMeetInput.value = ''; // Limpa o link

    if (selectedInstructorName && selectedModuleKey) {
      const instructorData = INSTRUCTOR_DATA.find(i => i.nome === selectedInstructorName); // Encontra os dados do instrutor
      if (instructorData) {
        const module = instructorData.modulos.find(mod => mod.nome === selectedModuleKey); // Encontra o módulo e seu link usando a chave
        if (module) {
          linkMeetInput.value = module.link;
        } else {
          Utils.mostrarNotificacao('Link da sala não encontrado para o curso selecionado.', 'warning');
        }
      }
    }
  });

  // Inicializa o campo de data ao carregar
  const camposData = document.querySelectorAll('input[type="date"]');
  camposData.forEach(campo => {
    if (!campo.value) {
      campo.value = Utils.obterDataAtual();
    }
  });

  // Adiciona eventos de hover para melhor UX
  const botoes = document.querySelectorAll('button, .btn');
  botoes.forEach(botao => {
    botao.addEventListener('mouseenter', function () {
      this.style.transform = 'translateY(-2px)';
    });

    botao.addEventListener('mouseleave', function () {
      if (!this.disabled) {
        this.style.transform = '';
      }
    });
  });

  // Alternância de Tema Claro/Escuro
  const botaoTema = document.getElementById('btn-tema');
  const temaAtual = localStorage.getItem('tema');

  if (temaAtual === 'escuro') {
    document.body.classList.add('modo-escuro');
  }

  if (botaoTema) {
    botaoTema.addEventListener('click', () => {
      document.body.classList.toggle('modo-escuro');
      const novoTema = document.body.classList.contains('modo-escuro') ? 'escuro' : 'claro';
      localStorage.setItem('tema', novoTema);
    });
  }
});