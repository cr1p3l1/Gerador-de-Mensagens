// JavaScript para Atividades Pendentes

let aulasAtuais = [];

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
  const moduloSelect = DOM.obter('modulo');

  if (moduloSelect) {
    moduloSelect.addEventListener('change', carregarAulas);
  }
});

// Carregar aulas do módulo selecionado
function carregarAulas() {
  const moduloSelecionado = DOM.obter('modulo').value;
  const container = DOM.obter('aulas-container');

  // Limpar container
  container.innerHTML = '';
  aulasAtuais = [];

  if (!moduloSelecionado) {
    container.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: #888; margin: 20px;">Escolha um curso para ver as atividades pendentes!</p>';
    return;
  }

  // Obter dados do módulo
  const moduloData = MODULOS_DATA[moduloSelecionado];
  if (!moduloData) {
    container.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: #f44336; margin: 20px;">Curso não encontrado! Verifique a seleção.</p>';
    return;
  }

  aulasAtuais = moduloData.aulas;

  // Criar elementos para cada aula
  aulasAtuais.forEach((aula, index) => {
    const aulaDiv = document.createElement('div');
    aulaDiv.className = 'aula-item';

    const input = document.createElement('input');
    input.type = 'checkbox'; // Alterado para checkbox
    input.name = 'aulaSelecionada';
    input.id = `aula${index}`;
    input.value = index;

    const label = document.createElement('label');
    label.htmlFor = `aula${index}`;
    label.textContent = `AULA ${String(aula.numero).padStart(2, '0')} - ${aula.titulo}`;

    // Adicionar evento de clique no div inteiro
    aulaDiv.addEventListener('click', function() {
      const checkboxesMarcados = document.querySelectorAll('input[name="aulaSelecionada"]:checked').length;

      // Se o checkbox atual não estiver marcado e já houver 2 marcados, impede a seleção
      if (!input.checked && checkboxesMarcados >= 2) {
        Utils.mostrarNotificacao('Você pode selecionar no máximo 2 atividades pendentes.', 'warning');
        return;
      }

      input.checked = !input.checked; // Alternar estado do checkbox
      aulaDiv.classList.toggle('selected', input.checked); // Adicionar/remover seleção visual
    });

    // Manter seleção visual se o checkbox estiver inicialmente marcado (útil em alguns cenários)
    input.addEventListener('change', function() {
      aulaDiv.classList.toggle('selected', this.checked);
    });

    aulaDiv.appendChild(input);
    aulaDiv.appendChild(label);
    container.appendChild(aulaDiv);
  });

  // Limpar mensagem anterior
  DOM.definirConteudo('mensagem', '');
  DOM.mostrar('botoes', false);
}

// Gerar mensagem
function gerarMensagem() {
  const selecionadas = document.querySelectorAll('input[name="aulaSelecionada"]:checked'); // Alterado para querySelectorAll
  const mensagemDiv = DOM.obter('mensagem');
  const botoesDiv = DOM.obter('botoes');
  const moduloSelect = DOM.obter('modulo');

  if (selecionadas.length === 0) { // Alterado para verificar o comprimento
    DOM.definirConteudo('mensagem', 'Por favor, selecione ao menos uma atividade pendente.');
    DOM.mostrar('botoes', false);
    Utils.mostrarNotificacao('Por favor, selecione ao menos uma atividade.', 'warning');
    return;
  }

  const moduloNome = moduloSelect.selectedOptions[0].textContent;

  // Construir mensagem
  let mensagem = 'Atenção! Você tem algumas atividades aguardando! ⏳\n';
  mensagem += 'Que tal colocarmos tudo em dia hoje? 💪\n\n';
  mensagem += `No Módulo de *${moduloNome}*\n`;
  mensagem += 'Acesse o aplicativo *IDEO Educacional* para concluir as seguintes atividades:\n\n';

  selecionadas.forEach(selecionada => { // Iterar sobre as aulas selecionadas
    const aula = aulasAtuais[selecionada.value];
    mensagem += `📖 _*AULA ${String(aula.numero).padStart(2, '0')}:* ${aula.titulo}_\n`;
    mensagem += `✍️ *TAREFA ${String(aula.numero).padStart(2, '0')}:* ${aula.atividade}\n\n`;
  });

  mensagem += 'Conte conosco para alcançar seus objetivos! 🌟';

  DOM.definirConteudo('mensagem', mensagem);
  DOM.mostrar('botoes', true);

  Utils.mostrarNotificacao('Mensagem de pendência gerada!', 'success');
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

// Limpar mensagem
function limparMensagem() {
  DOM.obter('modulo').value = '';
  DOM.definirHTML('aulas-container', `
    <p style="grid-column: 1 / -1; text-align: center; color: #888; margin: 20px;">
      Escolha um curso para ver as atividades pendentes!
    </p>
  `);
  DOM.definirConteudo('mensagem', '');
  Utils.mostrarNotificacao('Campos limpos com sucesso!', 'info');
}