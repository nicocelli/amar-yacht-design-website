/**
 * Textos do site em português — a versão de referência.
 *
 * Os outros idiomas (en.ts, es.ts, it.ts) seguem exatamente esta estrutura: se um
 * texto novo entrar aqui e faltar em algum deles, o `npm run build` avisa.
 *
 * As chaves de `tipos`, `naturezas`, `ambientes` e `categorias` são os valores usados
 * nos arquivos de conteúdo (sempre em português); à direita está o que aparece na tela.
 */
export const pt = {
  marca: {
    linha: 'Interiores · Refit · Personalização',
    /** Linha de posicionamento da apresentação oficial. */
    tagline: 'Projetamos espaços a bordo que unem estética, funcionalidade e experiência.',
    /**
     * Frase-âncora da marca: está na bio do Instagram e fecha o post de lançamento.
     * É o fio condutor do site — abre a página e alimenta meta description e JSON-LD.
     */
    ancora: 'Seu barco pode ser o seu lugar favorito.',
    assinatura: ['Design considerado.', 'Experiências duradouras.'],
    papel: 'Designer de Interiores',
    local: 'Santa Catarina, Brasil',
    pais: 'Brasil',
  },
  seo: {
    descricaoNegocio:
      'Estúdio de design especializado em interiores náuticos, projetos e refit de embarcações.',
    temas: [
      'Design de interiores náuticos',
      'Refit de embarcações',
      'Layout e otimização de espaços a bordo',
      'Marcenaria náutica',
    ],
    catalogo: 'Serviços A·MAR Yacht Design',
    ofertas: [
      'Projetos de interiores náuticos',
      'Refit de embarcações',
      'Layout e otimização de espaços',
      'Consultoria de materiais e acabamentos',
    ],
    inicioTitulo: 'A·MAR Yacht Design | Interiores náuticos, refit e personalização de embarcações',
    inicioDescricao:
      'Seu barco pode ser o seu lugar favorito. Estúdio de design especializado em interiores náuticos, projetos e refit de embarcações em Santa Catarina.',
  },
  nav: {
    sobre: 'Sobre',
    interiores: 'Interiores',
    refit: 'Refit',
    antesDepois: 'Antes e depois',
    metodo: 'Método',
    projetos: 'Projetos',
    blog: 'Blog',
    parcerias: 'Parcerias',
    contato: 'Contato',
    iniciar: 'Iniciar um projeto',
    irInicio: 'A·MAR Yacht Design, ir para o início',
    principal: 'Navegação principal',
    rodape: 'Rodapé',
    abrir: 'Abrir menu',
    fechar: 'Fechar menu',
    pular: 'Pular para o conteúdo',
    idioma: 'Idioma',
  },
  whatsappDireto: 'Olá! Vim pelo site da A·MAR e gostaria de conversar sobre um projeto.',
  hero: {
    manha: 'Bom dia',
    tarde: 'Boa tarde',
    noite: 'Boa noite',
    luz: 'a luz a bordo muda com o dia',
    oQueFazemos: 'O que fazemos',
    proximaFoto: 'Ver a próxima foto da coleção',
    fotos: {
      entardecer:
        'Área de estar externa de um iate ao entardecer, com estofaria em tecido claro e vista para águas calmas.',
      interior:
        'Interior de embarcação com almofadas em linho, marcenaria em madeira e vista para a marina.',
      aerea: 'Vista aérea de um veleiro fundeado sobre água escura e calma.',
      detalhe: 'Detalhe de cabos náuticos sobre convés de teca em luz de fim de tarde.',
    },
  },
  sobre: {
    chapeu: 'Sobre a A·MAR',
    titulo: 'Transformar o jeito de viver a bordo.',
    abertura:
      'Somos um estúdio de design especializado em interiores náuticos, projetos e refit de embarcações, com uma abordagem que combina estética, funcionalidade, conforto e escolhas adequadas ao ambiente marítimo.',
    p1: 'Cada projeto é pensado de forma individual, considerando não apenas o espaço disponível, mas também a forma como cada embarcação é vivida.',
    p2: 'Nosso objetivo é criar interiores que façam sentido para o proprietário, valorizem a embarcação e tornem a experiência a bordo mais confortável, prática e memorável.',
    retrato: 'Retrato de',
  },
  interiores: {
    chapeu: 'Projetos de interiores náuticos',
    titulo: 'Soluções personalizadas para dentro e fora da embarcação.',
    texto:
      'Desenvolvimento de soluções personalizadas para ambientes internos e externos da embarcação. São cinco frentes que se articulam em um único projeto.',
    conversar: 'Conversar sobre o seu barco',
    /** As cinco frentes do projeto de interiores náuticos (deck, pág. 3). */
    servicos: [
      {
        title: 'Layout e otimização de espaços',
        body: 'Melhor aproveitamento de circulação, armazenamento e áreas de convivência.',
      },
      {
        title: 'Materiais e revestimentos',
        body: 'Seleção de materiais adequados ao uso náutico, considerando resistência, manutenção, conforto e estética.',
      },
      {
        title: 'Marcenaria e mobiliário',
        body: 'Desenvolvimento e atualização de elementos sob medida para o ambiente a bordo.',
      },
      {
        title: 'Iluminação',
        body: 'Estudo da iluminação funcional e de ambientação para diferentes momentos de uso da embarcação.',
      },
      {
        title: 'Cores, tecidos e acabamentos',
        body: 'Composição de interiores coerentes com o estilo da embarcação e com o perfil do proprietário.',
      },
    ],
  },
  refit: {
    titulo: 'Renovar sem perder a essência da embarcação.',
    texto:
      'Muitas vezes o barco não ficou ruim. Ele deixou de acompanhar a forma como você vive hoje. A A·MAR desenvolve desde reformas completas até intervenções pontuais.',
    fotoAlt: 'Escada em teca vista de cima, com acabamento náutico em réguas claras.',
    /**
     * Intervenções de refit (deck, pág. 4).
     *
     * A lista original do deck tem dez itens. Por decisão da marca, dois saíram do
     * site para encurtar a seção: "Renovação de estofados internos e externos"
     * (que já é o assunto do comparador antes/depois) e "Reorganização de
     * ambientes". Seguem valendo na apresentação.
     */
    itens: [
      'Troca de revestimentos',
      'Atualização de pisos',
      'Reforma de marcenaria',
      'Modernização da iluminação',
      'Atualização de acabamentos e ferragens',
      'Decoração e ambientação',
      'Revitalização estética de interiores',
      'Acompanhamento da execução',
    ],
    fecho:
      'Cada intervenção é pensada considerando as características técnicas da embarcação e o resultado desejado pelo proprietário. Por isso, antes de perguntar o que vamos trocar, costumamos perguntar o que vale a pena manter.',
  },
  antesDepois: {
    chapeu: 'Antes e depois',
    titulo: 'O mesmo barco, outra forma de viver a bordo.',
    texto:
      'Nenhuma mudança na estrutura ou no layout da embarcação. O que muda é a estofaria, o piso e a ambientação. Decisões de superfície que reescrevem a percepção do espaço inteiro.',
    nota: 'As imagens de “depois” são simulações do projeto.',
    arraste: 'Arraste para comparar',
    antes: 'Antes',
    depois: 'Depois',
    comparar: 'Comparar antes e depois',
    salao: {
      nome: 'Salão principal',
      resumo: 'Proposta de novo piso e nova estofaria. Layout e marcenaria permanecem como estão.',
      antes: 'Salão antes do refit: sofá em couro creme e piso revestido em carpete bege.',
      depois:
        'Simulação do mesmo salão depois do refit: sofá em tecido claro texturizado e piso em madeira escura.',
    },
    cockpit: {
      nome: 'Cockpit',
      resumo: 'Proposta de estofaria em tecido náutico claro e piso em teca no lugar do carpete.',
      antes: 'Cockpit antes do refit: estofados em vinil branco e piso revestido em carpete cinza.',
      depois:
        'Simulação do mesmo cockpit depois do refit: estofados em tecido claro com almofadas azuis e piso em teca.',
    },
  },
  metodo: {
    chapeu: 'Nossa forma de projetar',
    titulo: 'Design que começa pela experiência.',
    usoTitulo: 'Entender o uso',
    usoTexto:
      'Antes de escolher materiais ou definir acabamentos, buscamos compreender como o proprietário utiliza sua embarcação.',
    usoFecho:
      'Cada forma de viver o barco exige decisões diferentes. Por isso, nossos projetos partem de três princípios.',
    /** Formas de viver o barco que abrem o método (deck, pág. 5). */
    usos: [
      'Receber amigos',
      'Passar finais de semana a bordo',
      'Viajar com a família',
      'Navegar por longos períodos',
      'Relaxar',
    ],
    /** Os três princípios de projeto (deck, pág. 5). */
    principios: [
      {
        title: 'Função',
        body: 'O espaço precisa funcionar bem em movimento e aproveitar cada centímetro disponível.',
      },
      {
        title: 'Conforto',
        body: 'Materiais, iluminação, ergonomia e organização precisam contribuir para uma experiência agradável a bordo.',
      },
      {
        title: 'Identidade',
        body: 'O interior deve refletir o estilo de quem utiliza a embarcação, e não apenas seguir tendências.',
      },
    ],
    fecho:
      'Quando o projeto está bem resolvido, você sente antes de conseguir explicar. Talvez o verdadeiro luxo esteja aí: em estar bem no espaço sem precisar pensar sobre ele.',
  },
  contato: {
    chapeu: 'Contato',
    titulo: 'Vamos conversar sobre a sua embarcação.',
    texto:
      'Conte um pouco sobre o barco e sobre como você o utiliza. Respondemos com os próximos passos e o que é necessário para começar.',
    nome: 'Nome',
    nomeDica: 'Como podemos te chamar',
    barco: 'Embarcação',
    barcoDica: 'Modelo e tamanho',
    tipo: 'Tipo de projeto',
    selecione: 'Selecione',
    /** Opções do formulário de contato. */
    tipos: [
      'Projeto de interiores',
      'Refit completo',
      'Intervenção pontual',
      'Layout e otimização',
      'Ainda não sei / quero conversar',
    ],
    vive: 'Como você vive o barco?',
    viveDica: 'Finais de semana em família, viagens longas, receber amigos…',
    erro: 'Preencha o nome e o tipo de projeto para continuar.',
    enviar: 'Enviar pelo WhatsApp',
    email: 'E-mail',
    atendimento: 'Atendimento',
    /** Mensagem que o formulário monta no WhatsApp. */
    msgSaudacao: 'Olá, A·MAR! Vim pelo site.',
    msgVive: 'Como vivo o barco',
  },
  parcerias: {
    titulo: 'Uma rede de profissionais para entregar melhores projetos.',
    texto:
      'Acreditamos que um bom projeto náutico depende da integração entre design, execução e conhecimento técnico. Nosso objetivo é participar desse ecossistema criando soluções que agreguem valor tanto para o proprietário quanto para a própria embarcação.',
    propor: 'Propor uma parceria',
    /** Rede de parceiros (deck, pág. 6). */
    lista: [
      'Marinas',
      'Estaleiros',
      'Brokers e empresas de venda de embarcações',
      'Empresas de manutenção e refit',
      'Marcenarias especializadas',
      'Tapeçarias náuticas',
      'Fornecedores de materiais e equipamentos',
    ],
    marcas: 'Estaleiros e marcas do mercado náutico',
  },
  comum: {
    inicio: 'Início',
    pensarBarco: 'Vamos pensar no seu barco?',
    converseTexto: 'Converse com a A·MAR sobre as possibilidades para os seus interiores.',
    iniciarConversa: 'Iniciar uma conversa',
    conte: 'Conte como você vive a bordo e o que gostaria de transformar.',
    converse: 'Converse com a A·MAR',
  },
  projetos: {
    seoTitulo: 'Projetos | Interiores náuticos e refit — A·MAR Yacht Design',
    seoDescricao:
      'Projetos da A·MAR Yacht Design: interiores, refit e personalização de embarcações, do briefing à proposta final.',
    seoSufixo: 'Projetos A·MAR',
    chapeu: 'Projetos A·MAR',
    titulo: 'Cada barco, uma forma de viver a bordo.',
    abertura: 'Interiores, refit e personalização pensados a partir de quem usa a embarcação.',
    texto:
      'Em cada projeto mostramos o ponto de partida, o conceito e o que mudou, para que você veja o caminho, e não só o resultado.',
    lista: 'Lista de projetos',
    vazioTitulo: 'Nossos primeiros projetos estão sendo organizados.',
    vazioTexto:
      'Em breve, este espaço reunirá os interiores e refits da A·MAR, com o antes, o conceito e o resultado de cada um.',
    todos: 'Todos os projetos',
    ficha: {
      embarcacao: 'Embarcação',
      escopo: 'Escopo',
      ambientes: 'Ambientes',
      ano: 'Ano',
      local: 'Local',
      natureza: 'Natureza',
    },
    noBlog: 'No blog',
    lerCompleto: 'Ler o artigo completo',
    tipos: {
      Interiores: 'Interiores',
      'Refit parcial': 'Refit parcial',
      'Refit completo': 'Refit completo',
      Personalização: 'Personalização',
    },
    naturezas: {
      'Projeto executado': 'Projeto executado',
      'Estudo conceitual': 'Estudo conceitual',
      'Projeto acadêmico': 'Projeto acadêmico',
    },
  },
  blog: {
    seoTitulo: 'Blog | Interiores náuticos e refit — A·MAR Yacht Design',
    seoDescricao:
      'Olhares sobre a vida a bordo. Conteúdos da A·MAR sobre interiores náuticos, refit, materiais, revestimentos e novidades do mercado.',
    seoSufixo: 'Blog A·MAR',
    chapeu: 'Blog A·MAR',
    titulo: 'Olhares sobre a vida a bordo.',
    abertura: 'Ideias e escolhas para transformar a experiência de viver o barco.',
    texto:
      'Interiores náuticos, refit, materiais e novidades do setor, com um olhar atento ao conforto, à funcionalidade e à identidade de cada embarcação.',
    fotoAlt:
      'Detalhes de um interior de embarcação com tecidos claros e marcenaria em madeira.',
    fotoLegenda: 'Imagem de ambientação.',
    temas: 'Os temas do nosso olhar',
    leituras: 'Leituras A·MAR',
    leiturasTitulo: 'Para pensar o seu próximo momento a bordo.',
    lerArtigo: 'Ler artigo',
    vazioTitulo: 'Nossas primeiras leituras estão em preparação.',
    vazioTexto:
      'Em breve, este espaço reunirá orientações e referências para ajudar você a fazer escolhas mais conscientes para a sua embarcação.',
    ideia: 'Uma ideia para o seu barco?',
    voltar: 'Voltar ao blog',
    por: 'Por',
    atualizado: 'Atualizado em',
    nesteArtigo: 'Neste artigo',
    categorias: {
      'Refit e interiores': {
        titulo: 'Refit e interiores',
        descricao: 'Planejamento e transformação dos espaços a bordo.',
      },
      'Materiais e revestimentos': {
        titulo: 'Materiais e revestimentos',
        descricao: 'Escolhas que unem conforto, estética e desempenho.',
      },
      'Conforto a bordo': {
        titulo: 'Conforto a bordo',
        descricao: 'Ideias para aproveitar e viver melhor a embarcação.',
      },
      'Mercado e novidades': {
        titulo: 'Mercado e novidades',
        descricao: 'Um olhar sobre os movimentos do universo náutico.',
      },
    },
  },
  erro404: {
    chapeu: 'Erro 404',
    titulo: 'Esta página não existe.',
    voltar: 'Voltar ao início',
    seoTitulo: 'Página não encontrada | A·MAR Yacht Design',
  },
};

export type Textos = typeof pt;
