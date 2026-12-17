export const KLAUS_WHATSAPP_E164 = '5548991801803';
export const KLAUS_WHATSAPP_DISPLAY = '+55 (48) 99180-1803';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${KLAUS_WHATSAPP_E164}?text=${encodeURIComponent(message)}`;
}

export interface ServiceAccordionItem {
  id: string;
  index: string;
  shortTitle: string;
  title: string;
  tag: string;
  description: string;
  metric: string;
  image: string;
  imageAlt: string;
  whatsappPrompt: string;
}

export interface MethodPillarItem {
  id: string;
  title: string;
  description: string;
  iconSvg: string;
}

export interface ProcessStepItem {
  step: string;
  title: string;
  description: string;
}

export interface MentorshipPillarItem {
  index: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SERVICE_ACCORDION_ITEMS: ServiceAccordionItem[] = [
  {
    id: 'paineis-solares',
    index: '01',
    shortTitle: 'Painéis e usinas solares',
    title: 'Painéis e usinas solares',
    tag: 'Energia Fotovoltaica • SC, RS e PR',
    description:
      'Lavagem técnica com água 0 PPM sem pisar sobre módulos ou telhados. Remove poeira, pólen e fuligem recuperando até 25% da geração elétrica.',
    metric: 'Zero peso sobre módulos e telhas',
    image: './assets/ops/op_06_usina_solar.jpg',
    imageAlt: 'Drone Klaus lavando módulos de usina solar com jato de água desmineralizada',
    whatsappPrompt:
      'Olá, equipe Klaus. Quero pedir um orçamento de limpeza com drone para painéis ou usina solar na Região Sul (SC, RS ou PR).',
  },
  {
    id: 'galpoes-zinco',
    index: '02',
    shortTitle: 'Galpões logísticos e zinco',
    title: 'Galpões logísticos e fachadas em zinco',
    tag: 'Logística e Indústria • SC, RS e PR',
    description:
      'Aplicação aérea de espuma biodegradável e enxágue calibrado em fechamentos metálicos, docas e centros de distribuição sem interromper o pátio.',
    metric: '60% a 70% mais rápido que munck',
    image: './assets/ops/op_03_galpao_zinco.jpg',
    imageAlt: 'Drone industrial limpando fechamento metálico de galpão logístico em altura',
    whatsappPrompt:
      'Olá, equipe Klaus. Gostaria de um orçamento de limpeza com drone para galpão logístico ou estrutura metálica na Região Sul.',
  },
  {
    id: 'fachadas-vidro',
    index: '03',
    shortTitle: 'Fachadas comerciais e vidro',
    title: 'Prédios comerciais e pele de vidro',
    tag: 'Corporativo e Condomínios • SC, RS e PR',
    description:
      'Limpeza de fachadas espelhadas, torres corporativas e edifícios residenciais com secagem natural sem manchas calcárias e sem cabos na fachada.',
    metric: 'Água 100% desmineralizada (0 PPM)',
    image: './assets/ops/op_02_predial_espelhado.jpg',
    imageAlt: 'Drone Klaus realizando limpeza aérea em edifício comercial com fachada de vidro espelhado',
    whatsappPrompt:
      'Olá, equipe Klaus. Quero solicitar orçamento para limpeza de fachada predial ou pele de vidro na Região Sul.',
  },
  {
    id: 'industrias-inox',
    index: '04',
    shortTitle: 'Indústrias e silos em inox',
    title: 'Plantas industriais, tanques e silos em inox',
    tag: 'Planta Fabril • SC, RS e PR',
    description:
      'Descontaminação externa de silos, tubulações elevadas e parques fabris com conformidade documental NR-35 e equipe integralmente em solo.',
    metric: 'Conformidade NR-35 com zero rapel',
    image: './assets/ops/op_01_industrial_inox.jpg',
    imageAlt: 'Limpeza aérea com drone em planta industrial com tanques e silos de aço inox',
    whatsappPrompt:
      'Olá, equipe Klaus. Preciso de orçamento para limpeza aérea em planta industrial ou silos na Região Sul.',
  },
  {
    id: 'telhados-coberturas',
    index: '05',
    shortTitle: 'Telhados e coberturas',
    title: 'Telhados industriais, fibrocimento e cerâmica',
    tag: 'Coberturas Críticas • SC, RS e PR',
    description:
      'Remoção de fungos, limo negro e incrustações em grandes coberturas frágeis ou inclinadas sem risco de quebra de telhas ou queda de altura.',
    metric: 'Alcance total sem pisar no telhado',
    image: './assets/ops/op_05_telhado_industrial.jpg',
    imageAlt: 'Vista aérea de drone lavando cobertura e telhado amplo sem equipe sobre as telhas',
    whatsappPrompt:
      'Olá, equipe Klaus. Quero orçar a limpeza de telhado ou cobertura industrial com drone na Região Sul.',
  },
  {
    id: 'construtoras-pos-obra',
    index: '06',
    shortTitle: 'Construtoras e pós-obra',
    title: 'Construtoras, pós-obra e teste de vedação',
    tag: 'Engenharia Civil • SC, RS e PR',
    description:
      'Lavagem final para entrega de chaves e simulação controlada de chuva com jato direcionado para vistoria de estanqueidade em esquadrias.',
    metric: 'Entrega de obra sem montar balancim',
    image: './assets/ops/op_04_teste_estanqueidade.jpg',
    imageAlt: 'Drone executando lavagem pós-obra e teste de estanqueidade em edifício recém-construído',
    whatsappPrompt:
      'Olá, equipe Klaus. Sou de construtora e quero orçar limpeza pós-obra ou teste de estanqueidade na Região Sul.',
  },
  {
    id: 'varejo-acm',
    index: '07',
    shortTitle: 'Hospitais, varejo e ACM',
    title: 'Hospitais, redes de varejo e fachadas em ACM',
    tag: 'Atendimento sem Interdição • SC, RS e PR',
    description:
      'Operação silenciosa em janelas programadas para clínicas, concessionárias, supermercados e pórticos em ACM mantendo o fluxo de clientes aberto.',
    metric: 'Química neutra que preserva o brilho do ACM',
    image: './assets/ops/op_07_varejo_letreiro.jpg',
    imageAlt: 'Limpeza de fachada comercial em ACM e letreiro com drone Klaus',
    whatsappPrompt:
      'Olá, equipe Klaus. Quero pedir orçamento para fachada comercial em ACM, hospital ou rede de varejo na Região Sul.',
  },
];

export const METHOD_PILLARS: MethodPillarItem[] = [
  {
    id: 'pressao',
    title: 'Pressão calibrada para cada material',
    description:
      'Regulamos bico, vazão e distância de disparo conforme a resistência da superfície: potência controlada em concreto e telhas metálicas, leque suave em vidros, juntas e módulos fotovoltaicos.',
    iconSvg:
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4"/><path d="M5.6 5.6l2.8 2.8"/><path d="M3 12h4"/><path d="M17 12h4"/><path d="M18.4 5.6l-2.8 2.8"/><path d="M12 14l3.5-3.5"/><path d="M5.2 18a9 9 0 1 1 13.6 0"/></svg>',
  },
  {
    id: 'agua-pura',
    title: 'Água 100% desmineralizada (0 PPM)',
    description:
      'No enxágue de vidros, fachadas espelhadas e painéis solares utilizamos estação de filtragem que retira sais e minerais da água. A fachada seca naturalmente sem gotas esbranquiçadas e sem rodo.',
    iconSvg:
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.6c-3.9 5-6.5 8.5-6.5 11.9a6.5 6.5 0 0 0 13 0c0-3.4-2.6-6.9-6.5-11.9Z"/><path d="M9.5 15.2a3.2 3.2 0 0 0 3.2 2.6"/></svg>',
  },
  {
    id: 'quimica',
    title: 'Química biodegradável por flotação',
    description:
      'Aplicamos formulações específicas para fuligem atmosférica, maresia, limo, gordura industrial ou resíduo mineral pós-obra. A espuma solta a sujeira sem atrito mecânico e sem agredir jardins.',
    iconSvg:
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v5.4L5.4 16.5A2.5 2.5 0 0 0 7.6 20h8.8a2.5 2.5 0 0 0 2.2-3.5L14 8.4V3"/><path d="M7.5 14.5h9"/></svg>',
  },
];

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    step: '1',
    title: 'Você chama no WhatsApp',
    description:
      'Envie a cidade (SC, RS ou PR), o tipo de estrutura e uma foto rápida ou metragem estimada.',
  },
  {
    step: '2',
    title: 'Avaliamos superfície e voo',
    description:
      'Definimos produto biodegradável, pressão ideal, plano de segurança em solo e cronograma da obra.',
  },
  {
    step: '3',
    title: 'O drone faz a limpeza',
    description:
      'Nossa equipe isola o perímetro no chão e executa aplicação química e enxágue aéreo sem andaimes.',
  },
  {
    step: '4',
    title: 'Entrega limpa e vistoriada',
    description:
      'Conferimos cada pano de fachada, cobertura ou usina junto ao responsável antes da liberação final.',
  },
];

export const MENTORSHIP_PILLARS: MentorshipPillarItem[] = [
  {
    index: '01',
    title: 'Venda oficial do drone homologado a preço de fábrica',
    description:
      'Fornecimento direto da aeronave industrial de limpeza com gaiola 360°, sistema de bombeamento em solo, lança de fibra de carbono e documentação pronta para registro.',
  },
  {
    index: '02',
    title: 'Treinamento prático em obras reais e 6 meses de mentoria',
    description:
      'Pilotagem sob pressão com mangueira pressurizada, diluição química por superfície, precificação por m² B2B, contratos corporativos e acompanhamento direto por 6 meses.',
  },
  {
    index: '03',
    title: 'Expansão em nível Brasil e Américas',
    description:
      'Atendemos empreendedores, empresas de engenharia e grupos de facilities em todos os estados brasileiros e países das Américas que desejam implantar a operação em sua região.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Em quais regiões a Klaus executa serviços de limpeza e onde atende com mentoria?',
    answer:
      'Na prestação direta de serviços de limpeza predial, industrial, telhados e usinas solares com equipe própria, atendemos toda a Região Sul: Santa Catarina (SC), Rio Grande do Sul (RS) e Paraná (PR). Já na venda oficial de drones homologados, treinamento técnico e mentoria de implantação, atendemos em nível Brasil e em países de todas as Américas.',
  },
  {
    question: 'O jato do drone pode danificar vidros, juntas, ACM, pintura ou painéis solares?',
    answer:
      'Não. O ganho da limpeza aérea está na combinação de química biodegradável por flotação com pressão ajustada a cada revestimento. Em vidros, ACM e módulos solares trabalhamos com leque controlado e água desmineralizada (0 PPM), sem impacto agressivo e sem esfregação que risque a superfície.',
  },
  {
    question: 'É preciso interditar a empresa, condomínio ou calçada durante a execução?',
    answer:
      'Não há montagem de andaimes, cadeirinhas ou caminhões bloqueando a fachada por semanas. Realizamos apenas o isolamento preventivo da área de projeção no solo abaixo do trecho em lavagem, liberando acessos rapidamente conforme o drone avança.',
  },
  {
    question: 'Como fica a privacidade de moradores, hóspedes ou escritórios durante o voo?',
    answer:
      'A câmera frontal do equipamento é utilizada estritamente pelo piloto em tempo real para manter distância segura e enquadramento do leque de lavagem, com aviso prévio ao condomínio ou gerência predial sobre a janela de execução.',
  },
  {
    question: 'Quanto tempo leva a limpeza de um edifício, galpão ou usina fotovoltaica?',
    answer:
      'Por eliminar a montagem e o deslocamento de estruturas de acesso por corda, a operação aérea conclui fachadas, galpões e telhados em média de 60% a 70% menos tempo que os métodos convencionais.',
  },
  {
    question: 'Como funcionam a compra do drone e a mentoria para abrir operação na minha cidade?',
    answer:
      'Você adquire o conjunto industrial homologado com condição direta de fábrica, passa pelo treinamento técnico operacional e comercial conosco e recebe 6 meses de mentoria prática para fechar contratos prediais, industriais e solares no seu estado ou país nas Américas.',
  },
  {
    question: 'O que acontece se chover forte ou houver vento acima do limite no dia agendado?',
    answer:
      'Seguimos protocolo aeronáutico rigoroso. Chuva leve não impede diversas lavagens químicas, mas em caso de rajadas de vento acima do limite técnico ou descarga atmosférica reagendamos a janela sem qualquer custo adicional ao contratante.',
  },
];
