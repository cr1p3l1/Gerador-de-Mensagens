// Dados e funções comuns para o gerador de mensagens

// Dados dos módulos e aulas
const MODULOS_DATA = {
  // Original: culinaria
  saborCriativo: {
    nome: 'Jornada Culinária Criativa',
    aulas: [
      { numero: 1, titulo: 'Desvendando Temperos e Ervas', atividade: 'Aromas na Cozinha' },
      { numero: 2, titulo: 'Pratos Rápidos e Nutritivos', atividade: 'Mestre do Micro-ondas' },
      { numero: 3, titulo: 'Cozinha sem Desperdício', atividade: 'Reaproveite e Crie' },
      { numero: 4, titulo: 'Pães e Fermentados Artesanais', atividade: 'Pão do Chef' },
      { numero: 5, titulo: 'Técnicas de Grelhados e Assados', atividade: 'O Segredo da Crosta' },
      { numero: 6, titulo: 'Alimentação Consciente e Colorida', atividade: 'Arco-Íris no Prato' },
      { numero: 7, titulo: 'Medidas e Substituições Inteligentes', atividade: 'Ajuste a Receita' },
      { numero: 8, titulo: 'Sobremesas Fit e Deliciosas', atividade: 'Doces do Bem' }
    ]
  },
  // Original: cultivoPlantas
  verdeUrbano: {
    nome: 'Verde Urbano: Cultivo Consciente',
    aulas: [
      { numero: 1, titulo: 'Primeiros Passos com Suas Plantas', atividade: 'Meu Cantinho Natural' },
      { numero: 2, titulo: 'Descobrindo o Mundo Botânico', atividade: 'Herbanário Virtual' },
      { numero: 3, titulo: 'Escolha da Espécie Perfeita', atividade: 'Planta Ideal para o Espaço' },
      { numero: 4, titulo: 'Preparo do Solo e Vasos Inovadores', atividade: 'Jardim Suspenso Criativo' },
      { numero: 5, titulo: 'Nutrição das Plantas e Adubação', atividade: 'Composto Secreto' },
      { numero: 6, titulo: 'Proteção Natural contra Pragas', atividade: 'Guardiões Verdes' },
      { numero: 7, titulo: 'Propagação de Plantas', atividade: 'Novas Vidas no Jardim' },
      { numero: 8, titulo: 'Compostagem Doméstica e Sustentabilidade', atividade: 'Ciclo da Natureza' }
    ]
  },
  // Original: danca
  ritmoEmocao: {
    nome: 'Ritmo e Emoção: A Linguagem do Corpo',
    aulas: [
      { numero: 1, titulo: 'O Despertar do Movimento', atividade: 'Conexão Interior' },
      { numero: 2, titulo: 'Consciência e Postura Corporal', atividade: 'Espelho da Alma' },
      { numero: 3, titulo: 'Dança e Expressão da Confiança', atividade: 'Movimentos Autênticos' },
      { numero: 4, titulo: 'Coordenação e Fluidez Rítmica', atividade: 'O Desafio do Ritmo' },
      { numero: 5, titulo: 'Danças Folclóricas Mundiais', atividade: 'Pelo Mundo do Ritmo' },
      { numero: 6, titulo: 'Improvisação e Criação de Coreografias', atividade: 'Minha Dança Única' },
      { numero: 7, titulo: 'Música e Movimento', atividade: 'Sons que Dançam' },
      { numero: 8, titulo: 'A Dança como Terapia', atividade: 'Liberte-se pelo Movimento' },
      { numero: 9, titulo: 'Emoções em Movimento', atividade: 'Diário Corporal' }
    ]
  },
  // Original: desenhoPintura
  telaDigital: {
    nome: 'A Tela Digital: Desenho e Pintura',
    aulas: [
      { numero: 1, titulo: 'Primeiros Traços no Mundo Digital', atividade: 'Esboço Criativo' },
      { numero: 2, titulo: 'Formas Geométricas na Arte', atividade: 'Compondo a Imagem' },
      { numero: 3, titulo: 'Retratos com Expressão', atividade: 'Olhares que Falam' },
      { numero: 4, titulo: 'Paisagens Virtuais', atividade: 'Horizontes Infinitos' },
      { numero: 5, titulo: 'Cores e Texturas Digitais', atividade: 'Paleta Infinita' },
      { numero: 6, titulo: 'Pintura Abstrata e Contemporânea', atividade: 'Expressão Pura' },
      { numero: 7, titulo: 'Arte Reciclada Digitalmente', atividade: 'Nova Vida para Imagens' },
      { numero: 8, titulo: 'Criações com Ferramentas Digitais', atividade: 'Pincel Virtual' }
    ]
  },
  // Original: desenvolvimentoCognitivo
  menteLivre: {
    nome: 'Mente Livre: Exercícios Cognitivos',
    aulas: [
      { numero: 1, titulo: 'Abertura ao Conhecimento', atividade: 'Entrevista Interativa' },
      { numero: 2, titulo: 'Despertando a Percepção', atividade: 'Caça ao Tesouro Mental' },
      { numero: 3, titulo: 'O Fascínio dos Sentidos', atividade: 'Desafio dos Sentidos' },
      { numero: 4, titulo: 'Foco e Atenção Plena', atividade: 'O Detetive Atento' },
      { numero: 5, titulo: 'Relembrando Histórias', atividade: 'Círculo de Memórias' },
      { numero: 6, titulo: 'Memórias Afetivas e Visuais', atividade: 'Construindo o Álbum' },
      { numero: 7, titulo: 'A Arte de se Comunicar', atividade: 'Teatro da Comunicação' },
      { numero: 8, titulo: 'Gerenciando as Emoções', atividade: 'Termômetro Emocional' },
      { numero: 9, titulo: 'Propósito de Vida', atividade: 'Minha Visão de Futuro' },
      { numero: 10, titulo: 'Quebra-Cabeças Lógicos', atividade: 'A Solução do Enigma' },
      { numero: 11, titulo: 'Ginástica Mental Diária', atividade: 'Cérebro em Ação' }
    ]
  },
  // Original: desenvolvimentoCognitivoAvancado
  desafioCerebral: {
    nome: 'Desafio Cerebral: Potencialize Sua Mente',
    aulas: [
      { numero: 1, titulo: 'Explorando o Autoconhecimento', atividade: 'Meu Mapa Interior' },
      { numero: 2, titulo: 'Cultivando a Autoconfiança', atividade: 'Afirmações de Poder' },
      { numero: 3, titulo: 'Estratégias de Resiliência', atividade: 'Círculo da Superação' },
      { numero: 4, titulo: 'Fortalecendo o Espírito', atividade: 'O Desafio do Crescimento' },
      { numero: 5, titulo: 'Organização e Foco Mental', atividade: 'Mapa Mental Avançado' },
      { numero: 6, titulo: 'Técnicas de Memorização Visual', atividade: 'Palácio da Imaginação' },
      { numero: 7, titulo: 'Navegação Espacial e Orientação', atividade: 'Aventura do Labirinto' },
      { numero: 8, titulo: 'Relações Interpessoais Saudáveis', atividade: 'Simulação de Conflitos' },
      { numero: 9, titulo: 'Mestres das Emoções', atividade: 'Jornada Emocional' },
      { numero: 10, titulo: 'Planejamento de Metas Futuras', atividade: 'Construindo Meu Legado' }
    ]
  },
  // Original: educacaoFinanceira
  bolsoInteligente: {
    nome: 'Bolso Inteligente: Finanças para Todos',
    aulas: [
      { numero: 1, titulo: 'O ABC do Dinheiro', atividade: 'Primeiros Passos Financeiros' },
      { numero: 2, titulo: 'Desmistificando o Orçamento', atividade: 'Verdadeiro ou Falso Financeiro' },
      { numero: 3, titulo: 'Compras Conscientes e Sustentáveis', atividade: 'Meu Hábito de Consumo' },
      { numero: 4, titulo: 'Entendendo Cartões e Crédito', atividade: 'Simulando Compras Online' },
      { numero: 5, titulo: 'Matemática da Riqueza', atividade: 'Cálculo de Juros Simples' },
      { numero: 6, titulo: 'Inflação e o Valor do Dinheiro', atividade: 'O Poder da Pechincha' },
      { numero: 7, titulo: 'Liberte-se das Dívidas', atividade: 'Plano de Reconquista Financeira' },
      { numero: 8, titulo: 'O Hábito de Investir', atividade: 'Minha Poupança Digital' }
    ]
  },
  // Original: fotografia
  cliqueCriativo: {
    nome: 'Clique Criativo: Desvendando a Fotografia',
    aulas: [
      { numero: 1, titulo: 'Conhecendo Sua Câmera', atividade: 'Primeiro Disparo' },
      { numero: 2, titulo: 'História da Imagem', atividade: 'Quiz Visual' },
      { numero: 3, titulo: 'Composição Perfeita', atividade: 'O Olhar do Artista' },
      { numero: 4, titulo: 'As Regras de Ouro da Composição', atividade: 'Enquadramento Magnífico' },
      { numero: 5, titulo: 'Dominando a Luz Natural', atividade: 'Sombras e Reflexos' },
      { numero: 6, titulo: 'Retratos com Personalidade', atividade: 'Emoções Congeladas' },
      { numero: 7, titulo: 'Paisagens que Inspiram', atividade: 'Natureza em Foco' },
      { numero: 8, titulo: 'Fotografia de Rua', atividade: 'O Cotidiano em Imagens' }
    ]
  },
  // Original: ginastica
  corpoEmMovimento: {
    nome: 'Corpo em Movimento: Atividade para a Vida',
    aulas: [
      { numero: 1, titulo: 'Sua Saúde Começa Aqui', atividade: 'Inventário de Hábitos' },
      { numero: 2, titulo: 'Avaliação da Qualidade de Vida', atividade: 'Meu Perfil Saudável' },
      { numero: 3, titulo: 'Diga Adeus ao Sedentarismo', atividade: 'Meu Desafio Diário' },
      { numero: 4, titulo: 'Nutrição Inteligente e Equilibrada', atividade: 'Diário Alimentar Colorido' },
      { numero: 5, titulo: 'Prevenção de Doenças Crônicas', atividade: 'Mitos da Saúde' },
      { numero: 6, titulo: 'Saúde Cardiovascular e Pulmonar', atividade: 'Ritmo do Coração' },
      { numero: 7, titulo: 'Fortalecimento Muscular e Ósseo', atividade: 'Corpo Forte e Leve' },
      { numero: 8, titulo: 'Longevidade e Qualidade de Vida', atividade: 'Círculo da Inspiração' }
    ]
  },
  // Original: ginasticaAvancado
  performanceTotal: {
    nome: 'Performance Total: Desafios Físicos',
    aulas: [
      { numero: 1, titulo: 'Planejamento de Treino Personalizado', atividade: 'Minhas Metas de Força' },
      { numero: 2, titulo: 'Monitoramento de Performance', atividade: 'Medindo Meus Limites' },
      { numero: 3, titulo: 'Treino Aeróbico de Alta Intensidade', atividade: 'Circuito Queima Gordura' },
      { numero: 4, titulo: 'Fortalecimento de Grandes Grupos Musculares', atividade: 'Desafio da Resistência' },
      { numero: 5, titulo: 'Agilidade e Coordenação', atividade: 'Labirinto de Velocidade' },
      { numero: 6, titulo: 'Flexibilidade e Mobilidade Articular', atividade: 'Dança dos Alongamentos' },
      { numero: 7, titulo: 'Postura e Equilíbrio', atividade: 'O Fio Invisível' },
      { numero: 8, titulo: 'Vida Ativa e Bem-Estar', atividade: 'Meu Diário de Conquistas' }
    ]
  },
  // Original: nutricao
  pratoSaudavel: {
    nome: 'O Prato Saudável: Nutrição para o Bem',
    aulas: [
      { numero: 1, titulo: 'Introdução à Alimentação Equilibrada', atividade: 'Meu Cardápio Ideal' },
      { numero: 2, titulo: 'A Jornada dos Nutrientes', atividade: 'Explorando Vitaminas e Minerais' },
      { numero: 3, titulo: 'Compreendendo Hábitos Alimentares', atividade: 'Meu Diário de Alimentos' },
      { numero: 4, titulo: 'Decifrando Rótulos de Alimentos', atividade: 'Detetive do Supermercado' },
      { numero: 5, titulo: 'Controle Glicêmico e Açúcar', atividade: 'O Doce Equilíbrio' },
      { numero: 6, titulo: 'Saúde do Coração e Alimentação', atividade: 'Amigos do Coração' },
      { numero: 7, titulo: 'Alergias e Intolerâncias Alimentares', atividade: 'Cozinha Inclusiva' },
      { numero: 8, titulo: 'Comida para a Mente e o Corpo', atividade: 'Nutrição Emocional' }
    ]
  },
  // Original: tecnologias
  exploracaoDigital: {
    nome: 'Exploração Digital Essencial',
    aulas: [
      { numero: 1, titulo: 'Primeiros Passos na Internet Segura', atividade: 'Navegação sem Riscos' },
      { numero: 2, titulo: 'Aplicativos de Mensagens', atividade: 'Conectando-se Facilmente' },
      { numero: 3, titulo: 'Dominando o App "ChatNet"', atividade: 'Explorando Conversas' },
      { numero: 4, titulo: 'Ferramentas de Reunião Online', atividade: 'Reunião Virtual Sem Complicações' },
      { numero: 5, titulo: 'Personalizando Seu Celular', atividade: 'Minha Tela, Meu Jeito' },
      { numero: 6, titulo: 'Conectando-se ao Wi-Fi', atividade: 'Internet Rápida em Casa' },
      { numero: 7, titulo: 'Recursos Essenciais do Smartphone', atividade: 'Alarmes e Lembretes' },
      { numero: 8, titulo: 'Gerenciando Seus Contatos', atividade: 'Agenda Inteligente' },
      { numero: 9, titulo: 'Organizando Suas Fotos', atividade: 'Memórias Digitais' },
      { numero: 10, titulo: 'Busca Avançada na Web', atividade: 'Encontrando Tudo Online' },
      { numero: 11, titulo: 'Descobrindo o "VideoSphere"', atividade: 'Filmes e Séries na Palma da Mão' },
      { numero: 12, titulo: 'Recursos de Vídeo', atividade: 'Compartilhando Seus Clipes' },
      { numero: 13, titulo: 'Chamadas de Vídeo', atividade: 'Conecte-se com Imagem e Voz' },
      { numero: 14, titulo: 'Organizando Suas Conversas', atividade: 'Limpeza de Bate-Papo' },
      { numero: 15, titulo: 'Compartilhando Contatos Facilmente', atividade: 'Cartão Virtual' },
      { numero: 16, titulo: 'Instalando e Desinstalando Apps', atividade: 'Controle Total do Seu Celular' },
      { numero: 17, titulo: 'O Poder do E-mail', atividade: 'Sua Caixa Postal Digital' },
      { numero: 18, titulo: 'Enviando e Recebendo E-mails', atividade: 'Comunicando-se Profissionalmente' },
      { numero: 19, titulo: 'Aplicativos de Transporte', atividade: 'Viagens Simplificadas' },
      { numero: 20, titulo: 'Códigos QR e Realidade Aumentada', atividade: 'Explorando o Mundo com Seu Celular' },
      { numero: 21, titulo: 'Protegendo Suas Informações', atividade: 'Segurança Online Essencial' },
      { numero: 22, titulo: 'Bancos Digitais no Seu Celular', atividade: 'Finanças na Mão' },
      { numero: 23, titulo: 'Pagamentos Instantâneos (Pix)', atividade: 'Transferências Rápidas e Seguras' },
      { numero: 24, titulo: 'Serviços Públicos Online', atividade: 'Acesso Fácil à Cidadania Digital' },
      { numero: 25, titulo: 'Compras e Entretenimento Online', atividade: 'O Mundo do E-commerce' },
      { numero: 26, titulo: 'Uso Saudável de Dispositivos', atividade: 'Bem-Estar Digital' },
      { numero: 27, titulo: 'Introdução à Inteligência Artificial', atividade: 'Seu Novo Assistente Virtual' }
    ]
  },
  // Original: tecnologiasAvancado
  futuroDigital: {
    nome: 'Futuro Digital: Dominando a Tecnologia',
    aulas: [
      { numero: 1, titulo: 'Seu Portal de Conhecimento Digital', atividade: 'Navegação Avançada' },
      { numero: 2, titulo: 'Diagnóstico de Habilidades Digitais', atividade: 'Meu Nível Tech' },
      { numero: 3, titulo: 'Otimizando Seu Dispositivo', atividade: 'Personalização Extrema' },
      { numero: 4, titulo: 'Fotografia Mobile Profissional', atividade: 'Edição Criativa de Fotos' },
      { numero: 5, titulo: 'Comunicação Multimídia Avançada', atividade: 'Mensagens com Efeito' },
      { numero: 6, titulo: 'Construindo Comunidades Online', atividade: 'Grupos e Fóruns Estratégicos' },
      { numero: 7, titulo: 'Navegação Otimizada e Segura', atividade: 'Explorando a Deep Web (com segurança!)' },
      { numero: 8, titulo: 'Pesquisa por Imagem e Reconhecimento', atividade: 'Detetive Visual' },
      { numero: 9, titulo: 'Mapas e Geotags Avançadas', atividade: 'Descobrindo Rotas Ocultas' },
      { numero: 10, titulo: 'Edição e Produção de Vídeos Online', atividade: 'Meu Curta-Metragem Digital' },
      { numero: 11, titulo: 'Ferramentas de Transmissão de Vídeo', atividade: 'Live Streaming para Iniciantes' },
      { numero: 12, titulo: 'Gerenciamento de Aplicativos e Otimização', atividade: 'Performance Máxima' },
      { numero: 13, titulo: 'Serviços Públicos Digitais Avançados', atividade: 'Cidadania 4.0' },
      { numero: 14, titulo: 'Identidade Digital e Segurança', atividade: 'Assinatura Eletrônica' },
      { numero: 15, titulo: 'Mobilidade Urbana Inteligente', atividade: 'Viagens Autônomas' },
      { numero: 16, titulo: 'Estratégias de Cibersegurança Pessoal', atividade: 'Antivirus Humano' },
      { numero: 17, titulo: 'Transações Financeiras Descentralizadas', atividade: 'Moedas Digitais' },
      { numero: 18, titulo: 'Entretenimento Imersivo Online', atividade: 'Realidade Virtual e Aumentada' },
      { numero: 19, titulo: 'Inteligência Artificial na Prática', atividade: 'Robôs e Automatização' },
      { numero: 20, titulo: 'Equilíbrio Digital e Desintoxicação', atividade: 'Desconectando para Reconectar' }
    ]
  },
  // Original: turismoDigital
  viagemVirtual: {
    nome: 'Viagem Virtual: Explorando o Mundo em Casa',
    aulas: [
      { numero: 1, titulo: 'Destinos dos Sonhos em 360°', atividade: 'Meu Roteiro Imersivo' },
      { numero: 2, titulo: 'Galerias de Arte e Museus Virtuais', atividade: 'Tour Cultural Global' },
      { numero: 3, titulo: 'Grandes Obras de Arte Digitalizadas', atividade: 'Revisitando Clássicos' },
      { numero: 4, titulo: 'Passeios Virtuais por Cidades Famosas', atividade: 'Ruas e Monumentos' },
      { numero: 5, titulo: 'Maravilhas Naturais em Alta Resolução', atividade: 'Parques e Montanhas' },
      { numero: 6, titulo: 'Cultura e Tradições pelo Mundo', atividade: 'Festivais Virtuais' },
      { numero: 7, titulo: 'Patrimônios Históricos Brasileiros', atividade: 'Tesouros Nacionais' },
      { numero: 8, titulo: 'Culturas Indígenas e suas Histórias', atividade: 'Sabedoria Ancestral' }
    ]
  },
  // Original: redesSociais
  redeDeConexoes: {
    nome: 'Rede de Conexões: Redes Sociais',
    aulas: [
      { numero: 1, titulo: 'Bem-Vindos à Era Digital', atividade: 'Meu Perfil Conectado' },
      { numero: 2, titulo: 'Comunidades e Grupos Virtuais', atividade: 'Encontrando Sua Tribo' },
      { numero: 3, titulo: 'Explorando o "AmigoLink"', atividade: 'Configurando Sua Página' },
      { numero: 4, titulo: 'Compartilhando Sua Voz Online', atividade: 'Criando um Post Cativante' },
      { numero: 5, titulo: 'Descobrindo o "VisuGram"', atividade: 'Navegando pelo Feed Visual' },
      { numero: 6, titulo: 'Momentos Rápidos e Criativos', atividade: 'Histórias que Inspiram' },
      { numero: 7, titulo: 'Vídeos Curtos Virais', atividade: 'Criando seu Reels Divertido' },
      { numero: 8, titulo: 'Quadros de Inspiração Visual', atividade: 'Meu Painel de Ideias' }
    ]
  },
  // Original: croche
  tecerSonhos: {
    nome: 'Tecer Sonhos: A Arte do Crochê',
    aulas: [
      { numero: 1, titulo: 'Desvendando os Fios e Agulhas', atividade: 'Primeiras Laçadas' },
      { numero: 2, titulo: 'Pontos Básicos Essenciais', atividade: 'Correntinha e Ponto Baixíssimo' },
      { numero: 3, titulo: 'Acessório de Moda em Crochê', atividade: 'Broche de Flor' },
      { numero: 4, titulo: 'Porta-Fone de Crochê', atividade: 'Proteção para Seus Fones' },
      { numero: 5, titulo: 'Suporte para Tablet', atividade: 'Capa Acolchoada' },
      { numero: 6, titulo: 'Capa para Garrafa Térmica', atividade: 'Estilo no seu Dia' },
      { numero: 7, titulo: 'Decoração para a Cozinha', atividade: 'Descanso de Panela Criativo' },
      { numero: 8, titulo: 'Chaveiro de Bichinho', atividade: 'Amigurumi em Miniatura' }
    ]
  },
  // Original: coral
  cantosDaAlma: {
    nome: 'Cantos da Alma: Coral Comunitário',
    aulas: [
      { numero: 1, titulo: 'Aquecimento Vocal e Postura', atividade: 'Respiração Profunda' },
      { numero: 2, titulo: 'Leitura Musical Simplificada', atividade: 'Desvendando a Partitura' },
      { numero: 3, titulo: 'Harmonias em Grupo', atividade: 'Canção em Conjunto' },
      { numero: 4, titulo: 'Repertório Clássico e Popular', atividade: 'Explorando Melodias' },
      { numero: 5, titulo: 'Músicas do Mundo Contemporâneo', atividade: 'Novas Tendências Sonoras' },
      { numero: 6, titulo: 'Técnicas de Interpretação Vocal', atividade: 'A Emoção na Voz' },
      { numero: 7, titulo: 'Solos e Duetos', atividade: 'O Brilho da Voz Individual' },
      { numero: 8, titulo: 'Grande Apresentação Final', atividade: 'Concerto da Comunidade Musical' }
    ]
  }
};

// Funções utilitárias (mantidas as mesmas, pois são genéricas)
const Utils = {
  // Formatar data para exibição
  formatarData(dataStr) {
    if (!dataStr) return "";
    const meses = [
      "janeiro", "fevereiro", "março", "abril", "maio", "junho",
      "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"
    ];
    const data = new Date(dataStr + "T00:00:00");
    const dia = data.getDate();
    const mes = meses[data.getMonth()];
    return `${dia} de ${mes}`;
  },

  // Capitalizar primeira letra
  capitalizar(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  },

  // Obter data atual no formato YYYY-MM-DD
  obterDataAtual() {
    const hoje = new Date();
    const yyyy = hoje.getFullYear();
    const mm = String(hoje.getMonth() + 1).padStart(2, '0');
    const dd = String(hoje.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  },

  // Obter dia da semana formatado
  obterDiaSemana(dataStr) {
    const data = new Date(dataStr + "T00:00:00");
    return this.capitalizar(data.toLocaleDateString('pt-BR', { weekday: 'long' }));
  },

  // Validar campos obrigatórios
  validarCampos(campos) {
    const camposVazios = [];

    for (const [nome, valor] of Object.entries(campos)) {
      if (valor === undefined || valor === null || String(valor).trim() === '') {

        camposVazios.push(nome);
      }
    }

    return {
      valido: camposVazios.length === 0,
      camposVazios
    };
  },

  // Mostrar notificação
  mostrarNotificacao(mensagem, tipo = 'info') {
    // Criar elemento de notificação
    const notificacao = document.createElement('div');
    notificacao.className = `notificacao notificacao-${tipo}`;
    notificacao.textContent = mensagem;

    // Estilos inline para a notificação
    Object.assign(notificacao.style, {
      position: 'fixed',
      top: '20px',
      right: '20px',
      padding: '15px 20px',
      borderRadius: '6px',
      color: 'white',
      fontWeight: '600',
      zIndex: '9999',
      transform: 'translateX(100%)',
      transition: 'transform 0.3s ease',
      maxWidth: '300px',
      wordWrap: 'break-word'
    });

    // Cores baseadas no tipo
    const cores = {
      success: '#2e7d32',
      error: '#d32f2f',
      warning: '#f57c00',
      info: '#1976d2'
    };

    notificacao.style.backgroundColor = cores[tipo] || cores.info;

    // Adicionar ao DOM
    document.body.appendChild(notificacao);

    // Animar entrada
    setTimeout(() => {
      notificacao.style.transform = 'translateX(0)';
    }, 100);

    // Remover após 3 segundos
    setTimeout(() => {
      notificacao.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (notificacao.parentNode) {
          notificacao.parentNode.removeChild(notificacao);
        }
      }, 300);
    }, 3000);
  }
};

// Funções para manipulação de elementos (mantidas as mesmas)
const DOM = {
  // Obter elemento por ID
  obter(id) {
    return document.getElementById(id);
  },

  // Obter elementos por seletor
  obterTodos(seletor) {
    return document.querySelectorAll(seletor);
  },

  // Definir conteúdo de elemento
  definirConteudo(elemento, conteudo) {
    if (typeof elemento === 'string') {
      elemento = this.obter(elemento);
    }
    if (elemento) {
      elemento.textContent = conteudo;
    }
  },

  // Definir HTML de elemento
  definirHTML(elemento, html) {
    if (typeof elemento === 'string') {
      elemento = this.obter(elemento);
    }
    if (elemento) {
      elemento.innerHTML = html;
    }
  },

  // Mostrar/ocultar elemento
  mostrar(elemento, mostrar = true) {
    if (typeof elemento === 'string') {
      elemento = this.obter(elemento);
    }
    if (elemento) {
      elemento.style.display = mostrar ? 'block' : 'none';
    }
  },

  // Adicionar classe
  adicionarClasse(elemento, classe) {
    if (typeof elemento === 'string') {
      elemento = this.obter(elemento);
    }
    if (elemento) {
      elemento.classList.add(classe);
    }
  },

  // Remover classe
  removerClasse(elemento, classe) {
    if (typeof elemento === 'string') {
      elemento = this.obter(elemento);
    }
    if (elemento) {
      elemento.classList.remove(classe);
    }
  }
};

// Funções para clipboard (mantidas as mesmas)
const Clipboard = {
  // Copiar texto para clipboard
  async copiar(texto) {
    try {
      await navigator.clipboard.writeText(texto);
      Utils.mostrarNotificacao('Mensagem copiada com sucesso!', 'success');
      return true;
    } catch (err) {
      // Fallback para navegadores mais antigos
      try {
        const textArea = document.createElement('textarea');
        textArea.value = texto;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        textArea.remove();
        Utils.mostrarNotificacao('Mensagem copiada com sucesso!', 'success');
        return true;
      } catch (fallbackErr) {
        Utils.mostrarNotificacao('Erro ao copiar mensagem. Tente selecionar e copiar manualmente.', 'error');
        return false;
      }
    }
  }
};

// Inicialização comum (mantida a mesma)
document.addEventListener('DOMContentLoaded', function () {
  // Definir data atual em campos de data
  const camposData = document.querySelectorAll('input[type="date"]');
  camposData.forEach(campo => {
    if (!campo.value) {
      campo.value = Utils.obterDataAtual();
    }
  });

  // Adicionar eventos de hover para melhor UX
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
});
// Alternância de Tema Claro/Escuro (mantida a mesma)
document.addEventListener('DOMContentLoaded', () => {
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