export type SegmentId =
  | 'todos'
  | 'industrial'
  | 'predial'
  | 'construtoras'
  | 'solar'
  | 'mentoria';

export interface ScaleOption {
  label: string;
  referenceNote: string;
}

export interface KlausSolution {
  id: string;
  segment: Exclude<SegmentId, 'todos'>;
  segmentLabel: string;
  tagMono: string;
  name: string;
  substrates: string;
  image: string;
  summary: string;
  safetyAdvantage: string;
  speedGain: string;
  options: ScaleOption[];
  ctaType: 'orcamento' | 'mentoria';
}

export const BRAND_CONTACT = {
  brandName: 'KLAUS',
  tagline: 'Limpeza com Drones, Venda e Mentoria',
  whatsappDisplay: '+55 48 99145-6151',
  whatsappDigits: '5548991456151',
  pdfPresentationUrl: './assets/docs/Klaus_Apresentacao_Executiva.pdf',
  activeStates: ['SC', 'RS', 'MG', 'MT', 'CE'],
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND_CONTACT.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export const SEGMENTS: { id: SegmentId; label: string }[] = [
  { id: 'todos', label: 'Todas as Soluções' },
  { id: 'industrial', label: 'Industrial & Galpões' },
  { id: 'predial', label: 'Predial & Fachadas' },
  { id: 'construtoras', label: 'Construtoras & Pós-Obra' },
  { id: 'solar', label: 'Usinas Solares' },
  { id: 'mentoria', label: 'Venda de Drones & Mentoria' },
];

export const HERO_ORBIT_ITEMS = [
  {
    solutionId: 'plantas-industriais-inox',
    label: 'Plantas Industriais',
    subTag: 'Zero Corda NR-35',
    image: './assets/ops/op_01_industrial_inox.jpg',
    xPct: 17,
    yPct: 19,
  },
  {
    solutionId: 'fachadas-vidro-espelhado',
    label: 'Vidro Espelhado',
    subTag: 'Água 0 PPM',
    image: './assets/ops/op_02_predial_espelhado.jpg',
    xPct: 50,
    yPct: 11,
  },
  {
    solutionId: 'galpoes-zinco-fuligem',
    label: 'Galpões & Zinco',
    subTag: 'Sem Esfregação',
    image: './assets/ops/op_03_galpao_zinco.jpg',
    xPct: 83,
    yPct: 20,
  },
  {
    solutionId: 'construtoras-estanqueidade',
    label: 'Teste Pós-Obra',
    subTag: 'Vedação B2B',
    image: './assets/ops/op_04_teste_estanqueidade.jpg',
    xPct: 87,
    yPct: 52,
  },
  {
    solutionId: 'telhados-industriais-frageis',
    label: 'Telhados em Altura',
    subTag: '0 kg na Telha',
    image: './assets/ops/op_05_telhado_industrial.jpg',
    xPct: 81,
    yPct: 83,
  },
  {
    solutionId: 'usinas-paineis-solares',
    label: 'Usinas Solares',
    subTag: '+Eficiência kWh',
    image: './assets/ops/op_06_usina_solar.jpg',
    xPct: 50,
    yPct: 89,
  },
  {
    solutionId: 'condominios-hospitais-varejo',
    label: 'Varejo & ACM',
    subTag: 'Sem Andaime',
    image: './assets/ops/op_07_varejo_letreiro.jpg',
    xPct: 19,
    yPct: 82,
  },
  {
    solutionId: 'mentoria-implantacao-regional',
    label: 'Venda & Mentoria',
    subTag: 'Drone + 6 Meses',
    image: './assets/ops/op_09_mentoria_skyclean.jpg',
    xPct: 13,
    yPct: 51,
  },
];

export const DIFFERENTIALS = [
  {
    badge: 'NR-35 // Eliminação do Risco',
    title: 'Zero trabalhadores pendurados',
    description:
      'Operação 100% conduzida a partir do solo, eliminando quedas em altura e protegendo contratantes contra passivos trabalhistas solidários.',
    highlight: false,
  },
  {
    badge: 'Resina de Troca Iônica',
    title: 'Água pura 0 PPM sem manchas',
    description:
      'Sistema próprio de desmineralização que remove cálcio, magnésio e cloro para secagem natural cristalina em vidros sem uso de rodo.',
    highlight: false,
  },
  {
    badge: 'Sem Andaime ou Munck',
    title: 'Execução 60% a 70% mais rápida',
    description:
      'Sem bloquear portarias, estacionamentos ou pátios fabris por semanas com estruturas pesadas.',
    highlight: false,
  },
  {
    badge: 'Venda Oficial & Mentoria',
    title: 'Venda de drones e mentoria regional',
    description:
      'Comercialização do drone nacional SkyClean a preço oficial de fábrica, 6 meses de mentoria prática e entrada para a rede licenciada.',
    highlight: true,
  },
];

export const KLAUS_SOLUTIONS: KlausSolution[] = [
  {
    id: 'plantas-industriais-inox',
    segment: 'industrial',
    segmentLabel: 'Industrial Pesado',
    tagMono: 'NR-35 SOLO • QUÍMICA TÉCNICA',
    name: 'Plantas Industriais, Tubulações Inox e Silos',
    substrates: 'Aço inox, silos metálicos, dutos externos, tanques e estruturas fabris altas',
    image: './assets/ops/op_01_industrial_inox.jpg',
    summary:
      'Remoção de incrustações minerais, óxidos de ferro, biomassa e fuligem industrial pesada por ação química controlada e enxágue em alta pressão sem parada fabril.',
    safetyAdvantage: 'Substitui alpinismo industrial e plataformas articuladas em áreas críticas',
    speedGain: 'Até 3x mais ágil na liberação de área',
    ctaType: 'orcamento',
    options: [
      { label: 'Unidade fabril até 2.000 m²', referenceNote: 'Vistoria + plano químico' },
      { label: 'Complexo industrial 2.000 a 10.000 m²', referenceNote: 'Operação contínua em solo' },
      { label: 'Planta grande porte / Contrato recorrente', referenceNote: 'Cronograma preventivo SST' },
    ],
  },
  {
    id: 'galpoes-zinco-fuligem',
    segment: 'industrial',
    segmentLabel: 'Galpões & Logística',
    tagMono: 'DUPLA AÇÃO • SEM ESFREGAÇÃO',
    name: 'Galpões Logísticos e Fachadas em Zinco',
    substrates: 'Chapas de zinco, aluzinco, pré-moldados e fechamentos metálicos industriais',
    image: './assets/ops/op_03_galpao_zinco.jpg',
    summary:
      'Protocolo de dupla etapa química (desincrustação seguida de neutralização alcalina) que dissolve o amarelado e o caldo escuro de poluição sem atrito mecânico.',
    safetyAdvantage: 'Zero caminhão munck travando docas de carga e descarga',
    speedGain: 'Operação fora de horário de pico ou sem interditar docas',
    ctaType: 'orcamento',
    options: [
      { label: 'Fachada frontal de galpão (até 1.000 m²)', referenceNote: 'Mobilização rápida em 1 turno' },
      { label: 'Galpão completo lateral + frontal', referenceNote: 'Alta produtividade diária' },
      { label: 'Condomínio logístico / Múltiplos módulos', referenceNote: 'Condição corporativa' },
    ],
  },
  {
    id: 'fachadas-vidro-espelhado',
    segment: 'predial',
    segmentLabel: 'Predial Corporativo',
    tagMono: 'ÁGUA 0 PPM • SECAGEM NATURAL',
    name: 'Edifícios Comerciais e Vidro Espelhado',
    substrates: 'Pele de vidro, vidro refletivo, esquadrias de alumínio e torres empresariais',
    image: './assets/ops/op_02_predial_espelhado.jpg',
    summary:
      'Aplicação de espuma biodegradável com bico de precisão seguida de enxágue com água 100% desmineralizada (0 PPM), combinada a acabamento telescópico nos pavimentos térreos.',
    safetyAdvantage: 'Elimina cadeirinhas suspensas e ancoragens de risco na cobertura',
    speedGain: 'Redução média de até 40% frente a balancins e andaimes',
    ctaType: 'orcamento',
    options: [
      { label: 'Prédio comercial até 6 pavimentos', referenceNote: 'Sem bloqueio de entrada' },
      { label: 'Torre corporativa 7 a 18 pavimentos', referenceNote: 'Sistema alimentado contínuo' },
      { label: 'Rede bancária, clínicas ou múltiplas sedes', referenceNote: 'Contrato anual programado' },
    ],
  },
  {
    id: 'condominios-hospitais-varejo',
    segment: 'predial',
    segmentLabel: 'Varejo, Saúde & ACM',
    tagMono: 'BIODEGRADÁVEL • ZERO DANO',
    name: 'Hospitais, Supermercados e Fachadas em ACM',
    substrates: 'Painéis de ACM, letras-caixa 3D, pintura acrílica, pastilhas e pórticos comerciais',
    image: './assets/ops/op_07_varejo_letreiro.jpg',
    summary:
      'Lavagem profunda atrás de letreiros luminosos e marquises altas sem encostar escadas ou plataformas que amassam o ACM, devolvendo cor de fachada nova.',
    safetyAdvantage: 'Perímetro isolado com cones e corrente sem risco a clientes e pacientes',
    speedGain: 'Execução em poucas horas com loja ou hospital em funcionamento',
    ctaType: 'orcamento',
    options: [
      { label: 'Loja, clínica ou agência (fachada única)', referenceNote: 'Possibilidade de teste técnico' },
      { label: 'Shopping, hospital ou hipermercado', referenceNote: 'Plano por setores' },
      { label: 'Rede de franquias / Múltiplas lojas', referenceNote: 'Padronização visual recorrente' },
    ],
  },
  {
    id: 'telhados-industriais-frageis',
    segment: 'industrial',
    segmentLabel: 'Coberturas & Telhados',
    tagMono: 'VOO PAIRADO • 0 KG NA TELHA',
    name: 'Telhados Industriais, Fibrocimento e Cerâmica',
    substrates: 'Telhas metálicas, fibrocimento, coberturas coloniais altas e domos translúcidos',
    image: './assets/ops/op_05_telhado_industrial.jpg',
    summary:
      'Coberturas antigas lideram acidentes fatais por rompimento de telhas sob peso humano. O drone remove limo preto e fungos pairando acima do telhado sem pisar na estrutura.',
    safetyAdvantage: 'Zero trânsito de trabalhadores sobre telhas ressecadas ou escorregadias',
    speedGain: 'Cobertura uniforme de grandes panos de telhado por hora',
    ctaType: 'orcamento',
    options: [
      { label: 'Cobertura comercial até 800 m²', referenceNote: 'Zero quebra de telhas' },
      { label: 'Telhado fabril 800 a 5.000 m²', referenceNote: 'Recuperação térmica e visual' },
      { label: 'Parque industrial acima de 5.000 m²', referenceNote: 'Planejamento dedicado' },
    ],
  },
  {
    id: 'construtoras-estanqueidade',
    segment: 'construtoras',
    segmentLabel: 'Engenharia & Pós-Obra',
    tagMono: 'LAUDO VISUAL • ALTA PRESSÃO',
    name: 'Testes de Vedação e Limpeza Pós-Obra para Construtoras',
    substrates: 'Esquadrias recém-instaladas, juntas de dilatação e fachadas pré-entrega de chaves',
    image: './assets/ops/op_04_teste_estanqueidade.jpg',
    summary:
      'Simulação controlada de chuva sob pressão janela por janela em andares altos enquanto a engenharia inspeciona internamente eventuais pontos de infiltração antes da entrega.',
    safetyAdvantage: 'Dispensa alpinista pendurado com mangueira em obra recém-concluída',
    speedGain: 'Inspeção completa por prumada em fração do tempo convencional',
    ctaType: 'orcamento',
    options: [
      { label: 'Teste de estanqueidade em esquadrias', referenceNote: 'Apoio direto à engenharia' },
      { label: 'Limpeza bruta pós-obra de fachada', referenceNote: 'Pré-vistoria de entrega' },
      { label: 'Pacote Construtora (Vedação + Limpeza)', referenceNote: 'Atendimento multi-obras' },
    ],
  },
  {
    id: 'usinas-paineis-solares',
    segment: 'solar',
    segmentLabel: 'Energia Fotovoltaica',
    tagMono: 'SEM ATRITO • +GERAÇÃO KWH',
    name: 'Higienização de Usinas e Telhados Solares',
    substrates: 'Módulos fotovoltaicos em telhados industriais altos e usinas de solo',
    image: './assets/ops/op_06_usina_solar.jpg',
    summary:
      'Fórmula específica que dissolve poeira incrustada e fuligem sem escovação abrasiva e sem agredir a película antirreflexo do painel, recuperando a eficiência de geração.',
    safetyAdvantage: 'Elimina caminhada sobre telhados quentes energizados em corrente contínua',
    speedGain: 'Limpeza rápida de centenas de módulos com água desmineralizada',
    ctaType: 'orcamento',
    options: [
      { label: 'Telhado solar industrial (100 a 500 placas)', referenceNote: 'Sem risco elétrico em telhado' },
      { label: 'Usina comercial / Cooperativa (500 a 3.000 placas)', referenceNote: 'Ciclo semestral ou trimestral' },
      { label: 'Parque solar acima de 3.000 módulos', referenceNote: 'Contrato de performance O&M' },
    ],
  },
  {
    id: 'mentoria-implantacao-regional',
    segment: 'mentoria',
    segmentLabel: 'Venda & Mentoria',
    tagMono: 'VENDA OFICIAL SKYCLEAN • 6 MESES DE CAMPO',
    name: 'Venda de Drone Homologado + Mentoria Klaus',
    substrates: 'Comercialização oficial SkyClean ANAC/SISANT + implantação técnica, química, fiscal e comercial',
    image: './assets/ops/op_09_mentoria_skyclean.jpg',
    summary:
      'Venda direta do drone nacional SkyClean pelo exato valor de tabela da fábrica, treinamento presencial de voo e segurança, 6 meses de acompanhamento direto e ingresso na rede licenciada Klaus.',
    safetyAdvantage: 'Equipamento homologado para limpeza + blindagem contra multas fiscais',
    speedGain: 'Acesso a demandas nacionais após homologação operacional',
    ctaType: 'mentoria',
    options: [
      { label: 'Compra 1 Kit SkyClean + Mentoria 6 Meses', referenceNote: 'Mesma tabela oficial da fábrica' },
      { label: 'Aquisição para Empresa de Facilities / SST', referenceNote: 'Treinamento de equipe in-loco' },
      { label: 'Frota Multi-Drones Industrial', referenceNote: 'Implantação assistida em contrato real' },
    ],
  },
];

export const FAQS_B2B = [
  {
    question: 'O drone limpa fachada encardida de verdade sem ninguém esfregar?',
    answer:
      'Sim. A limpeza ocorre por engenharia química específica para cada substrato (ácida controlada, alcalina ou neutra biodegradável) aplicada em espuma densa que age dissolvendo fuligem, limo e óxido mineral antes do enxágue de pressão. Se sua empresa desejar, realizamos demonstração técnica em área de teste.',
  },
  {
    question: 'Como o vidro espelhado seca sem ficar manchado de gotas?',
    answer:
      'Toda a água do enxágue final passa por um sistema de purificação com resinas de troca iônica que remove cálcio, magnésio, cloro e sais minerais (0 PPM). Pura, a água evapora naturalmente sem deixar marcas calcárias.',
  },
  {
    question: 'Qual a vantagem jurídica e de NR-35 para o condomínio ou indústria?',
    answer:
      'No Brasil, quedas em altura respondem por cerca de 40% dos acidentes graves de trabalho e geram responsabilidade solidária ao contratante. Com o protocolo Klaus, nenhum trabalhador sobe em cordas ou andaimes; toda a operação é executada com os pés no solo e perímetro isolado.',
  },
  {
    question: 'Precisa interditar a portaria do prédio ou parar a fábrica?',
    answer:
      'Não há montagem de andaimes nem patolamento de caminhões munck pesados por dias. Isolamos apenas a projeção direta da fachada com cones, correntes e sinalização durante algumas horas de operação.',
  },
];

export const FAQS_MENTORIA = [
  {
    question: 'Pago mais caro no drone ao entrar pela Mentoria Klaus?',
    answer:
      'Não. Você adquire a aeronave nacional SkyClean (homologada para limpeza, com bico articulado e proteção perimetral) pelo mesmo valor oficial de tabela da fabricante SkyDrones, recebendo a mentoria de 6 meses e o treinamento inicial como bônus da nossa parceria.',
  },
  {
    question: 'O que está incluso nos 6 meses de acompanhamento?',
    answer:
      'Treinamento prático presencial de pilotagem segura (compensação de recuo do jato e isolamento de área pública), cadastro SISANT/ANAC, fornecedores e diluição exata de produtos sem esfregação, montagem do filtro 0 PPM, documentação fiscal de transporte e precificação comercial B2B.',
  },
  {
    question: 'Como funciona o repasse de serviços após os 6 meses?',
    answer:
      'Recebemos solicitações semanais de indústrias, construtoras e condomínios de vários estados. Concluído o ciclo de 6 meses com padrão de segurança validado, sua empresa pode atuar como licenciada Klaus absorvendo contratos na sua região.',
  },
  {
    question: 'Preciso já ter experiência prévia com drones industriais?',
    answer:
      'Não é obrigatório. O protocolo parte do zero até o voo assistido em fachada real, priorizando segurança operacional, checklist pré-voo e domínio químico.',
  },
];
