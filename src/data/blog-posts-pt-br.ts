// ---------------------------------------------------------------------------
// Posts do blog (Português). Frequência de publicação: quartas e sextas, 2/semana.
// Para adicionar um novo post: adicione uma entrada abaixo com um slug único.
// ---------------------------------------------------------------------------

export interface BlogSectionBr {
  heading: string;
  level: 'h2' | 'h3';
  body: string[];
  table?: { headers: string[]; rows: string[][]; caption?: string };
}

export interface AffiliateOfferBr {
  title: string;
  body: string;
  ctaText: string;
  url: string;
  disclosure: string;
}

export interface BlogPostBr {
  slug: string;
  title: string;
  metaDescription: string;
  publishDate: string;
  category: string;
  image: { src: string; alt: string };
  intro: string;
  sections: BlogSectionBr[];
  relatedCalculators: { label: string; href: string }[];
  affiliateOffer?: AffiliateOfferBr;
}

export const BLOG_POSTS_BR: BlogPostBr[] = [
  {
    slug: 'como-sair-do-cheque-especial-e-rotativo',
    title: 'Como Sair do Cheque Especial e do Rotativo do Cartão: Um Guia Prático',
    metaDescription:
      'Cheque especial e rotativo do cartão estão entre as dívidas mais caras do Brasil. Veja um passo a passo prático e realista para sair delas.',
    publishDate: '2026-07-22',
    category: 'Dívidas',
    image: { src: '/blog/como-sair-do-cheque-especial-e-rotativo.svg', alt: 'Como sair do cheque especial e do rotativo do cartão — guia prático SimplifyCalculator Brasil' },
    intro:
      'O cheque especial e o rotativo do cartão de crédito têm uma característica em comum: são desenhados para uso emergencial e de curtíssimo prazo, mas cobram juros como se você fosse ficar neles por muito tempo. O resultado é que quem entra nessas modalidades por um aperto pontual frequentemente demora meses ou anos para sair — não porque gastou muito, mas porque os juros corroem qualquer tentativa de pagamento parcial.',
    sections: [
      {
        heading: 'Por que essas duas modalidades são tão perigosas',
        level: 'h2',
        body: [
          'Tanto o cheque especial quanto o rotativo do cartão cobram juros que costumam superar 10-15% ao mês — o que, anualizado, facilmente ultrapassa 200-400% ao ano. Diferente de um financiamento com taxa fixa, esses juros incidem sobre o saldo devedor todo mês, então quanto mais tempo você permanece neles, maior a proporção do seu pagamento que vira juros em vez de reduzir a dívida de fato.',
          'Use nossa Calculadora de Cartão de Crédito (Rotativo) para ver exatamente quanto tempo levaria para sair do rotativo pagando um valor fixo mensal — o resultado costuma surpreender quem nunca fez essa conta.',
        ],
      },
      {
        heading: 'Passo 1: Pare de gerar juros novos imediatamente',
        level: 'h2',
        body: [
          'Antes de qualquer estratégia de pagamento, o primeiro passo é parar de usar o cartão ou o cheque especial para novas compras. Continuar gastando enquanto tenta quitar a dívida é como tentar esvaziar uma banheira com o ralo aberto e a torneira ligada ao mesmo tempo — o esforço de pagamento nunca alcança o ritmo de novos gastos.',
        ],
      },
      {
        heading: 'Passo 2: Busque o parcelamento da fatura antes de aceitar ficar no rotativo',
        level: 'h2',
        body: [
          'Por regulação do Banco Central, os bancos são obrigados a oferecer parcelamento da fatura do cartão com juros bem menores que o rotativo, geralmente logo após o primeiro ciclo. Ligue para o banco e peça essa opção explicitamente — muita gente permanece anos no rotativo sem saber que essa alternativa mais barata sempre esteve disponível.',
        ],
      },
      {
        heading: 'Passo 3: Considere um empréstimo pessoal com taxa menor para quitar a dívida cara',
        level: 'h2',
        body: [
          'Trocar uma dívida com juros de 15% ao mês por um empréstimo pessoal a 2-4% ao mês reduz drasticamente o custo total, mesmo que o valor da parcela pareça similar à primeira vista. Simule as duas opções na nossa Calculadora de Financiamento antes de decidir, comparando o total de juros pagos em cada cenário.',
        ],
      },
      {
        heading: 'Passo 4: Negocie diretamente com o banco',
        level: 'h2',
        body: [
          'Muitos bancos têm programas internos de renegociação com desconto para quitação à vista ou parcelada, especialmente se você já está inadimplente. Programas como o Desenrola Brasil também surgem periodicamente com condições facilitadas — vale sempre perguntar antes de aceitar as condições originais da dívida.',
        ],
      },
      {
        heading: 'Passo 5: Redirecione qualquer valor extra para a dívida mais cara primeiro',
        level: 'h2',
        body: [
          '13º salário, restituição do Imposto de Renda, bônus — qualquer entrada extra de dinheiro deve ir primeiro para a dívida com a maior taxa de juros (geralmente o rotativo do cartão), antes de qualquer outro gasto ou investimento. Use nossa Calculadora de Quitação de Dívidas para simular quanto tempo e juros você economiza ao aplicar um valor extra de uma só vez.',
        ],
      },
      {
        heading: 'O que fazer depois de sair da dívida',
        level: 'h2',
        body: [
          'Depois de quitar, monte uma reserva de emergência (mesmo que pequena no início) para não precisar recorrer ao cheque especial ou ao rotativo na próxima imprevisibilidade financeira. Essa reserva é a principal defesa contra reentrar no mesmo ciclo de juros altos.',
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Calculadora de Cartão de Crédito (Rotativo)', href: '/pt-br/calculadoras/calculadora-de-cartao-de-credito' },
      { label: 'Calculadora de Quitação de Dívidas', href: '/pt-br/calculadoras/calculadora-de-quitacao-de-dividas' },
      { label: 'Calculadora de Financiamento', href: '/pt-br/calculadoras/calculadora-de-financiamento' },
    ],
  },
  {
    slug: 'reserva-de-emergencia-quanto-guardar',
    title: 'Reserva de Emergência: Quanto Guardar e Onde Investir em 2026',
    metaDescription:
      'Descubra quanto guardar na sua reserva de emergência, onde investir esse dinheiro no Brasil e como calcular o valor ideal para o seu caso.',
    publishDate: '2026-07-24',
    category: 'Investimentos',
    image: { src: '/blog/reserva-de-emergencia-quanto-guardar.svg', alt: 'Reserva de emergência: quanto guardar e onde investir em 2026 — guia SimplifyCalculator Brasil' },
    intro:
      'Reserva de emergência é o dinheiro que separa um imprevisto de uma crise financeira. Perder o emprego, um problema de saúde ou um conserto inesperado do carro são situações que todo mundo enfrenta em algum momento — a diferença entre atravessar isso com tranquilidade ou entrar no cheque especial costuma ser justamente ter (ou não ter) essa reserva.',
    sections: [
      {
        heading: 'Quanto guardar: a regra dos 3 a 6 meses',
        level: 'h2',
        body: [
          'A referência mais usada é guardar de 3 a 6 meses das suas despesas essenciais — moradia, contas, alimentação, transporte e pagamentos mínimos de dívidas. Note que a base do cálculo é a despesa, não a renda: gastos discricionários como lazer e assinaturas normalmente seriam cortados numa emergência real, então não precisam entrar nessa conta.',
          'Quem tem renda mais instável (autônomos, PJs, comissionados) ou é responsável único pela renda da casa deve mirar o topo da faixa, 6 meses, ou até mais. Quem tem renda dupla e estável em empregos CLT consolidados pode se sentir seguro com 3-4 meses.',
        ],
      },
      {
        heading: 'Como calcular o valor exato para o seu caso',
        level: 'h2',
        body: [
          'Some suas despesas essenciais mensais e multiplique pelo número de meses de cobertura que faz sentido para sua situação. Se você já tem algum valor guardado, subtraia esse valor do total para saber quanto ainda falta, e divida pelo número de meses que você tem disponível para chegar lá — isso te dá o aporte mensal necessário.',
        ],
      },
      {
        heading: 'Onde guardar a reserva de emergência',
        level: 'h2',
        body: [],
      },
      {
        heading: 'Liquidez é mais importante que rendimento',
        level: 'h3',
        body: [
          'A característica mais importante da reserva de emergência não é o rendimento, é a liquidez — poder sacar o dinheiro em minutos ou no máximo 1-2 dias úteis, sem perder valor. Isso descarta investimentos com carência, prazos de resgate longos ou volatilidade de curto prazo (como ações e fundos imobiliários), mesmo que rendam mais no longo prazo.',
        ],
      },
      {
        heading: 'Tesouro Selic e CDBs de liquidez diária são as opções mais indicadas',
        level: 'h3',
        body: [
          'O Tesouro Selic e CDBs de liquidez diária com boa rentabilidade (perto de 100% do CDI) costumam ser as escolhas mais recomendadas: têm baixíssimo risco, resgate rápido e rendem mais que a poupança na grande maioria dos cenários. A poupança ainda é aceitável para valores menores ou por simplicidade, mas raramente é a opção mais eficiente.',
        ],
      },
      {
        heading: 'Compare poupança e outras opções antes de decidir',
        level: 'h3',
        body: [
          'Use nossa Calculadora de Poupança para comparar o rendimento projetado da poupança com uma opção a 100% do CDI no mesmo período — a diferença acumulada ao longo de alguns anos costuma ser significativa, mesmo em um valor reservado apenas para emergências.',
        ],
      },
      {
        heading: 'Erros comuns ao montar a reserva',
        level: 'h2',
        body: [
          'Dois erros aparecem com frequência: misturar a reserva com a conta do dia a dia (o que facilita gastar o dinheiro sem perceber) e escolher uma aplicação com carência ou volatilidade demais para o propósito. Mantenha a reserva separada, em uma aplicação de liquidez diária, e trate esse dinheiro como intocável fora de emergências reais.',
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Calculadora de Poupança', href: '/pt-br/calculadoras/calculadora-de-poupanca' },
      { label: 'Calculadora de Orçamento Mensal', href: '/pt-br/calculadoras/calculadora-de-orcamento-mensal' },
      { label: 'Calculadora de Aposentadoria', href: '/pt-br/calculadoras/calculadora-de-aposentadoria' },
    ],
  },
  {
    slug: 'como-receber-em-dolar-sendo-pj-freelancer',
    title: 'Como Receber em Dólar Sendo PJ ou Freelancer no Brasil',
    metaDescription:
      'Guia prático para brasileiros PJ e freelancers que recebem de clientes no exterior: taxas de câmbio, impostos, documentação e como não perder dinheiro na conversão.',
    publishDate: '2026-07-29',
    category: 'Renda Internacional',
    image: { src: '/blog/como-receber-em-dolar-sendo-pj-freelancer.svg', alt: 'Como receber em dólar sendo PJ ou freelancer no Brasil — guia SimplifyCalculator Brasil' },
    intro:
      'Cada vez mais brasileiros prestam serviço para clientes nos Estados Unidos e na Europa — desenvolvimento, design, marketing, consultoria — e recebem o pagamento em dólar ou euro. O problema é que a forma como você recebe esse dinheiro pode significar a diferença entre ficar com 96% do valor combinado ou perder 5-8% dele só na conversão de moeda, antes mesmo de pensar em impostos.',
    sections: [
      {
        heading: 'O que muda ao receber em dólar como PJ brasileiro',
        level: 'h2',
        body: [
          'Quando você fatura em dólar como Pessoa Jurídica, o valor recebido em conta no Brasil já chega convertido para reais, geralmente por uma instituição financeira autorizada a operar câmbio. A taxa de câmbio aplicada nessa conversão — e não a "taxa comercial" que você vê no Google — é o que realmente define quanto reais caem na sua conta.',
          'Além da conversão em si, entra em jogo o IOF sobre a operação de câmbio. Receitas de exportação de serviços podem ter IOF zero quando a operação é classificada corretamente, mas algumas plataformas ainda cobram até 0,38%. Também é preciso emitir nota fiscal de exportação de serviço para o cliente estrangeiro.',
        ],
      },
      {
        heading: 'Quanto você perde com uma taxa de câmbio ruim: um exemplo prático',
        level: 'h2',
        body: [
          'Imagine que você fecha um contrato de US$ 3.000 por mês com um cliente nos Estados Unidos. Com o dólar cotado a R$ 5,40 na taxa comercial (a referência do Banco Central), o valor bruto seria R$ 16.200.',
          'Se você recebe por uma conta bancária tradicional que aplica um spread cambial de 4-6% sobre a cotação comercial (comum em bancos de varejo para pessoa física e PJ), você recebe efetivamente algo entre R$ 15.230 e R$ 15.550 — uma perda de R$ 650 a R$ 970 por mês só na conversão, antes de qualquer imposto.',
          'Já em plataformas especializadas em câmbio para PJ e freelancers, o spread costuma ficar entre 0,5% e 2%, o que no mesmo exemplo representaria perder apenas R$ 81 a R$ 324 — uma diferença de até R$ 900 por mês, ou quase R$ 11.000 por ano, apenas trocando de instituição para receber o mesmo contrato.',
        ],
      },
      {
        heading: 'Opções para receber pagamentos internacionais',
        level: 'h2',
        body: [],
      },
      {
        heading: 'Conta bancária tradicional com câmbio',
        level: 'h3',
        body: [
          'É a opção mais simples de configurar (você já tem a conta), mas geralmente a mais cara: bancos de varejo costumam embutir spreads cambiais altos, e o processo de contrato de câmbio pode levar dias úteis para liquidar, atrasando o acesso ao dinheiro.',
        ],
      },
      {
        heading: 'Fintechs especializadas em câmbio e recebimento internacional',
        level: 'h3',
        body: [
          'Plataformas focadas em quem fatura para o exterior costumam cobrar bem menos que os bancos tradicionais. A TechFX, por exemplo, cobra 0,5% sobre o câmbio comercial, com IOF zero para PJ exportadora de serviços e crédito em até 1 dia útil, mas atende apenas PJ. Para pessoa física, opções como Husky e Remessa Online aceitam CPF. Veja o comparativo completo de taxas no nosso artigo [TechFX, Wise, Payoneer e Outras](/pt-br/blog/techfx-vs-wise-vs-payoneer-comparativo/).',
        ],
      },
    ],
    affiliateOffer: {
      title: 'Recebendo pagamentos do exterior? Compare sua taxa de câmbio atual',
      body: 'A TechFX é voltada para PJ brasileira que exporta serviços: 0,5% sobre o câmbio comercial, sem tarifa de conta e com IOF zero para exportação de serviços. Cadastrando pelo nosso link de indicação, os seus três primeiros saques saem com taxa de 0,1%. Em um recebimento de US$ 3.000 com o dólar a R$ 5,50, isso são R$ 66 a mais na conta em cada um deles.',
      ctaText: 'Abrir conta com 0,1% nos 3 primeiros saques',
      url: 'https://app.techfx.com.br/referral/rer1ogkj9myq',
      disclosure: 'Link de indicação: quem se cadastra por ele paga 0,1% em vez de 0,5% nos três primeiros saques, e quem indicou também ganha desconto nas próprias taxas da TechFX.',
    },
    relatedCalculators: [
      { label: 'Calculadora CLT x PJ', href: '/pt-br/calculadoras/calculadora-clt-vs-pj' },
      { label: 'Calculadora de Orçamento Mensal', href: '/pt-br/calculadoras/calculadora-de-orcamento-mensal' },
    ],
  },
  {
    slug: 'techfx-vs-wise-vs-payoneer-comparativo',
    title: 'TechFX, Wise, Payoneer e Outras: Comparativo de Taxas para Receber em Dólar (2026)',
    metaDescription:
      'Comparamos TechFX, Wise, Payoneer, Husky, Remessa Online e PayPal com taxas reais: quanto cai em reais ao receber US$ 2.000, IOF, prazo e quem pode usar cada uma.',
    publishDate: '2026-07-31',
    category: 'Renda Internacional',
    image: { src: '/blog/techfx-vs-wise-vs-payoneer-comparativo.svg', alt: 'Comparativo TechFX, Wise, Payoneer, Husky, Remessa Online e PayPal para receber em dólar no Brasil' },
    intro:
      'Atualizado em novembro de 2026. Se você presta serviço para clientes no exterior, a plataforma que converte seus dólares em reais pode custar de R$ 50 a mais de R$ 1.000 por mês, sobre o mesmo valor recebido. A diferença raramente está na taxa anunciada em destaque: está na soma de spread, tarifa de recebimento, tarifa de saque e IOF. Neste comparativo colocamos seis opções lado a lado, com as taxas publicadas por cada uma, e fazemos a conta completa para um pagamento de US$ 2.000. Para tudo sobre a TechFX (segurança, prazo, contabilidade integrada e quando não vale a pena), veja o [guia completo da TechFX](/pt-br/blog/techfx-e-confiavel-taxas-como-funciona/).',
    sections: [
      {
        heading: 'Resposta rápida: qual escolher',
        level: 'h2',
        body: [
          'Se você tem PJ e exporta serviços, a TechFX é uma das opções mais equilibradas: custo único de 0,5% sobre o câmbio comercial, IOF zero para PJ exportadora de serviços, sem tarifa de conta e crédito em até 1 dia útil. Ela não atende quem recebe como pessoa física.',
          'Se você recebe como pessoa física, as alternativas são Husky, Remessa Online ou Wise. Se a maior parte da sua renda vem de marketplaces como Upwork ou Fiverr, a Payoneer costuma ser o caminho natural pela integração nativa, mesmo sendo mais cara na conversão. O PayPal é a opção mais cara da lista e só compensa quando o cliente exige pagar por ele.',
        ],
      },
      {
        heading: 'Tabela comparativa de taxas',
        level: 'h2',
        body: [
          'As taxas abaixo foram verificadas em novembro de 2026, nos sites oficiais das plataformas e em comparativos públicos. Os números da Wise, da TechFX e da Husky foram conferidos de novo em 30 de novembro de 2026, nos simuladores oficiais de cada uma. Plataformas de câmbio mudam preços com frequência: confirme sempre a cotação exibida no momento da operação, antes de converter.',
        ],
        table: {
          headers: ['Plataforma', 'Custo de conversão', 'Tarifa para receber', 'IOF (PJ exportadora)', 'Prazo para cair em reais', 'Quem pode usar'],
          rows: [
            ['TechFX', '0,5% sobre o câmbio comercial', 'Zero', 'Zero', 'Até 1 dia útil', 'Somente PJ'],
            ['Wise', 'Cerca de 0,49% + US$ 0,37 (USD para BRL)', 'ACH grátis; wire US$ 6,11', '0,38% (cobrado na conversão)', 'Varia', 'PF e PJ (Wise Empresas: R$ 250 de entrada)'],
            ['Husky', 'Até 1% (acima de US$ 1.000) ou US$ 10 fixos (até US$ 1.000)', 'Zero', 'Zero (segundo a Husky)', 'Geralmente 1 dia útil', 'PF e PJ'],
            ['Remessa Online', '0,90% a 0,99% (PJ, até R$ 25 mil)', 'R$ 16,90 em recebimentos até R$ 3 mil', 'Até 0,38%', 'Até 2 dias úteis', 'PF e PJ'],
            ['Payoneer', '1% a 4% no saque para o banco', '1% via ACH; até 3,99% por cartão', 'Depende do banco de saque', 'Varia', 'PF e PJ'],
            ['PayPal', 'Cerca de 3,5% acima do câmbio base', '4,79% + 1,61% internacional + tarifa fixa', 'Depende do banco de saque', 'Varia', 'PF e PJ'],
          ],
          caption: 'Fontes: sites oficiais de TechFX, Wise, Husky, Remessa Online, Payoneer e PayPal, e comparativos públicos, consultados em novembro de 2026.',
        },
      },
      {
        heading: 'Exemplo prático: quanto cai na conta ao receber US$ 2.000',
        level: 'h2',
        body: [
          'Para comparar de forma justa, simulamos o mesmo pagamento de US$ 2.000 de um cliente nos EUA, com o dólar comercial a R$ 5,40 (US$ 2.000 = R$ 10.800,00 na cotação de referência). Os valores abaixo aplicam as taxas publicadas de cada plataforma. Não incluem impostos sobre a sua receita (como o Simples Nacional), que são iguais em qualquer opção.',
        ],
        table: {
          headers: ['Plataforma e cenário', 'Valor em reais', 'Custo total'],
          rows: [
            ['TechFX (0,5%, IOF zero)', 'R$ 10.746,00', 'R$ 54,00'],
            ['Wise, cliente paga via ACH (US$ 17,62 de tarifas, IOF incluído)', 'R$ 10.704,85', 'R$ 95,15'],
            ['Remessa Online (0,99%, sem IOF)', 'R$ 10.693,08', 'R$ 106,92'],
            ['Husky (1%)', 'R$ 10.692,00', 'R$ 108,00'],
            ['Wise, cliente paga via wire (US$ 6,11 + tarifas da conversão)', 'R$ 10.672,13', 'R$ 127,87'],
            ['Remessa Online (0,99% + IOF de 0,38%)', 'R$ 10.652,45', 'R$ 147,55'],
            ['Payoneer (1% para receber + 1% no saque)', 'R$ 10.585,08', 'R$ 214,92'],
            ['Payoneer (1% para receber + 4% no saque)', 'R$ 10.264,32', 'R$ 535,68'],
            ['PayPal (6,4% de tarifas + 3,5% de câmbio)', 'R$ 9.754,99', 'R$ 1.045,01'],
          ],
          caption: 'Dólar comercial de referência: R$ 5,40. Valores ilustrativos, com base nas taxas publicadas em novembro de 2026.',
        },
      },
      {
        heading: 'Como ler esse resultado',
        level: 'h3',
        body: [
          'Para PJ, a TechFX é a mais barata do exemplo: R$ 41 a menos de custo que a Wise no melhor cenário dela (cliente pagando por ACH) e R$ 74 a menos quando o cliente paga por wire. O "a partir de 0,4%" que a Wise anuncia é o piso para todas as moedas. Para converter dólar em real, o simulador da Wise mostrou cerca de 0,49% mais US$ 0,37 de tarifa, e soma 0,38% de IOF na conversão. Além disso, a Wise Empresas cobra R$ 250 para liberar a conta de PJ.',
          'Para quem recebe como pessoa física, a TechFX não é opção. Nesse caso, a disputa fica entre Wise, Husky e Remessa Online, e no exemplo de US$ 2.000 a Wise via ACH sai na frente das outras duas.',
          'Em um ano recebendo US$ 2.000 por mês, a diferença entre a opção mais barata (TechFX) e a Payoneer no pior cenário passa de R$ 5.700. Comparada ao PayPal, chega a quase R$ 11.900. É por isso que vale gastar dez minutos escolhendo a plataforma certa.',
        ],
      },
      {
        heading: 'Plataforma por plataforma',
        level: 'h2',
        body: [],
      },
      {
        heading: 'TechFX',
        level: 'h3',
        body: [
          'Focada em PJ brasileira que exporta serviços. Cobra um custo único de 0,5% aplicado no câmbio, usa a cotação comercial e não tem tarifa de conta nem tarifa fixa por operação. Segundo a própria TechFX, PJ que exporta serviços tem IOF zero nos recebimentos. O crédito em reais acontece em até 1 dia útil, e o valor vai apenas para a conta bancária da própria PJ.',
          'A TechFX atua como correspondente no Brasil do Banco Travelex S.A., que é quem executa as operações de câmbio (Resolução CMN nº 4.935). Ponto de atenção: não serve para quem recebe como pessoa física.',
        ],
      },
      {
        heading: 'Wise',
        level: 'h3',
        body: [
          'Uma das plataformas mais transparentes do mercado: mostra a taxa antes de cada conversão. A tarifa anunciada começa em 0,4%, mas varia por moeda. Para converter dólar em real, o simulador da Wise mostrou US$ 17,62 de tarifas em US$ 2.000 (0,88%), já com 0,38% de IOF. Recebimentos via ACH são gratuitos, e via wire custam US$ 6,11 por pagamento. Aceita pessoa física, e para PJ a Wise Empresas cobra uma taxa única de R$ 250. Faz sentido para quem recebe em várias moedas, quer manter saldo em moeda estrangeira ou usar o cartão no exterior. Veja a comparação direta em [TechFX vs Wise](/pt-br/blog/techfx-vs-wise/).',
        ],
      },
      {
        heading: 'Husky',
        level: 'h3',
        body: [
          'Cobra até 1% em conversões acima de US$ 1.000, ou US$ 10 fixos em valores menores. Informa IOF zero para recebimentos de exportação de serviços e atende PF e PJ. A maioria das transferências cai em 1 dia útil. É correspondente do Ouribank. É uma boa alternativa para freelancers sem CNPJ. Veja a comparação direta em [TechFX vs Husky](/pt-br/blog/techfx-vs-husky/).',
        ],
      },
      {
        heading: 'Remessa Online',
        level: 'h3',
        body: [
          'Para PJ, o spread vai de 0,99% a 0,90% em valores de até R$ 25 mil, e cai para 0,60% acima de R$ 200 mil. Cobra IOF de até 0,38% e uma tarifa extra de R$ 16,90 em recebimentos de até R$ 3 mil. Atende PF e PJ, e o valor fica disponível em até 2 dias úteis. Atenção: o dinheiro precisa ser resgatado em até 180 dias, ou volta para quem pagou.',
        ],
      },
      {
        heading: 'Payoneer',
        level: 'h3',
        body: [
          'Cobra 1% para receber via ACH de um cliente nos EUA, até 3,99% por cartão de crédito, e de 1% a 4% no saque para um banco em outra moeda. Tem uma taxa anual de US$ 29,95 se você receber menos de US$ 6.000 em 12 meses. A grande vantagem é a integração com marketplaces como Upwork e Fiverr, cujos repasses não têm tarifa da Payoneer.',
        ],
      },
      {
        heading: 'PayPal',
        level: 'h3',
        body: [
          'Cobra 4,79% mais uma tarifa fixa por venda, mais 1,61% em pagamentos internacionais, e aplica um spread de cerca de 3,5% na conversão. A transferência para um banco brasileiro é gratuita, mas o custo total já é o mais alto da lista. Só compensa quando o cliente insiste em pagar por ele.',
        ],
      },
      {
        heading: 'IOF: o detalhe que mais muda a conta',
        level: 'h2',
        body: [
          'Receitas de exportação de serviços podem ter IOF zero na conversão para reais, mas isso depende de a operação ser classificada corretamente como exportação de serviços. Algumas plataformas aplicam IOF zero nesses casos (TechFX e Husky informam isso). Outras cobram até 0,38%: o simulador da Wise, por exemplo, inclui 0,38% de IOF na conversão de dólar para real. Em um recebimento de US$ 2.000, 0,38% são cerca de R$ 40 por mês, ou quase R$ 500 por ano.',
          'Antes de escolher, confirme como a plataforma classifica a sua operação, e emita sempre a nota fiscal de exportação de serviço. Se tiver dúvida, fale com o seu contador.',
        ],
      },
      {
        heading: 'Checklist antes de escolher',
        level: 'h2',
        body: [
          '1) Você recebe como PF ou PJ? Isso já elimina opções, como a TechFX para PF. 2) Seu cliente paga por ACH, wire ou marketplace? Isso muda qual plataforma sai mais barata. 3) Some todas as taxas: spread, tarifa de recebimento, tarifa de saque e IOF, não só a taxa em destaque. 4) Compare a cotação final em reais no dia da conversão. 5) Confira se a empresa opera com uma instituição autorizada pelo Banco Central.',
        ],
      },
    ],
    affiliateOffer: {
      title: 'Tem PJ e recebe de clientes no exterior?',
      body: 'A TechFX cobra 0,5% sobre o câmbio comercial, sem tarifa de conta, com IOF zero para PJ exportadora de serviços e crédito em até 1 dia útil. Cadastrando pelo nosso link de indicação, os seus três primeiros saques saem com taxa de 0,1% em vez de 0,5%.',
      ctaText: 'Abrir conta com 0,1% nos 3 primeiros saques',
      url: 'https://app.techfx.com.br/referral/rer1ogkj9myq',
      disclosure: 'Link de indicação: quem se cadastra por ele paga 0,1% em vez de 0,5% nos três primeiros saques, e quem indicou também ganha desconto nas próprias taxas da TechFX. As taxas de todas as plataformas deste comparativo foram tiradas das fontes oficiais de cada uma, independentemente da indicação.',
    },
    relatedCalculators: [
      { label: 'Calculadora CLT x PJ', href: '/pt-br/calculadoras/calculadora-clt-vs-pj' },
      { label: 'Calculadora de Orçamento Mensal', href: '/pt-br/calculadoras/calculadora-de-orcamento-mensal' },
    ],
  },
  {
    slug: 'guia-contas-internacionais-para-brasileiros',
    title: 'Guia Completo de Contas Internacionais para Brasileiros Receberem em USD',
    metaDescription:
      'Entenda os tipos de conta internacional disponíveis para brasileiros receberem em dólar, o passo a passo para abrir uma e os erros mais comuns a evitar.',
    publishDate: '2026-08-05',
    category: 'Renda Internacional',
    image: { src: '/blog/guia-contas-internacionais-para-brasileiros.svg', alt: 'Guia completo de contas internacionais para brasileiros receberem em dólar' },
    intro:
      'Ter uma forma eficiente de receber pagamentos em dólar deixou de ser exclusividade de grandes empresas — hoje, freelancers, consultores e pequenos negócios digitais no Brasil têm acesso a diversas opções de conta internacional, cada uma com um custo e um caso de uso diferente.',
    sections: [
      {
        heading: 'Por que ter uma conta internacional faz diferença',
        level: 'h2',
        body: [
          'Sem uma conta pensada para recebimento internacional, o caminho mais comum é receber direto na conta corrente do banco tradicional, que costuma aplicar o spread cambial mais alto do mercado. Uma conta internacional bem escolhida reduz esse spread, acelera o prazo de liquidação e, em alguns casos, permite manter parte do saldo em dólar antes de converter para reais.',
        ],
      },
      {
        heading: 'Tipos de conta disponíveis para brasileiros',
        level: 'h2',
        body: [],
      },
      {
        heading: 'Conta multimoeda em fintech',
        level: 'h3',
        body: [
          'Permite receber, manter saldo e converter em várias moedas dentro do mesmo aplicativo, com spreads geralmente entre 0,5% e 2%. É a opção mais indicada para quem recebe de clientes diretos no exterior e quer controle sobre quando converter para real.',
        ],
      },
      {
        heading: 'Conta bancária americana via fintech (conta "US")',
        level: 'h3',
        body: [
          'Algumas plataformas oferecem um número de conta bancária americana (routing e account number) para que o cliente no exterior pague como se estivesse fazendo uma transferência doméstica nos EUA, evitando tarifas internacionais de wire transfer do lado do pagador. A conversão para real acontece depois, dentro da mesma plataforma.',
        ],
      },
      {
        heading: 'Plataformas especializadas em câmbio para PJ brasileiro',
        level: 'h3',
        body: [
          'Serviços como a TechFX ficam no meio do caminho: focam especificamente em trazer dólares recebidos do exterior para dentro do sistema bancário brasileiro, com cotação visível antes da conversão e prazo de liquidação mais rápido que bancos tradicionais.',
        ],
      },
      {
        heading: 'Passo a passo para receber seu primeiro pagamento internacional',
        level: 'h2',
        body: [
          '1) Abra conta na plataforma escolhida e complete a verificação de identidade (KYC), que costuma levar de minutos a 1-2 dias úteis. 2) Compartilhe os dados de recebimento (conta multimoeda, conta US ou dados bancários) com seu cliente no exterior. 3) Após o pagamento cair na plataforma, confira a cotação oferecida antes de confirmar a conversão para reais. 4) Emita a nota fiscal de serviço correspondente e guarde o comprovante da operação de câmbio — ambos são importantes para a contabilidade da sua PJ.',
        ],
      },
      {
        heading: 'Erros comuns ao configurar o recebimento internacional',
        level: 'h2',
        body: [
          'Os erros mais frequentes são: converter automaticamente sem comparar a cotação do dia, ignorar a existência do IOF sobre câmbio ao precificar o serviço para o cliente, e não emitir nota fiscal por acreditar que "serviço para o exterior não precisa" — o que pode gerar problemas fiscais mais à frente. Reveja sempre a cotação e a documentação a cada operação, mesmo com um cliente recorrente.',
        ],
      },
    ],
    affiliateOffer: {
      title: 'Pronto para receber seu próximo pagamento em dólar de forma mais eficiente?',
      body: 'A TechFX foi pensada para PJ brasileira que recebe de clientes no exterior: 0,5% sobre o câmbio comercial, IOF zero para exportação de serviços e cotação visível antes de cada conversão. Cadastrando pelo nosso link de indicação, os seus três primeiros saques saem com taxa de 0,1%.',
      ctaText: 'Abrir conta com 0,1% nos 3 primeiros saques',
      url: 'https://app.techfx.com.br/referral/rer1ogkj9myq',
      disclosure: 'Link de indicação: quem se cadastra por ele paga 0,1% em vez de 0,5% nos três primeiros saques, e quem indicou também ganha desconto nas próprias taxas da TechFX.',
    },
    relatedCalculators: [
      { label: 'Calculadora CLT x PJ', href: '/pt-br/calculadoras/calculadora-clt-vs-pj' },
      { label: 'Calculadora de Juros Compostos', href: '/pt-br/calculadoras/calculadora-de-juros-compostos' },
    ],
  },
  {
    slug: 'sac-ou-price-qual-tabela-financiamento-imobiliario-escolher',
    title: 'SAC ou Price: Qual Tabela Economiza Mais no Financiamento Imobiliário em 2026',
    metaDescription:
      'SAC ou Price: entenda a diferença real entre as duas tabelas de amortização, veja um exemplo numérico completo e descubra qual economiza mais no seu financiamento.',
    publishDate: '2026-07-24',
    category: 'Imóveis',
    image: {
      src: '/blog/sac-ou-price-qual-tabela-financiamento-imobiliario-escolher.svg',
      alt: 'SAC ou Price: comparação de tabelas de amortização para financiamento imobiliário no Brasil em 2026',
    },
    intro:
      'Na hora de assinar um financiamento imobiliário no Brasil, o banco quase sempre pergunta: SAC ou Price? A maioria das pessoas responde sem entender de fato a diferença, guiada apenas pelo valor da primeira parcela — que costuma ser menor na Price. Só que essa escolha, feita sem simular os números, pode significar pagar dezenas de milhares de reais a mais de juros ao longo de um financiamento de 20 ou 30 anos.',
    sections: [
      {
        heading: 'A diferença estrutural entre SAC e Price',
        level: 'h2',
        body: [
          'No Sistema de Amortização Constante (SAC), o valor amortizado do saldo devedor é sempre o mesmo em todas as parcelas — só os juros variam, caindo mês a mês porque incidem sobre um saldo devedor cada vez menor. Como consequência, a parcela do SAC começa mais alta e vai diminuindo ao longo do financiamento, mês após mês, até o final do contrato.',
          'Na Tabela Price (Sistema de Amortização Francês), a parcela é fixa do primeiro ao último mês. Para manter esse valor constante enquanto o saldo devedor cai, a composição da parcela muda internamente: no início, a maior parte é juros e uma fração pequena é amortização; perto do fim, a relação se inverte. É esse mecanismo que faz a Price parecer mais barata no começo — a parcela inicial é menor que a do SAC — mas o total de juros pagos ao longo do contrato tende a ser maior.',
        ],
      },
      {
        heading: 'Simulação prática: R$ 400.000 em 30 anos',
        level: 'h2',
        body: [
          'Considere um financiamento de R$ 400.000 a uma taxa de 10% ao ano (aproximadamente 0,8% ao mês), prazo de 360 meses (30 anos) — parâmetros realistas para o financiamento imobiliário SAC/Price no Brasil em 2026, considerando a Selic e o custo de crédito habitacional do período.',
          'No SAC, a amortização mensal fixa é de R$ 400.000 ÷ 360 = R$ 1.111,11. A primeira parcela soma essa amortização aos juros do mês (0,8% sobre R$ 400.000, ou R$ 3.200), totalizando cerca de R$ 4.311. Como o saldo devedor cai a cada mês, a parcela também cai — chegando perto de R$ 1.120 na última parcela, quando os juros já são quase zero.',
          'Na Price, a fórmula de prestação constante resulta em uma parcela fixa de aproximadamente R$ 3.393 durante os 360 meses inteiros. Ela é bem menor que a primeira parcela do SAC (R$ 4.311), o que explica por que tanta gente escolhe a Price "porque cabe melhor no orçamento hoje" — mas essa mesma parcela de R$ 3.393 continua sendo cobrada mesmo lá pelo mês 300, quando no SAC ela já teria caído para bem menos de R$ 2.000.',
          'Somando tudo: o total pago em juros no SAC gira em torno de R$ 577.600 ao longo dos 30 anos. Na Price, pela mesma dívida e taxa, o total de juros chega a aproximadamente R$ 821.350 — uma diferença de cerca de R$ 243.750 apenas na forma como a dívida é amortizada, sem nenhuma mudança na taxa contratada.',
        ],
      },
      {
        heading: 'Por que a Price custa tanto mais no longo prazo',
        level: 'h2',
        body: [
          'A explicação está em quando a dívida é reduzida. No SAC, o saldo devedor cai de forma linear e mais rápida nos primeiros anos, então os juros (que incidem sobre esse saldo) somam menos ao longo do tempo. Na Price, como a amortização inicial é proporcionalmente menor, o saldo devedor permanece mais alto por mais tempo — e juros sobre um saldo maior, por mais tempo, resultam em um total de juros bem superior, mesmo com parcelas nominalmente menores no início.',
          'Esse efeito fica mais forte quanto maior o prazo do financiamento. Em contratos curtos (10-15 anos), a diferença entre SAC e Price é proporcionalmente menor; em financiamentos imobiliários de 25-35 anos, comuns no Brasil, o efeito composto ao longo de tantos meses faz a diferença total crescer de forma expressiva.',
        ],
      },
      {
        heading: 'Quando a Price ainda pode fazer sentido',
        level: 'h3',
        body: [
          'A Price não é sempre a escolha errada. Para quem tem orçamento apertado hoje mas espera renda crescente (início de carreira, por exemplo) ou simplesmente não conseguiria arcar com a parcela inicial mais alta do SAC, a Price viabiliza a compra do imóvel que talvez não fosse possível de outra forma. Também vale considerar se o valor "economizado" na parcela inicial da Price seria de fato investido a uma taxa competitiva — caso contrário, a vantagem de fluxo de caixa no início tende a não compensar o custo total maior no fim.',
        ],
      },
      {
        heading: 'Quando o SAC é a escolha mais racional',
        level: 'h3',
        body: [
          'Para quem consegue arcar com a parcela inicial mais alta sem comprometer o orçamento essencial, o SAC praticamente sempre resulta em menos juros pagos no total — além de reduzir o saldo devedor mais rapidamente, o que é relevante em caso de quitação antecipada ou portabilidade de crédito para outro banco no meio do contrato. Quem pretende quitar o financiamento antes do prazo final (algo comum no Brasil) se beneficia ainda mais do SAC, porque o saldo devedor já estará proporcionalmente menor em qualquer ponto do contrato.',
        ],
      },
      {
        heading: 'Como simular o seu próprio caso antes de assinar',
        level: 'h2',
        body: [
          'Os números acima usam uma taxa e um valor de exemplo — o resultado real do seu financiamento depende do valor do imóvel, da taxa negociada com o banco (que varia por instituição, relacionamento bancário e uso do FGTS) e do prazo escolhido. Use a Calculadora de Financiamento Imobiliário (SAC x Price) para simular lado a lado as duas tabelas com os números exatos do seu contrato antes de assinar, e a Calculadora de Tabela Price para ver o detalhamento completo de amortização e juros parcela a parcela caso opte pela Price.',
          'Vale simular também o cenário de amortização extra: tanto no SAC quanto na Price, usar recursos como o saque do FGTS ou o 13º salário para amortizar o saldo devedor antecipadamente reduz o total de juros pagos — mas o impacto proporcional costuma ser ainda mais expressivo na Price, justamente por ela carregar um saldo devedor mais alto por mais tempo.',
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Calculadora de Financiamento Imobiliário (SAC x Price)', href: '/pt-br/calculadoras/calculadora-de-financiamento-imobiliario' },
      { label: 'Calculadora de Tabela Price', href: '/pt-br/calculadoras/tabela-price-calculadora' },
      { label: 'Calculadora de Juros Compostos', href: '/pt-br/calculadoras/calculadora-de-juros-compostos' },
    ],
  },
  {
    slug: 'como-calcular-salario-liquido-clt-inss-irrf',
    title: 'Como Calcular seu Salário Líquido CLT em 2026: Tabelas do INSS e do IRRF e a Isenção até R$ 5 Mil',
    metaDescription:
      'Entenda como INSS e IRRF são descontados do salário CLT em 2026, incluindo a isenção de IR até R$ 5 mil, com exemplos completos do bruto ao líquido.',
    publishDate: '2026-08-10',
    category: 'Renda',
    image: {
      src: '/blog/como-calcular-salario-liquido-clt-inss-irrf.svg',
      alt: 'Como calcular o salário líquido CLT a partir da tabela do INSS e do IRRF — guia SimplifyCalculator Brasil',
    },
    intro:
      'Quase todo trabalhador CLT já se perguntou por que o salário que cai na conta é bem menor que o valor combinado na carteira. A resposta está em dois descontos obrigatórios — INSS e Imposto de Renda Retido na Fonte (IRRF) — que não são um percentual único aplicado sobre o salário todo, mas sim uma soma de faixas progressivas. Entender essa mecânica evita duas confusões comuns: achar que está pagando mais imposto do que realmente paga, ou ser pego de surpresa quando um aumento de salário empurra parte da renda para uma faixa de alíquota mais alta.',
    sections: [
      {
        heading: 'O INSS é descontado por faixas, não sobre o salário inteiro',
        level: 'h2',
        body: [
          'O erro mais comum é multiplicar o salário bruto inteiro pela alíquota da faixa em que ele se enquadra. Não é assim que funciona. O desconto do INSS é progressivo: cada faixa de salário paga sua própria alíquota, e o valor final é a soma dessas parcelas — de forma parecida com o Imposto de Renda de pessoa física na declaração anual, só que aplicado mês a mês diretamente na folha de pagamento.',
          'Isso significa que, mesmo quando alguém está na faixa de 14%, apenas a fatia do salário que ultrapassa o limite da faixa anterior é tributada a 14% — o restante continua sendo taxado nas alíquotas menores das faixas de baixo.',
        ],
      },
      {
        heading: 'A tabela do INSS por faixa salarial',
        level: 'h3',
        body: [
          'A tabela vigente desde janeiro de 2026 (Portaria Interministerial MPS/MF nº 13, de 09/01/2026) funciona assim: até R$ 1.621,00, a alíquota é de 7,5%; de R$ 1.621,01 até R$ 2.902,84, a fatia paga 9%; de R$ 2.902,85 até R$ 4.354,27, a fatia paga 12%; e de R$ 4.354,28 até o teto de R$ 8.475,55, a fatia paga 14%. Quem ganha acima do teto contribui com o valor máximo, de cerca de R$ 988,09, já que o INSS não incide sobre o excedente. A tabela é reajustada todo início de ano junto com o salário mínimo.',
        ],
      },
      {
        heading: 'Como funciona o desconto do IRRF',
        level: 'h2',
        body: [
          'O Imposto de Renda Retido na Fonte segue a mesma lógica progressiva, mas incide sobre uma base de cálculo, não sobre o salário bruto. Desde 2026 há ainda uma terceira etapa: depois de calcular o imposto pela tabela, aplica-se a redução criada pela Lei 15.270/2025, que zera o IR de quem ganha até R$ 5.000 por mês e reduz parte do imposto de quem ganha até R$ 7.350.',
        ],
      },
      {
        heading: 'Tabela do IRRF de 2026, desconto simplificado e redução da Lei 15.270',
        level: 'h3',
        body: [
          'Na tabela mensal de 2026, a base de cálculo até R$ 2.428,80 é isenta. De R$ 2.428,81 até R$ 2.826,65, a alíquota é 7,5% com parcela a deduzir de R$ 182,16. De R$ 2.826,66 até R$ 3.751,05, 15% com dedução de R$ 394,16. De R$ 3.751,06 até R$ 4.664,68, 22,5% com dedução de R$ 675,49. Acima de R$ 4.664,68, 27,5% com dedução de R$ 908,73. A "dedução" de cada faixa existe justamente para simplificar o cálculo progressivo em uma única multiplicação seguida de subtração, sem precisar somar faixa por faixa manualmente.',
          'A base de cálculo é o salário bruto menos o maior destes dois valores: as deduções legais (INSS, R$ 189,59 por dependente e eventual pensão alimentícia) ou o desconto simplificado mensal de R$ 607,20. A folha calcula os dois e usa o que der menos imposto.',
          'Por último vem a redução da Lei 15.270/2025, calculada sobre o salário bruto, e não sobre a base: até R$ 5.000, ela é de até R$ 312,89, o suficiente para zerar o imposto; entre R$ 5.000,01 e R$ 7.350, a redução é de R$ 978,62 − (0,133145 × salário bruto), diminuindo até sumir; acima de R$ 7.350 não há redução.',
        ],
      },
      {
        heading: 'Exemplo 1: salário bruto de R$ 5.000 (IR zero em 2026)',
        level: 'h2',
        body: [
          'Primeiro, o INSS, faixa a faixa: 7,5% sobre R$ 1.621,00 = R$ 121,58; 9% sobre a fatia de R$ 1.281,84 = R$ 115,37; 12% sobre a fatia de R$ 1.451,43 = R$ 174,17; e 14% sobre a fatia de R$ 645,73 (de R$ 4.354,28 a R$ 5.000,00) = R$ 90,40. Somando as fatias sem arredondar cada uma, o total é R$ 501,51.',
          'Em seguida, a base do IR. As deduções legais somam R$ 501,51, menos que o desconto simplificado de R$ 607,20, então vale o simplificado: R$ 5.000,00 − R$ 607,20 = R$ 4.392,80. Na faixa de 22,5%: R$ 4.392,80 × 22,5% − R$ 675,49 = R$ 312,89 de imposto pela tabela.',
          'Por fim, a redução: como o salário bruto é de até R$ 5.000, ela é de até R$ 312,89 — exatamente o imposto calculado. O IRRF fica em zero, e o salário líquido é R$ 5.000,00 − R$ 501,51 = R$ 4.498,49. Pelas tabelas de 2025, esse mesmo salário teria cerca de R$ 326 de IR retido todo mês.',
        ],
      },
      {
        heading: 'Exemplo 2: salário bruto de R$ 6.000 (redução parcial)',
        level: 'h2',
        body: [
          'O INSS soma R$ 641,51 (as três primeiras faixas, R$ 411,12, mais 14% sobre R$ 1.645,73, ou R$ 230,40). Agora as deduções legais (R$ 641,51) são maiores que o desconto simplificado, então a base é R$ 6.000,00 − R$ 641,51 = R$ 5.358,49.',
          'Pela tabela: R$ 5.358,49 × 27,5% − R$ 908,73 = R$ 564,85. A redução, calculada sobre o bruto, é R$ 978,62 − (0,133145 × R$ 6.000) = R$ 179,75. O IRRF final fica em R$ 385,10, e o salário líquido em R$ 6.000,00 − R$ 641,51 − R$ 385,10 = R$ 4.973,39.',
        ],
      },
      {
        heading: 'FGTS não é desconto do salário',
        level: 'h3',
        body: [
          'Um engano recorrente é incluir o FGTS na conta do salário líquido. O FGTS (8% do salário bruto) é um depósito que o empregador faz em nome do trabalhador em uma conta vinculada na Caixa — ele não sai do salário do funcionário e não reduz o valor líquido recebido. Também vale lembrar que 13º salário e férias têm cálculo de INSS e IRRF próprios, feitos separadamente da folha mensal, e não entram nessa conta do salário regular do mês.',
        ],
      },
      {
        heading: 'Por que um aumento de salário não "some" com desconto maior',
        level: 'h2',
        body: [
          'Como tanto o INSS quanto o IRRF são progressivos, receber um aumento que empurra parte do salário para uma faixa mais alta nunca reduz o valor líquido total recebido — a alíquota maior incide apenas sobre a fatia que ultrapassa o novo limite, nunca sobre o salário inteiro retroativamente. Esse medo ("vou ganhar mais mas vou receber menos por causa do imposto") é comum, mas matematicamente não acontece em nenhum dos dois tributos.',
          'Um detalhe de 2026: entre R$ 5.000 e R$ 7.350, cada real a mais de salário também reduz o desconto da Lei 15.270. Por isso, nessa faixa, o aumento líquido é menor do que parece: de cada R$ 100 de aumento, sobram cerca de R$ 45 a R$ 50. Ainda assim, ganhar mais sempre resulta em mais dinheiro no bolso.',
        ],
      },
      {
        heading: 'Simule o seu próprio salário',
        level: 'h2',
        body: [
          'Os valores exatos das faixas de INSS e IRRF são reajustados todo início de ano, então vale sempre conferir a tabela vigente antes de fazer suas contas. Use a Calculadora de Salário Líquido CLT para simular o seu salário bruto exato, incluindo dependentes e outras deduções, e a Calculadora CLT x PJ caso você esteja avaliando migrar de regime — a comparação de renda líquida entre os dois é bem diferente do que a maioria imagina antes de simular os números.',
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Calculadora de Salário Líquido CLT', href: '/pt-br/calculadoras/calculadora-de-salario-liquido' },
      { label: 'Calculadora CLT x PJ', href: '/pt-br/calculadoras/calculadora-clt-vs-pj' },
      { label: 'Calculadora de Orçamento Mensal', href: '/pt-br/calculadoras/calculadora-de-orcamento-mensal' },
    ],
  },
  {
    slug: 'pgbl-ou-vgbl-qual-paga-menos-imposto-de-renda',
    title: 'PGBL ou VGBL: Qual Previdência Privada Paga Menos Imposto de Renda',
    metaDescription:
      'PGBL ou VGBL: entenda a diferença na dedução de imposto de renda, a tabela regressiva e simule qual previdência privada compensa mais no seu caso.',
    publishDate: '2026-08-12',
    category: 'Aposentadoria',
    image: {
      src: '/blog/pgbl-ou-vgbl-qual-paga-menos-imposto-de-renda.svg',
      alt: 'PGBL ou VGBL: comparação de tributação e dedução de Imposto de Renda na previdência privada brasileira',
    },
    intro:
      'Quem decide complementar a aposentadoria do INSS com um plano de previdência privada esbarra rapidamente numa pergunta que a propaganda do banco raramente explica direito: PGBL ou VGBL? A diferença entre os dois não está no investimento em si — ambos podem aplicar exatamente na mesma carteira de fundos, com o mesmo gestor e a mesma taxa de administração — mas em como e quando o Imposto de Renda é cobrado. Escolher o regime errado para o seu perfil pode significar pagar milhares de reais a mais de imposto ao longo de décadas, mesmo com o rendimento bruto sendo idêntico.',
    sections: [
      {
        heading: 'PGBL e VGBL são regimes de tributação, não tipos de investimento',
        level: 'h2',
        body: [
          'O erro mais comum é tratar PGBL e VGBL como se fossem produtos de investimento concorrentes, como CDB e Tesouro Direto. Na prática, os dois são apenas "envelopes fiscais": dentro de qualquer um deles, seu dinheiro pode estar aplicado em fundos de renda fixa, multimercado ou até ações, exatamente como em qualquer outro investimento. O que muda entre PGBL e VGBL é exclusivamente a forma como a Receita Federal trata suas contribuições e o seu resgate.',
          'No PGBL, você pode deduzir as contribuições da base de cálculo do Imposto de Renda anual, dentro de um limite — mas paga IR sobre o valor total resgatado (contribuições mais rendimento) no futuro. No VGBL, não há dedução na contribuição, mas o IR no resgate incide apenas sobre o rendimento, nunca sobre o valor que você mesmo depositou.',
        ],
      },
      {
        heading: 'A dedução de até 12% da renda bruta anual no PGBL',
        level: 'h2',
        body: [
          'O PGBL permite deduzir da base de cálculo do IR anual até 12% da renda bruta tributável do ano — mas essa vantagem só existe para quem contribui ao INSS (ou a regime próprio de previdência) e declara o Imposto de Renda pelo modelo completo. Quem usa a declaração simplificada, ou não tem renda tributável relevante sujeita ao INSS, simplesmente não acessa esse benefício, por mais que contribua ao plano.',
          'Um exemplo direto: alguém com renda bruta tributável de R$ 120.000 no ano pode deduzir até R$ 14.400 (12%) em contribuições ao PGBL. Contribuir além desse limite ainda é permitido, mas o excedente não gera nenhuma dedução adicional — nesse caso, faz mais sentido direcionar o valor extra para um VGBL. É importante entender que essa dedução adia o imposto, não o elimina: o valor total resgatado no futuro, incluindo a parte que foi deduzida lá atrás, será tributado integralmente.',
        ],
      },
      {
        heading: 'VGBL: sem dedução, mas base de cálculo menor no resgate',
        level: 'h2',
        body: [
          'O VGBL não oferece nenhuma dedução na hora da contribuição, independente do modelo de declaração do contribuinte. A compensação vem no resgate: o Imposto de Renda incide apenas sobre o rendimento acumulado, nunca sobre o principal que você mesmo aportou — o que reduz consideravelmente a base tributável em comparação com o PGBL, onde o resgate inteiro é tributado.',
          'Por isso, o VGBL costuma ser a escolha mais indicada para quem declara pelo modelo simplificado, para autônomos e informais sem base de INSS relevante, e para qualquer contribuição que ultrapasse o teto de 12% dedutível do PGBL — nesses casos, o PGBL não traria nenhuma vantagem fiscal na entrada, então só restaria a desvantagem de tributar o principal na saída.',
        ],
      },
      {
        heading: 'Tabela regressiva ou progressiva: a segunda decisão que pesa tanto quanto PGBL x VGBL',
        level: 'h2',
        body: [],
      },
      {
        heading: 'Tabela regressiva: quanto mais tempo o dinheiro fica investido, menor a alíquota',
        level: 'h3',
        body: [
          'Na tabela regressiva, a alíquota do IR cai conforme o tempo de permanência de cada contribuição: 35% para resgates em até 2 anos, 30% de 2 a 4 anos, 25% de 4 a 6 anos, 20% de 6 a 8 anos, 15% de 8 a 10 anos, e 10% para prazos acima de 10 anos. Um detalhe frequentemente ignorado é que o prazo conta por parcela individual, não pelo plano como um todo — cada contribuição mensal tem seu próprio relógio rodando a partir da data em que foi feita, então um plano com 15 anos de existência ainda pode ter parte do saldo (as contribuições mais recentes) tributada a alíquotas mais altas que 10%.',
          'A tabela regressiva costuma ser a mais vantajosa para quem está pensando em aposentadoria de fato — um horizonte de acumulação de 10, 15, 20 anos — porque a alíquota mínima de 10% é bem menor que qualquer faixa da tabela progressiva do salário.',
        ],
      },
      {
        heading: 'Tabela progressiva: mesma lógica do salário, indicada para prazos mais curtos',
        level: 'h3',
        body: [
          'A tabela progressiva usa as mesmas faixas do IRRF sobre salário (isenção na base, depois alíquotas de 7,5%, 15%, 22,5% e 27,5%), com retenção antecipada de 15% no resgate e ajuste na declaração anual do IR. Ela costuma ser mais indicada para quem pretende resgatar em prazo mais curto, ou espera estar em uma faixa de renda baixa (aposentado sem outras fontes relevantes de renda, por exemplo) no momento do resgate — nesse cenário, a alíquota efetiva final pode ficar até menor que os 10% mínimos da tabela regressiva.',
        ],
      },
      {
        heading: 'Exemplo numérico: PGBL x VGBL em 12 anos de aportes mensais',
        level: 'h2',
        body: [
          'Considere um aporte de R$ 500 por mês (R$ 6.000 por ano) durante 12 anos, com retorno de 8% ao ano, dentro do limite dedutível de 12% da renda em ambos os cenários. Ao final do período, o saldo acumulado seria de aproximadamente R$ 117.980 — dos quais R$ 72.000 vieram das contribuições e cerca de R$ 45.980 são rendimento. Para simplificar, vamos aplicar a alíquota de 10% da tabela regressiva a todo o saldo. Na prática, as parcelas aportadas há menos de 10 anos pagariam um pouco mais, mas isso afeta PGBL e VGBL da mesma forma e não muda a conclusão.',
          'No VGBL, o IR incide só sobre o rendimento: 10% de R$ 45.980 = R$ 4.598, deixando um resgate líquido de aproximadamente R$ 113.382. No PGBL, o IR incide sobre o saldo total resgatado: 10% de R$ 117.980 = R$ 11.798, resultando em R$ 106.182 líquidos — à primeira vista, R$ 7.200 a menos que o VGBL.',
          'Mas o PGBL também gerou economia de imposto ano a ano: supondo uma alíquota marginal de 27,5% (declaração completa, faixa mais alta), deduzir R$ 6.000 por ano reduziu o IR devido em R$ 1.650 por ano, totalizando R$ 19.800 ao longo dos 12 anos — dinheiro que ficou disponível para o contribuinte gastar, investir ou reaportar a cada ano. Somando essa economia (de forma conservadora, sem reinvestir) ao resgate líquido do PGBL, o total chega a R$ 125.982, cerca de R$ 12.600 acima do VGBL nesse cenário específico.',
          'A conclusão prática: o PGBL só supera o VGBL quando o contribuinte realmente aproveita a dedução (declaração completa, base de INSS suficiente, dentro do limite de 12%) e está em uma alíquota marginal alta o bastante para a economia anual compensar a tributação maior no resgate. Fora dessas condições — declaração simplificada, contribuições acima do teto dedutível, ou alíquota marginal baixa — o VGBL tende a deixar mais dinheiro no bolso no final.',
        ],
      },
      {
        heading: 'Quando o PGBL costuma valer mais a pena',
        level: 'h3',
        body: [
          'Declaração completa do IR, renda tributável com desconto de INSS relevante, alíquota marginal na faixa de 22,5% ou 27,5%, contribuições dentro do limite de 12% da renda bruta anual, e disposição de manter o dinheiro investido por 10 anos ou mais para acessar a alíquota mínima da tabela regressiva — essa é a combinação de fatores que costuma fazer o PGBL compensar de fato.',
        ],
      },
      {
        heading: 'Quando o VGBL costuma valer mais a pena',
        level: 'h3',
        body: [
          'Declaração simplificada, renda sem base relevante de INSS (parte de autônomos e informais), contribuições que já ultrapassam o teto dedutível de 12% do PGBL, ou simplesmente a preferência por manter o planejamento simples sem depender de reaproveitar a economia fiscal todo ano — nesses casos, o VGBL tende a ser a escolha mais direta e, na maioria das vezes, também a mais vantajosa financeiramente.',
        ],
      },
      {
        heading: 'Simule o seu caso antes de contratar',
        level: 'h2',
        body: [
          'Os números deste artigo usam um cenário fixo de aporte, prazo e retorno — o resultado real depende da sua renda tributável, do seu modelo de declaração e do prazo que você pretende manter o dinheiro investido. Use a Calculadora de Aposentadoria e Previdência Privada para projetar o saldo acumulado no seu prazo e aporte reais, e a Calculadora de Salário Líquido CLT para estimar sua alíquota marginal de IR atual — ela é o principal fator que determina se a dedução do PGBL realmente compensa no seu caso.',
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Calculadora de Aposentadoria e Previdência Privada', href: '/pt-br/calculadoras/calculadora-de-aposentadoria' },
      { label: 'Calculadora de Salário Líquido CLT', href: '/pt-br/calculadoras/calculadora-de-salario-liquido' },
      { label: 'Calculadora de Juros Compostos', href: '/pt-br/calculadoras/calculadora-de-juros-compostos' },
    ],
  },
  {
    slug: 'bola-de-neve-ou-avalanche-qual-metodo-quitar-dividas',
    title: 'Bola de Neve ou Avalanche: Qual Método Economiza Mais na Hora de Quitar Dívidas',
    metaDescription:
      'Bola de neve ou avalanche: compare os dois métodos mais usados para quitar dívidas com juros diferentes, veja uma simulação numérica completa e qual poupa mais.',
    publishDate: '2026-08-27',
    category: 'Dívidas',
    image: {
      src: '/blog/bola-de-neve-ou-avalanche-qual-metodo-quitar-dividas.svg',
      alt: 'Bola de neve ou avalanche: comparação dos dois métodos de quitação de múltiplas dívidas com simulação numérica',
    },
    intro:
      'Quem tem mais de uma dívida em aberto — cheque especial, cartão no rotativo, empréstimo pessoal, financiamento — esbarra cedo ou tarde na mesma pergunta: qual dívida pagar primeiro quando sobra pouco dinheiro extra no mês? Existem dois métodos consagrados para responder isso, bola de neve e avalanche, e a escolha entre eles pode significar milhares de reais de diferença no total pago em juros, mesmo quando o valor mensal disponível é exatamente o mesmo.',
    sections: [
      {
        heading: 'Duas filosofias diferentes para o mesmo problema',
        level: 'h2',
        body: [
          'Os dois métodos partem da mesma lógica-base: você paga o mínimo em todas as dívidas, exceto em uma — a "dívida-alvo" — na qual concentra qualquer valor extra disponível no mês. Quando essa dívida é quitada, o valor total que estava sendo pago nela (mínimo mais extra) migra inteiro para a próxima dívida-alvo, criando um efeito cumulativo que acelera a cada quitação. A diferença entre bola de neve e avalanche está exclusivamente em qual dívida vira alvo primeiro.',
        ],
      },
      {
        heading: 'Bola de neve: começa pela dívida de menor saldo',
        level: 'h2',
        body: [
          'No método bola de neve, popularizado pelo consultor financeiro americano Dave Ramsey, a dívida-alvo é sempre a de menor saldo devedor, independentemente da taxa de juros que ela cobra. A lógica não é matemática, é comportamental: quitar uma dívida inteira rapidamente gera uma vitória concreta e visível, o que mantém a motivação de quem está no processo — muitas vezes mais determinante para o sucesso do plano do que economizar o máximo possível em juros.',
        ],
      },
      {
        heading: 'Avalanche: começa pela dívida de maior taxa de juros',
        level: 'h2',
        body: [
          'No método avalanche, a dívida-alvo é sempre a que cobra a maior taxa de juros, não importa o tamanho do saldo. No Brasil, isso quase sempre aponta primeiro para o rotativo do cartão de crédito ou o cheque especial — as modalidades mais caras do mercado de crédito, muitas vezes acima de 10-15% ao mês. Do ponto de vista puramente matemático, a avalanche é a estratégia ótima: ela minimiza o total de juros pagos ao longo de todo o processo de quitação.',
        ],
      },
      {
        heading: 'Simulação real: as mesmas três dívidas, dois métodos, resultados diferentes',
        level: 'h2',
        body: [
          'Considere alguém com três dívidas simultâneas: um financiamento de carro com saldo de R$ 2.000 a 1,8% ao mês, um empréstimo pessoal de R$ 5.000 a 3,5% ao mês, e um cartão no rotativo de R$ 9.000 a 14% ao mês — um cenário bem comum no Brasil, onde o rotativo costuma ser a dívida mais cara e também a de maior saldo. Essa pessoa consegue pagar R$ 600 além dos pagamentos mínimos das três dívidas (R$ 150, R$ 300 e R$ 1.400, respectivamente) todo mês.',
        ],
      },
      {
        heading: 'O que acontece na bola de neve',
        level: 'h3',
        body: [
          'Seguindo a ordem do menor saldo, a bola de neve ataca primeiro o financiamento do carro (quitado no mês 3), depois o empréstimo pessoal (quitado no mês 8) e só então o cartão rotativo, que recebe apenas o pagamento mínimo durante os primeiros 8 meses — tempo suficiente para acumular juros consideráveis a 14% ao mês sobre um saldo de R$ 9.000. A última dívida é quitada no mês 12, com um total de R$ 12.793,31 pagos em juros ao longo de todo o processo.',
        ],
      },
      {
        heading: 'O que acontece na avalanche',
        level: 'h3',
        body: [
          'Seguindo a ordem da maior taxa, a avalanche ataca o cartão rotativo desde o primeiro mês, quitando-o no mês 8, quatro meses antes do que na bola de neve, e deixando o empréstimo pessoal e o financiamento do carro (as dívidas mais baratas) para depois. Tudo fica quitado no mês 10, dois meses antes, e o total pago em juros cai para R$ 7.877,99: uma economia de R$ 4.915,32 só pela ordem em que as dívidas foram atacadas, sem nenhuma mudança no valor mensal disponível.',
        ],
      },
      {
        heading: 'Por que a diferença é tão grande neste exemplo',
        level: 'h2',
        body: [
          'A diferença de quase R$ 4.900 vem inteiramente do tempo que o rotativo do cartão — de longe a dívida mais cara do exemplo — passa acumulando juros de 14% ao mês sobre um saldo alto. Quanto maior a taxa de uma dívida e quanto mais tempo ela permanece intocada recebendo só o pagamento mínimo, maior o custo de deixá-la por último. Esse efeito se intensifica ainda mais quando a dívida mais cara também tem o maior saldo, como costuma acontecer no rotativo do cartão e no cheque especial no Brasil.',
        ],
      },
      {
        heading: 'Quando a bola de neve pode valer a pena mesmo assim',
        level: 'h2',
        body: [
          'A vantagem matemática da avalanche só se converte em economia real se a pessoa realmente seguir o plano até o fim — e é exatamente aí que muita gente desiste no meio do caminho, especialmente quando a dívida mais cara também é a maior e leva meses para mostrar qualquer progresso visível. Para quem já tentou quitar dívidas antes e abandonou o plano por falta de motivação, o ganho comportamental da bola de neve (quitar algo rápido e sentir o progresso) pode compensar a diferença em juros — o melhor método, na prática, é o que a pessoa consegue sustentar até zerar todas as dívidas.',
        ],
      },
      {
        heading: 'Um método híbrido: o melhor dos dois mundos',
        level: 'h2',
        body: [
          'Uma variação comum é usar a bola de neve para quitar rapidamente uma primeira dívida pequena (para ganhar o impulso inicial) e, a partir da segunda dívida-alvo em diante, migrar para a lógica da avalanche, priorizando sempre a maior taxa de juros entre as dívidas restantes. Essa combinação mantém parte do benefício motivacional do início do processo sem abrir mão da maior parte da economia financeira ao longo do caminho — e costuma ser um bom ponto de partida para quem está em dúvida entre os dois métodos.',
        ],
      },
      {
        heading: 'Como simular o seu próprio caso',
        level: 'h2',
        body: [
          'Os números deste exemplo usam três dívidas e uma taxa de juros específicas — o resultado real depende do número de dívidas que você tem, do saldo e da taxa de cada uma, e do valor extra disponível por mês. Use a Calculadora de Quitação de Dívidas para simular cada uma das suas dívidas individualmente e entender quanto tempo e juros cada uma consome isoladamente, e a Calculadora de Cartão de Crédito (Rotativo) se o cartão for uma das dívidas na sua lista — ela mostra especificamente o impacto de manter um saldo no rotativo mês a mês.',
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Calculadora de Quitação de Dívidas', href: '/pt-br/calculadoras/calculadora-de-quitacao-de-dividas' },
      { label: 'Calculadora de Cartão de Crédito (Rotativo)', href: '/pt-br/calculadoras/calculadora-de-cartao-de-credito' },
      { label: 'Calculadora de Financiamento', href: '/pt-br/calculadoras/calculadora-de-financiamento' },
    ],
  },
  {
    slug: 'cet-custo-efetivo-total-como-comparar-financiamentos',
    title: 'CET: Como o Custo Efetivo Total Revela o Preço Real do Seu Financiamento',
    metaDescription:
      'O CET reúne juros, IOF, tarifas e seguros em uma taxa anual única. Veja como é calculado, por que difere da taxa anunciada e como usá-lo para comparar propostas.',
    publishDate: '2026-09-09',
    category: 'Dívidas',
    image: {
      src: '/blog/cet-custo-efetivo-total-como-comparar-financiamentos.svg',
      alt: 'Banner do artigo sobre CET (Custo Efetivo Total) mostrando juros, IOF, tarifas e seguros somados no custo real de um financiamento — SimplifyCalculator Brasil',
    },
    intro:
      'Quando um banco ou uma financeira anuncia um empréstimo a "1,99% ao mês", esse número quase nunca é o que você vai realmente pagar. Sobre a taxa de juros incidem impostos, tarifas de cadastro, seguros embutidos e outros encargos que o anúncio costuma deixar de fora. O Custo Efetivo Total, ou CET, existe justamente para reunir tudo isso em uma única taxa anual — e, no Brasil, o Banco Central obriga toda instituição a informá-lo antes da contratação. Entender o CET é o que separa comparar propostas de verdade de cair na proposta com a manchete mais bonita.',
    sections: [
      {
        heading: 'O que o CET mede que a taxa de juros não mostra',
        level: 'h2',
        body: [
          'A taxa de juros nominal de um financiamento responde a uma pergunta específica: quanto custa, ao mês ou ao ano, o dinheiro emprestado. O problema é que um contrato de crédito raramente cobra só juros. Há um imposto federal sobre a operação, pode haver tarifa de abertura de crédito, avaliação de bem, registro de contrato e seguros que são somados à prestação. Todos esses valores encarecem o financiamento, mas nenhum deles aparece na taxa de juros anunciada.',
          'O CET traduz esse conjunto de custos em uma taxa percentual anual equivalente. Tecnicamente, ele é a taxa que iguala o valor efetivamente liberado para o cliente ao fluxo de todas as parcelas e encargos ao longo do contrato — o mesmo conceito de taxa interna de retorno usado em análise de investimentos, só que aplicado do ponto de vista de quem toma o empréstimo. Por isso o CET é sempre expresso em porcentagem ao ano, mesmo quando as parcelas são mensais.',
          'Na prática, o CET é o número que responde à pergunta que interessa: considerando absolutamente tudo que sai do meu bolso, qual o custo anual desse crédito?',
        ],
      },
      {
        heading: 'O que entra no cálculo do CET',
        level: 'h2',
        body: [
          'O CET não é um número arbitrário: ele soma, dentro do mesmo fluxo de caixa, quatro grupos de custo que a taxa de juros ignora. Vale conhecer cada um deles para saber o que perguntar em cada proposta.',
        ],
      },
      {
        heading: 'IOF (Imposto sobre Operações Financeiras)',
        level: 'h3',
        body: [
          'O IOF incide sobre praticamente toda operação de crédito para pessoa física. A cobrança tem duas partes: uma alíquota fixa aplicada sobre o valor contratado e uma parcela diária proporcional ao prazo, limitada a 365 dias. Em empréstimos de prazo mais longo, o IOF acumulado chega perto do seu teto e representa um custo relevante logo na largada, porque é descontado do valor liberado ou somado ao saldo devedor já no primeiro dia.',
          'As alíquotas do IOF são definidas por decreto federal e já mudaram algumas vezes nos últimos anos, então vale confirmar os percentuais vigentes na hora de simular. O ponto que não muda é o efeito: o IOF sempre puxa o CET para cima em relação à taxa de juros pura.',
        ],
      },
      {
        heading: 'Tarifas administrativas',
        level: 'h3',
        body: [
          'A mais comum é a Tarifa de Cadastro, cobrada uma única vez no início do relacionamento de crédito para custear a análise e o registro do cliente. Dependendo do produto, aparecem ainda tarifa de avaliação do bem (em financiamento de veículo ou imóvel), tarifa de registro de contrato e custos de cartório. Como são valores pagos à vista ou financiados junto, eles reduzem o montante líquido que chega até você e, com isso, aumentam o CET.',
          'A regulação do Banco Central restringe quais tarifas podem ser cobradas em operações de crédito e proíbe algumas práticas antigas, como a cobrança de tarifa por liquidação antecipada. Ainda assim, o conjunto de tarifas permitidas varia entre instituições — e é uma das razões pelas quais dois contratos com a mesma taxa de juros terminam com CET diferente.',
        ],
      },
      {
        heading: 'Seguros embutidos',
        level: 'h3',
        body: [
          'Muitos financiamentos vêm com um seguro prestamista, que quita ou amortiza a dívida em caso de morte ou invalidez do contratante. No crédito imobiliário, os seguros são obrigatórios por lei: o MIP, que cobre morte e invalidez permanente, e o DFI, que cobre danos físicos ao imóvel. O prêmio desses seguros é somado à prestação mês a mês e entra integralmente no CET.',
          'Seguro embutido não é necessariamente ruim — o imobiliário, por exemplo, evita que a família herde uma dívida grande. Mas ele é um custo. Quando o seguro é opcional, como costuma ser o prestamista no empréstimo pessoal, comparar o CET com e sem o seguro mostra exatamente quanto aquela proteção está custando ao ano.',
        ],
      },
      {
        heading: 'Por que o CET é sempre maior que a taxa de juros nominal',
        level: 'h2',
        body: [
          'Como o CET incorpora IOF, tarifas e seguros além dos juros, ele é, por construção, igual ou maior que a taxa de juros do contrato — nunca menor. A distância entre os dois números depende do peso desses encargos. Em um empréstimo pessoal de valor baixo e prazo curto, uma tarifa de cadastro fixa pode representar uma fatia grande do total e abrir uma diferença de vários pontos percentuais ao ano entre a taxa e o CET. Em um financiamento longo e de valor alto, a tarifa fixa se dilui, mas os seguros mensais e o IOF no teto mantêm a diferença relevante.',
          'Uma regra prática: quanto menor e mais curto o empréstimo, mais o CET tende a se descolar da taxa anunciada. É justamente nas operações pequenas — cheque especial parcelado, consignado de valor baixo, financiamento de eletrodoméstico — que olhar só a taxa de juros mais engana.',
        ],
      },
      {
        heading: 'O CET na regulação brasileira',
        level: 'h2',
        body: [
          'Desde a Resolução CMN nº 3.517, de 2007, atualizada por normas posteriores, o Banco Central exige que qualquer instituição financeira informe o CET antes de fechar uma operação de crédito ou arrendamento mercantil com pessoa física ou microempresa. A informação precisa ser expressa como taxa percentual anual e apresentada de forma clara, acompanhada da discriminação de todos os componentes que entraram na conta — juros, tributos, tarifas, seguros e demais despesas.',
          'Na prática, isso significa que você tem direito de receber o CET por escrito, com o detalhamento, antes de assinar. Se uma proposta de crédito não traz o CET, ou traz só um número solto sem a composição, isso já é um sinal de alerta. Pedir a planilha de composição do CET de cada proposta é a forma mais simples de comparar bancos em pé de igualdade.',
        ],
      },
      {
        heading: 'Exemplo: mesma taxa de juros, CET diferente',
        level: 'h2',
        body: [
          'Imagine dois bancos oferecendo um empréstimo de R$ 10.000 em 24 parcelas, ambos anunciando 2% ao mês de juros. O banco A cobra uma tarifa de cadastro de R$ 300 e não embute seguro. O banco B não cobra tarifa de cadastro, mas embute um seguro prestamista de R$ 12 por parcela. Nos dois casos incide o IOF de praxe.',
          'No banco A, os R$ 300 saem na largada: você assina uma dívida de R$ 10.000 mas efetivamente recebe menos, o que eleva o custo anual. No banco B não há desconto inicial, mas você paga R$ 288 de seguro ao longo do contrato, diluídos nas parcelas. Dependendo dos números exatos, o CET das duas propostas pode ficar próximo — ou uma pode se revelar consideravelmente mais cara. A taxa de juros de 2% ao mês, idêntica nas duas, não permitiria perceber nada disso.',
          'O exercício mostra por que comparar propostas apenas pela taxa de juros é um atalho perigoso: a decisão certa depende de rodar o CET de cada uma com os seus valores reais de tarifa, seguro e prazo.',
        ],
      },
      {
        heading: 'Como usar o CET na hora de decidir',
        level: 'h2',
        body: [
          'Primeiro, exija o CET anual de cada proposta por escrito, com a composição detalhada. Segundo, confira o prazo: um CET menor em um contrato mais longo pode significar mais juros pagos no total, mesmo com custo anual mais baixo — CET e valor total pago são informações complementares, não substitutas. Terceiro, verifique quais itens do CET são negociáveis: tarifa de cadastro e seguro opcional às vezes podem ser reduzidos ou removidos, e cada real a menos nesses encargos derruba o CET.',
          'Por fim, use o CET para comparar modalidades diferentes de crédito, não só bancos diferentes dentro da mesma modalidade. É o CET que deixa claro, por exemplo, o abismo entre um consignado e o rotativo do cartão, ou entre um financiamento de veículo com garantia e um empréstimo pessoal sem garantia para a mesma finalidade.',
        ],
      },
      {
        heading: 'O CET no financiamento imobiliário',
        level: 'h2',
        body: [
          'No crédito imobiliário, o CET carrega componentes que não existem em outras modalidades: os seguros MIP e DFI obrigatórios, a taxa de administração mensal, os custos de avaliação do imóvel e de registro do contrato em cartório, e a atualização do saldo devedor por um índice — TR na maior parte das linhas ou, em algumas, IPCA. Contratos de 20 ou 30 anos fazem esses encargos recorrentes pesarem bastante no custo total.',
          'Além disso, o sistema de amortização escolhido, SAC ou Price, muda o desenho das parcelas e, portanto, o fluxo usado no cálculo do CET. Por isso, no crédito imobiliário, comparar propostas só pelo CET não basta: é preciso olhar junto o sistema de amortização, o índice de correção e o valor total projetado ao fim do contrato.',
        ],
      },
      {
        heading: 'Simule o CET antes de assinar',
        level: 'h2',
        body: [
          'Os efeitos descritos aqui dependem inteiramente dos seus números: valor financiado, prazo, taxa de juros, tarifas e seguros de cada proposta. Antes de fechar qualquer contrato, monte o fluxo completo de parcelas e encargos e calcule o custo efetivo de cada opção. Use a Calculadora de Financiamento para simular um empréstimo pessoal ou de veículo e ver o total pago em juros no seu prazo, a Calculadora de Financiamento Imobiliário para comparar SAC e Price com correção, e a Calculadora de Tabela Price para entender, parcela a parcela, como juros e amortização se dividem ao longo do contrato.',
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Calculadora de Financiamento (Empréstimo Pessoal)', href: '/pt-br/calculadoras/calculadora-de-financiamento' },
      { label: 'Calculadora de Financiamento Imobiliário (SAC x Price)', href: '/pt-br/calculadoras/calculadora-de-financiamento-imobiliario' },
      { label: 'Calculadora de Tabela Price', href: '/pt-br/calculadoras/tabela-price-calculadora' },
    ],
  },
  {
    slug: 'clt-ou-pj-quanto-cobrar-para-nao-sair-perdendo',
    title: 'CLT ou PJ: Quanto Cobrar como Pessoa Jurídica para Não Sair Perdendo',
    metaDescription:
      'CLT ou PJ? Aprenda a calcular o valor mínimo a cobrar como PJ considerando FGTS, 13º, férias, Simples Nacional e Fator R antes de trocar de regime.',
    publishDate: '2026-09-14',
    category: 'Renda',
    image: {
      src: '/blog/clt-ou-pj-quanto-cobrar-para-nao-sair-perdendo.svg',
      alt: 'Comparação entre salário CLT e faturamento PJ com Simples Nacional e Fator R — guia SimplifyCalculator Brasil',
    },
    intro:
      'A proposta chega assim: "topamos pagar R$ 8.000 como PJ, hoje você recebe R$ 6.000 de CLT". Parece um ganho óbvio, mas comparar diretamente o valor bruto de uma proposta PJ com o salário bruto CLT é o erro mais comum de quem migra de regime — e o que faz muita gente descobrir, meses depois, que está recebendo efetivamente menos do que antes. A conta certa exige somar o que a CLT paga por fora (FGTS, 13º, férias) e subtrair o que o PJ precisa pagar sozinho (impostos do Simples Nacional, contador, sua própria reserva de 13º e férias).',
    sections: [
      {
        heading: 'Por que comparar os dois valores brutos não funciona',
        level: 'h2',
        body: [
          'O salário bruto CLT já vem "líquido" de uma série de obrigações que o empregador paga sem que apareçam no contracheque: 8% de FGTS depositados todo mês em conta separada, 13º salário integral, um terço de férias sobre o salário, e a contribuição patronal ao INSS que garante parte da sua aposentadoria futura. Nenhum desses itens existe automaticamente em um contrato PJ — se você não os embutir no valor cobrado, está literalmente abrindo mão deles.',
          'Do lado PJ, o valor bruto faturado também não é o que sobra no bolso: incide o imposto do Simples Nacional (DAS), possivelmente a contribuição ao INSS como contribuinte individual, os honorários do contador (obrigatório para manter um CNPJ ativo) e, se você quiser ter os mesmos direitos de um CLT, a reserva mensal que você mesmo precisa fazer para bancar seu próprio "13º" e "férias".',
        ],
      },
      {
        heading: 'O que a CLT garante e que o PJ precisa recriar sozinho',
        level: 'h2',
        body: [],
      },
      {
        heading: 'Os encargos que o empregador paga por fora do salário',
        level: 'h3',
        body: [
          'Somando FGTS (8%), 13º salário (equivalente a mais um salário por ano, ou ~8,33% mensal) e um terço constitucional de férias (~2,78% mensal), o "custo invisível" da CLT gira em torno de 19-20% acima do salário bruto mensal — sem contar a contribuição patronal ao INSS, que fica por conta do empregador e não do empregado. É esse pacote que precisa ser recriado, item por item, dentro do valor cobrado como PJ.',
        ],
      },
      {
        heading: 'Os riscos que a CLT absorve por você',
        level: 'h3',
        body: [
          'Além do dinheiro direto, a CLT garante aviso prévio e multa de 40% do FGTS em caso de demissão sem justa causa, seguro-desemprego enquanto você procura uma nova posição, e estabilidade em situações como gravidez e acidente de trabalho. Como PJ, a queda de um único cliente pode zerar sua renda de um mês para outro sem nenhuma rede de proteção equivalente — um risco que vale a pena precificar, mesmo que não caiba numa planilha com a mesma facilidade dos encargos.',
        ],
      },
      {
        heading: 'Como funciona a tributação PJ pelo Simples Nacional',
        level: 'h2',
        body: [
          'A maioria dos prestadores de serviço PJ individuais se enquadra no Simples Nacional, dentro do Anexo III (alíquotas de 6% a 16,93% sobre o faturamento, começando em 6% para quem fatura até R$ 180 mil por ano) ou do Anexo V (alíquotas mais altas, de 15,5% a 30,5%), dependendo da atividade e do chamado Fator R.',
          'O Fator R compara a folha de pagamento da empresa (incluindo o pró-labore que você retira) com o faturamento dos últimos 12 meses: se essa proporção for de 28% ou mais, a empresa tributa pelo Anexo III, mais barato; abaixo disso, cai no Anexo V, mais caro. Na prática, isso significa que retirar um pró-labore maior (o que também aumenta sua contribuição ao INSS e o valor da sua aposentadoria futura) pode reduzir a alíquota do imposto sobre o faturamento — um dos poucos casos em que pagar mais imposto de um lado economiza no outro.',
        ],
      },
      {
        heading: 'O cálculo passo a passo para não sair perdendo',
        level: 'h2',
        body: [],
      },
      {
        heading: 'Passo 1: parta do custo total da sua posição CLT atual',
        level: 'h3',
        body: [
          'Pegue o salário bruto mensal e multiplique por aproximadamente 1,20 para embutir FGTS, 13º e férias proporcionais — esse é o "valor de referência" que a proposta PJ precisa superar, não o salário líquido nem o salário bruto isolado.',
        ],
      },
      {
        heading: 'Passo 2: aplique o gross-up dos custos que você vai assumir',
        level: 'h3',
        body: [
          'Sobre esse valor de referência, é preciso somar (por fora, como um acréscimo percentual) a alíquota do Simples Nacional que se aplica à sua faixa e anexo, o custo médio de um contador para MEI ou ME (em geral entre R$ 150 e R$ 400 por mês) e a contribuição ao INSS via pró-labore, se você quiser manter a mesma cobertura previdenciária que tinha como CLT.',
        ],
      },
      {
        heading: 'Passo 3: some uma margem de segurança para os meses sem receita',
        level: 'h3',
        body: [
          'Como PJ não tem seguro-desemprego nem estabilidade, é prudente embutir uma margem adicional de 5-10% no valor cobrado, destinada a formar uma reserva de emergência maior do que a que você manteria como CLT — use a Calculadora de Orçamento Mensal para dimensionar quanto dessa margem cabe no seu planejamento sem inviabilizar a proposta.',
        ],
      },
      {
        heading: 'Exemplo numérico completo',
        level: 'h2',
        body: [
          'Um CLT com salário bruto de R$ 6.000 tem um custo total de aproximadamente R$ 7.200 (R$ 6.000 × 1,20), somando FGTS, 13º e férias. Supondo enquadramento no Anexo III do Simples Nacional a 11,2% (faixa intermediária), mais R$ 300 de contador e um Fator R que exige pró-labore de 28% do faturamento (para manter a alíquota mais baixa e continuar contribuindo ao INSS sobre uma base razoável), o valor bruto necessário como PJ fica entre R$ 8.300 e R$ 8.800 para efetivamente igualar o pacote CLT — bem acima da diferença de "só" R$ 6.000 para R$ 8.000 que costuma parecer vantajosa à primeira vista. Use a Calculadora CLT x PJ para rodar esse comparativo com os seus próprios números, incluindo a alíquota exata da sua faixa do Simples.',
        ],
      },
      {
        heading: 'Além do dinheiro: o que também pesa na decisão',
        level: 'h2',
        body: [
          'Nem tudo se resolve com uma planilha. Plano de saúde corporativo, vale-refeição e outros benefícios indiretos da CLT têm valor real e raramente aparecem no contracheque bruto — se a empresa contratante como PJ não oferecer equivalentes, esse custo também precisa entrar na conta. Por outro lado, o PJ pode deduzir despesas do negócio (equipamento, parte do aluguel, cursos) e tem mais liberdade para atender múltiplos clientes, o que reduz a dependência de uma única fonte de renda — um fator que compensa parte do risco de não ter estabilidade, desde que seja bem gerenciado desde o início.',
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Calculadora CLT x PJ', href: '/pt-br/calculadoras/calculadora-clt-vs-pj' },
      { label: 'Calculadora de Salário Líquido CLT', href: '/pt-br/calculadoras/calculadora-de-salario-liquido' },
      { label: 'Calculadora de Orçamento Mensal', href: '/pt-br/calculadoras/calculadora-de-orcamento-mensal' },
    ],
  },
  {
    slug: 'amortizar-financiamento-imobiliario-ou-investir',
    title: 'Amortizar o Financiamento Imobiliário ou Investir? A Conta que Decide',
    metaDescription:
      'Sobrou dinheiro: amortizar o financiamento ou investir no CDI? Compare taxa efetiva, IR, LCI e FGTS e veja por que reduzir o prazo economiza mais juros.',
    publishDate: '2026-11-05',
    category: 'Imóveis',
    image: {
      src: '/blog/amortizar-financiamento-imobiliario-ou-investir.svg',
      alt: 'Banner comparando amortização extraordinária do financiamento imobiliário com investimento em CDI, LCI e Tesouro Direto, incluindo uso do FGTS',
    },
    intro:
      'Recebeu o 13º, um bônus ou a restituição do Imposto de Renda e tem um financiamento imobiliário em andamento? A dúvida é clássica: usar o dinheiro para amortizar o saldo devedor ou deixá-lo rendendo em um CDB, LCI ou no Tesouro Direto? Não existe resposta universal, mas existe uma conta objetiva — e ela depende de três números que quase ninguém compara do jeito certo: a taxa efetiva do seu contrato, o rendimento líquido de IR do investimento e o tamanho da sua reserva de emergência.',
    sections: [
      {
        heading: 'Amortizar é um "investimento" com rentabilidade garantida',
        level: 'h2',
        body: [
          'Cada real usado para abater o saldo devedor deixa de pagar juros pelo resto do contrato. Na prática, amortizar equivale a aplicar dinheiro a uma taxa igual ao custo efetivo do financiamento — sem risco de mercado, sem marcação a mercado e sem Imposto de Renda sobre o "rendimento". Se o seu contrato cobra TR + 11% ao ano, mais seguros MIP (morte e invalidez) e DFI (danos físicos ao imóvel), cada real amortizado "rende" algo próximo de 12% ao ano líquido.',
          'O direito de antecipar está garantido pelo Código de Defesa do Consumidor (art. 52, §2º), que assegura a redução proporcional dos juros, e a Resolução CMN nº 3.516/2007 proíbe a cobrança de tarifa de liquidação antecipada em contratos firmados a partir de dezembro de 2007. Ou seja: o banco não pode cobrar multa por você pagar antes.',
        ],
      },
      {
        heading: 'Quanto o investimento precisa render para valer a pena',
        level: 'h2',
        body: [
          'O erro mais comum é comparar a taxa nominal do contrato com a taxa bruta do investimento. Um CDB a 100% do CDI com CDI em 13% ao ano parece vencer um financiamento de 11% ao ano — mas, depois do IR da tabela regressiva (22,5% até 180 dias, caindo até 15% acima de 720 dias), o rendimento líquido no prazo longo cai para cerca de 11,05% ao ano. Somando a TR e os seguros ao custo do contrato, a vantagem do investimento desaparece.',
          'LCI e LCA são isentas de IR para pessoa física, então uma LCI a 92% do CDI rende cerca de 11,96% ao ano líquido no mesmo cenário — praticamente empatando com o custo do financiamento. Já títulos como o Tesouro IPCA+ devem ser comparados em termos reais: se o seu financiamento é corrigido pela TR (que costuma ficar bem abaixo da inflação), o custo real dele pode ser menor do que parece, e um título que paga IPCA + 6% pode competir de igual para igual. A regra prática: o investimento só vence com folga quando o rendimento líquido supera o custo efetivo do contrato por uma margem que compense o risco.',
        ],
      },
      {
        heading: 'Reduzir o prazo ou reduzir a parcela?',
        level: 'h2',
        body: [
          'Na hora de amortizar, o banco pergunta se você quer diminuir o número de parcelas restantes ou o valor de cada uma. Financeiramente, reduzir o prazo quase sempre economiza mais juros, porque elimina justamente as parcelas mais distantes, sobre as quais incidiriam anos de juros acumulados.',
        ],
      },
      {
        heading: 'Exemplo numérico no sistema SAC',
        level: 'h3',
        body: [
          'Considere um saldo devedor de R$ 300.000, 300 parcelas restantes no SAC e taxa de 11% ao ano (ignorando a TR e os seguros para simplificar). Sem amortizar, os juros futuros somam cerca de R$ 394 mil. Uma amortização extraordinária de R$ 30.000 com redução de prazo corta 30 parcelas e reduz os juros totais para cerca de R$ 320 mil — economia de aproximadamente R$ 74,8 mil, ou quase 2,5 vezes o valor amortizado.',
          'Se a mesma amortização for usada para reduzir a parcela (mantendo as 300 restantes), a primeira prestação cai de cerca de R$ 3.620 para R$ 3.258, mas a economia total de juros fica em aproximadamente R$ 39,4 mil — praticamente metade. Simule o seu próprio contrato na Calculadora de Financiamento Imobiliário para ver a diferença com os seus números.',
        ],
      },
      {
        heading: 'Quando reduzir a parcela faz mais sentido',
        level: 'h3',
        body: [
          'Reduzir a parcela é a escolha certa quando o orçamento está apertado, a prestação compromete mais de 30% da renda ou existe risco real de perda de renda (como em uma transição de CLT para PJ). Um fluxo mensal mais folgado diminui a chance de atraso — e atrasar um financiamento com alienação fiduciária é muito mais caro do que qualquer diferença de juros.',
        ],
      },
      {
        heading: 'O FGTS muda a conta a favor da amortização',
        level: 'h2',
        body: [
          'O saldo do FGTS rende 3% ao ano mais TR, acrescido da distribuição de parte do lucro do fundo — historicamente bem abaixo do CDI e de qualquer financiamento. Por isso, usar o FGTS para amortizar quase sempre vale a pena. As regras básicas: o imóvel precisa estar financiado dentro do Sistema Financeiro da Habitação (SFH), ser destinado à sua moradia, você não pode ter outro imóvel residencial na mesma cidade e é preciso ter pelo menos três anos de trabalho sob o regime do FGTS. Entre uma utilização e outra para amortização, o intervalo mínimo é de dois anos.',
          'Uma estratégia comum é usar o FGTS para amortizar a cada dois anos e direcionar o dinheiro "livre" (13º, bônus) primeiro para a reserva de emergência e só depois para amortizações ou investimentos.',
        ],
      },
      {
        heading: 'Antes de amortizar: a ordem de prioridades',
        level: 'h2',
        body: [
          'Amortizar reduz custo, mas também reduz liquidez: o dinheiro que entra no imóvel não volta para a sua conta numa emergência. Antes de qualquer amortização, monte uma reserva de emergência de 6 a 12 meses de despesas em aplicações líquidas como Tesouro Selic ou CDB com liquidez diária. Em seguida, quite dívidas mais caras — rotativo do cartão, cheque especial e crédito pessoal cobram muito mais do que qualquer financiamento imobiliário.',
          'Só depois dessas etapas a comparação "amortizar ou investir" entra em jogo. Se a taxa efetiva do contrato for maior do que o rendimento líquido que você consegue com segurança, amortize reduzindo o prazo. Se o investimento render claramente mais, ou se você precisa de flexibilidade, invista — e reavalie a decisão sempre que a SELIC mudar de patamar, já que o cenário de juros do Banco Central altera a conta de um ano para o outro.',
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Calculadora de Financiamento Imobiliário', href: '/pt-br/calculadoras/calculadora-de-financiamento-imobiliario' },
      { label: 'Calculadora de Juros Compostos', href: '/pt-br/calculadoras/calculadora-de-juros-compostos' },
      { label: 'Calculadora de Orçamento Mensal', href: '/pt-br/calculadoras/calculadora-de-orcamento-mensal' },
    ],
  },
  {
    slug: 'poupanca-tesouro-selic-ou-cdb-qual-rende-mais',
    title: 'Poupança, Tesouro Selic ou CDB: Qual Rende Mais Depois do Imposto de Renda',
    metaDescription:
      'Poupança é isenta de IR, mas rende mais? Veja a conta com Selic, CDI, tabela regressiva, IOF e custódia da B3, e o % do CDI que faz o CDB vencer a poupança.',
    publishDate: '2026-11-11',
    category: 'Investimentos',
    image: {
      src: '/blog/poupanca-tesouro-selic-ou-cdb-qual-rende-mais.svg',
      alt: 'Banner azul-marinho comparando o rendimento líquido da poupança, do Tesouro Selic e do CDB atrelado ao CDI após Imposto de Renda, IOF e taxa de custódia',
    },
    intro:
      'A poupança ainda guarda mais dinheiro dos brasileiros do que muitos investimentos de renda fixa somados, e o argumento de quem fica nela costuma ser um só: "pelo menos não paga Imposto de Renda". A isenção é real, mas ela não decide nada sozinha. O que importa é quanto sobra no bolso depois de todos os descontos, e essa conta muda conforme a SELIC, o prazo que o dinheiro fica aplicado e o percentual do CDI que o banco oferece. Abaixo está a comparação feita do jeito certo, com números, e as poucas situações em que a poupança realmente leva vantagem.',
    sections: [
      {
        heading: 'Como cada aplicação rende, de verdade',
        level: 'h2',
        body: [
          'A poupança segue uma regra fixada em lei (Lei nº 12.703/2012): quando a meta da SELIC está acima de 8,5% ao ano, ela paga 0,5% ao mês mais a Taxa Referencial (TR), o que dá cerca de 6,17% ao ano mais TR. Quando a SELIC está em 8,5% ou menos, o rendimento passa a ser 70% da SELIC mais TR. Com a SELIC em patamar de dois dígitos, a TR tem ficado na casa de 1,5% a 2% ao ano, o que leva a poupança para perto de 8% ao ano, isenta de IR para pessoa física.',
          'O Tesouro Selic (LFT) acompanha a taxa básica de juros definida pelo Copom do Banco Central, com um pequeno ágio ou deságio na compra. O CDB pós-fixado rende um percentual do CDI, que fica sempre muito próximo da SELIC (em geral cerca de 0,10 ponto abaixo). Os dois pagam Imposto de Renda pela tabela regressiva: 22,5% até 180 dias, 20% de 181 a 360 dias, 17,5% de 361 a 720 dias e 15% acima de 720 dias. O imposto incide apenas sobre o rendimento, nunca sobre o valor aplicado.',
        ],
      },
      {
        heading: 'Os custos que quase ninguém coloca na conta',
        level: 'h3',
        body: [
          'No Tesouro Direto, a B3 cobra taxa de custódia de 0,20% ao ano sobre o saldo, mas o Tesouro Selic é isento dessa taxa para valores de até R$ 10 mil por investidor; acima disso, a taxa incide só sobre o excedente. CDBs normalmente não têm custódia. Já o IOF vale para as duas aplicações em resgates feitos nos primeiros 30 dias: começa em 96% do rendimento no primeiro dia e cai até zero no 30º. Por isso, para dinheiro que vai ficar só uma ou duas semanas aplicado, o IOF pode corroer quase todo o ganho.',
          'A poupança tem um custo escondido diferente: o aniversário. O rendimento é creditado uma vez por mês, na data de aniversário de cada depósito. Se você resgatar um dia antes, perde o rendimento do mês inteiro daquele valor. Depósitos feitos nos dias 29, 30 e 31 só fazem aniversário no dia 1º do mês seguinte.',
        ],
      },
      {
        heading: 'Simulação: R$ 20 mil aplicados por dois anos',
        level: 'h2',
        body: [
          'Considere um cenário de SELIC em 14% ao ano, CDI em 13,9% e poupança rendendo 8% ao ano, mantido estável por 24 meses (o cenário real varia, mas a lógica da comparação é a mesma). Na poupança, R$ 20.000 viram cerca de R$ 23.330, sem imposto. No Tesouro Selic, o valor bruto chega a cerca de R$ 25.990; depois de 15% de IR sobre os R$ 5.990 de rendimento e de aproximadamente R$ 50 de custódia sobre a parte acima de R$ 10 mil, sobram perto de R$ 25.040 líquidos.',
          'Um CDB a 100% do CDI termina em cerca de R$ 25.050 líquidos, praticamente empatado com o Tesouro. Um CDB a 110% do CDI, comum em bancos médios, chega a cerca de R$ 25.600. Já uma LCI ou LCA a 90% do CDI, que é isenta de IR, termina perto de R$ 25.320. Ou seja, mesmo pagando imposto, qualquer uma dessas opções entrega entre R$ 1.700 e R$ 2.300 a mais do que a poupança no período. Refaça a conta com o seu valor e prazo na Calculadora de Juros Compostos.',
        ],
      },
      {
        heading: 'O percentual do CDI que empata com a poupança',
        level: 'h3',
        body: [
          'Dá para inverter a conta e descobrir o mínimo que um CDB precisa pagar para valer mais do que a poupança. Divida o rendimento da poupança pelo CDI líquido de IR na faixa de prazo correspondente. No cenário acima, o ponto de empate fica em torno de 74% do CDI para resgates em até 180 dias, 72% entre 181 e 360 dias e 68% para prazos acima de dois anos. Qualquer CDB abaixo disso perde para a poupança, e isso é mais comum do que parece: contas remuneradas e "caixinhas" de grandes bancos às vezes pagam 70% ou 80% do CDI.',
          'Para comparar um título isento (LCI, LCA) com um tributado (CDB), use a equivalência: percentual do CDI isento = percentual do CDB × (1 − alíquota de IR). Um CDB a 100% do CDI por mais de dois anos equivale a uma LCI a 85% do CDI. Lembre que, desde 2024, LCI e LCA passaram a ter carência mínima definida pelo Conselho Monetário Nacional, então elas não servem para dinheiro que pode ser necessário a qualquer momento.',
        ],
      },
      {
        heading: 'Quando a poupança ainda faz sentido',
        level: 'h2',
        body: [
          'Existem situações reais em que a poupança empata ou vence. A primeira é com a SELIC baixa: com a taxa básica em 7%, a poupança paga 70% disso (4,9%) mais TR, isenta, e para prazos curtos a diferença para um CDB a 100% do CDI cai para algumas dezenas de reais por ano em valores pequenos. A segunda é para valores que ficam aplicados por menos de 30 dias e atravessam um aniversário: como a poupança não tem IOF, ela pode render mais do que um CDB resgatado no 15º dia.',
          'Fora desses casos, a poupança tem a seu favor apenas a simplicidade. E a simplicidade custa caro: em um cenário de juros altos, deixar R$ 20 mil parados nela por dois anos significa abrir mão de mais de um salário mínimo de rendimento.',
        ],
      },
      {
        heading: 'Segurança: FGC e Tesouro Nacional',
        level: 'h2',
        body: [
          'Poupança, CDB, LCI e LCA são cobertos pelo Fundo Garantidor de Créditos (FGC) até R$ 250 mil por CPF e por instituição, com teto global de R$ 1 milhão a cada quatro anos. O Tesouro Selic é garantido diretamente pelo Tesouro Nacional, considerado o menor risco de crédito do país. Na prática, um CDB de um banco médio dentro do limite do FGC tem um nível de proteção comparável ao da poupança do maior banco do país.',
          'A recomendação objetiva: use Tesouro Selic ou um CDB de liquidez diária a 100% do CDI ou mais para a reserva de emergência, e reserve LCI, LCA e CDBs de prazo maior para objetivos com data definida. Antes de aplicar, defina o prazo de cada objetivo com a Calculadora de Orçamento Mensal e compare o resultado líquido na Calculadora de Poupança.',
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Calculadora de Poupança', href: '/pt-br/calculadoras/calculadora-de-poupanca' },
      { label: 'Calculadora de Juros Compostos', href: '/pt-br/calculadoras/calculadora-de-juros-compostos' },
      { label: 'Calculadora de Orçamento Mensal', href: '/pt-br/calculadoras/calculadora-de-orcamento-mensal' },
    ],
  },
  {
    slug: '13-salario-liquido-como-calcular-primeira-e-segunda-parcela',
    title: '13º Salário 2026: Por que a Segunda Parcela Vem Menor e Como Calcular o Valor Líquido',
    metaDescription:
      'Calcule o 13º salário líquido de 2026: 1ª parcela sem descontos, INSS e IRRF na 2ª, nova isenção até R$ 5 mil, meses proporcionais e exemplos com números.',
    publishDate: '2026-11-18',
    category: 'Renda',
    image: {
      src: '/blog/13-salario-liquido-como-calcular-primeira-e-segunda-parcela.svg',
      alt: 'Banner azul-marinho explicando o cálculo do 13º salário líquido em 2026, com a primeira parcela sem descontos e a segunda parcela com INSS e Imposto de Renda retido na fonte',
    },
    intro:
      'Todo fim de ano a cena se repete: a primeira parcela do 13º cai na conta em novembro, exatamente metade do salário, e o trabalhador faz planos contando com outra metade igual em dezembro. Aí chega a segunda parcela, bem menor, e parece que alguém errou a conta. Não errou. A lei manda pagar a primeira parcela sem nenhum desconto e concentrar todo o INSS e todo o Imposto de Renda do 13º na segunda. Em 2026 há ainda uma novidade: este é o primeiro 13º pago depois da reforma do IR que isentou quem ganha até R$ 5 mil por mês. Abaixo está a conta completa, com exemplos, para você saber o valor exato antes de ele cair na conta.',
    sections: [
      {
        heading: 'As regras do jogo: prazos e quem tem direito',
        level: 'h2',
        body: [
          'O 13º salário (gratificação natalina) é garantido pela Lei nº 4.090/1962 a todo trabalhador com carteira assinada, incluindo empregados domésticos, além de aposentados e pensionistas do INSS, que recebem por regras próprias. A Lei nº 4.749/1965 divide o pagamento em duas parcelas: a primeira entre 1º de fevereiro e 30 de novembro, e a segunda até 20 de dezembro. Em 2026, o dia 30 de novembro cai numa segunda-feira e o dia 20 de dezembro cai num domingo, então a segunda parcela precisa ser paga até sexta-feira, 18 de dezembro. Quem quiser receber a primeira parcela junto com as férias precisa pedir isso por escrito ao empregador no mês de janeiro.',
          'O valor cheio corresponde a um salário de dezembro para quem trabalhou o ano inteiro. Para quem entrou ou saiu da empresa no meio do ano, o direito é proporcional: 1/12 do salário para cada mês em que trabalhou pelo menos 15 dias. Quem é demitido sem justa causa ou pede demissão recebe o 13º proporcional na rescisão; quem é demitido por justa causa perde esse proporcional.',
        ],
      },
      {
        heading: 'Por que a primeira parcela vem "cheia"',
        level: 'h2',
        body: [
          'A primeira parcela é tratada pela lei como um adiantamento: metade do salário do mês anterior ao pagamento, sem desconto de INSS e sem Imposto de Renda. O único encargo que incide sobre ela é o FGTS de 8%, que é depositado pelo empregador na sua conta vinculada e não sai do seu bolso. Por isso o valor que cai em novembro é exatamente 50% do salário bruto.',
          'Na segunda parcela, a empresa calcula o 13º integral com base no salário de dezembro, aplica o INSS e o IRRF sobre o valor total e só então subtrai o adiantamento já pago. Ou seja: os descontos que "deveriam" estar divididos entre as duas parcelas aparecem todos de uma vez em dezembro. Se você recebeu um aumento entre o adiantamento e dezembro, a diferença também entra na segunda parcela, o que às vezes compensa parte dos descontos.',
        ],
      },
      {
        heading: 'Como o INSS e o IRRF incidem sobre o 13º',
        level: 'h2',
        body: [
          'O INSS do 13º é calculado separadamente do salário de dezembro, com a mesma tabela progressiva de 2026: 7,5% até R$ 1.621,00; 9% sobre a fatia de R$ 1.621,01 a R$ 2.902,84; 12% sobre a fatia de R$ 2.902,85 a R$ 4.354,27; e 14% sobre a fatia de R$ 4.354,28 até o teto de R$ 8.475,55. Como a tabela é progressiva, cada alíquota vale só para a fatia correspondente, e o desconto máximo fica em torno de R$ 988.',
          'O Imposto de Renda do 13º tem tributação exclusiva na fonte: ele é calculado sozinho, sem somar com o salário do mês, e não entra no ajuste anual da declaração (aparece na ficha de rendimentos sujeitos à tributação exclusiva). A base é o 13º bruto menos o INSS do 13º, menos R$ 189,59 por dependente e eventual pensão alimentícia. Sobre essa base aplica-se a tabela mensal, com isenção até R$ 2.428,80 e alíquota máxima de 27,5% com dedução de R$ 908,73.',
        ],
      },
      {
        heading: 'A novidade de 2026: o redutor da Lei 15.270',
        level: 'h3',
        body: [
          'A Lei nº 15.270/2025 manteve a tabela progressiva e criou um desconto aplicado depois do cálculo do imposto. Para rendimentos tributáveis de até R$ 5.000, a redução é de até R$ 312,89, o suficiente para zerar o IRRF. Entre R$ 5.000,01 e R$ 7.350, a redução é parcial e segue a fórmula R$ 978,62 − (0,133145 × rendimento tributável), diminuindo até desaparecer. Acima de R$ 7.350 vale só a tabela tradicional. Na prática, quem tem 13º de até R$ 5 mil não terá IR retido, e quem está um pouco acima disso pagará bem menos do que pagaria em 2025. Como a aplicação depende do sistema de folha da empresa, confira o holerite.',
        ],
      },
      {
        heading: 'Exemplo 1: salário de R$ 6.000, ano completo',
        level: 'h2',
        body: [
          'Primeira parcela, até 30 de novembro: R$ 3.000,00, sem descontos. Para a segunda, calcule o INSS sobre os R$ 6.000 do 13º integral: R$ 121,58 (7,5% da primeira faixa) + R$ 115,37 (9% de R$ 1.281,84) + R$ 174,17 (12% de R$ 1.451,43) + R$ 230,40 (14% de R$ 1.645,73) = R$ 641,52.',
          'Depois o IRRF. Base de cálculo: R$ 6.000,00 − R$ 641,52 = R$ 5.358,48. Na faixa de 27,5%: R$ 5.358,48 × 27,5% − R$ 908,73 = R$ 564,85. Agora o redutor, calculado sobre o rendimento tributável de R$ 6.000: R$ 978,62 − (0,133145 × 6.000) = R$ 179,75. O IRRF final fica em R$ 385,10.',
          'Segunda parcela: R$ 6.000,00 − R$ 3.000,00 (adiantamento) − R$ 641,52 − R$ 385,10 = R$ 1.973,38. O 13º líquido total soma R$ 4.973,38, e a segunda parcela vem 34% menor que a primeira. Nada de errado: é exatamente o resultado esperado.',
        ],
      },
      {
        heading: 'Exemplo 2: salário de R$ 4.500 e o efeito da isenção',
        level: 'h3',
        body: [
          'O INSS sobre R$ 4.500 soma R$ 431,51 (as três primeiras faixas mais 14% sobre R$ 145,73). A base do IR fica em R$ 4.068,49, o que pela tabela daria R$ 239,92 de imposto. Como o rendimento tributável está abaixo de R$ 5 mil, o redutor zera esse valor. Resultado: primeira parcela de R$ 2.250,00 e segunda de R$ 1.818,49, um 13º líquido total de R$ 4.068,49. Em 2025, esse mesmo trabalhador teria perdido cerca de R$ 250 para o Imposto de Renda.',
        ],
      },
      {
        heading: 'Meses proporcionais, horas extras e comissões',
        level: 'h2',
        body: [
          'Quem foi admitido em 20 de março trabalhou apenas 12 dias naquele mês, que não conta. O direito fica em 9/12 (abril a dezembro). Com salário de R$ 3.600, o 13º bruto seria R$ 2.700. Se a admissão tivesse sido em 17 de março, março teria 15 dias trabalhados e contaria, elevando o direito para 10/12, ou R$ 3.000. Por isso a data de admissão ou desligamento pode valer centenas de reais. Faltas injustificadas também entram na conta: um mês com mais de 15 faltas injustificadas deixa de contar como mês trabalhado.',
          'Horas extras, adicional noturno, comissões e outras parcelas variáveis habituais integram o 13º pela média do ano. Como a segunda parcela é paga antes de a folha de dezembro fechar, a empresa costuma usar a média até novembro e fazer o acerto da diferença até 10 de janeiro. Se você recebe comissão, vale guardar os holerites e conferir esse ajuste.',
        ],
      },
      {
        heading: 'O que fazer com o 13º: uma ordem de prioridade',
        level: 'h2',
        body: [
          'A melhor aplicação do 13º costuma ser a dívida mais cara. Com o rotativo do cartão e o cheque especial cobrando juros que costumam passar de 100% ao ano, segundo as estatísticas de taxas divulgadas pelo Banco Central, quitar R$ 2 mil de rotativo rende mais do que qualquer investimento disponível para pessoa física. Use a Calculadora de Quitação de Dívidas para ver quanto de juros cada real antecipado elimina.',
          'Sem dívidas caras, o segundo destino é separar o que vence em janeiro e fevereiro: IPVA, IPTU, matrícula e material escolar. Pagar IPVA e IPTU à vista costuma dar desconto, o que é um retorno garantido. O que sobrar pode reforçar a reserva de emergência em um investimento de liquidez diária que renda pelo menos 100% do CDI. Antes de gastar, simule o mês de janeiro na Calculadora de Orçamento Mensal, e use a Calculadora de Salário Líquido CLT para conferir os descontos do seu salário regular.',
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Calculadora de Salário Líquido CLT', href: '/pt-br/calculadoras/calculadora-de-salario-liquido' },
      { label: 'Calculadora de Quitação de Dívidas', href: '/pt-br/calculadoras/calculadora-de-quitacao-de-dividas' },
      { label: 'Calculadora de Orçamento Mensal', href: '/pt-br/calculadoras/calculadora-de-orcamento-mensal' },
    ],
  },
  {
    slug: 'como-calcular-valor-aposentadoria-inss-regra-60-mais-2',
    title: 'Aposentadoria pelo INSS em 2026: A Regra dos 60% + 2% e Quanto Você Vai Receber de Verdade',
    metaDescription:
      'Entenda como o INSS calcula sua aposentadoria em 2026: média de todos os salários, coeficiente de 60% + 2% ao ano, regras de transição, descarte e exemplos.',
    publishDate: '2026-11-20',
    category: 'Aposentadoria',
    image: {
      src: '/blog/como-calcular-valor-aposentadoria-inss-regra-60-mais-2.svg',
      alt: 'Banner azul-marinho sobre o cálculo da aposentadoria do INSS em 2026, destacando o coeficiente de 60% da média salarial mais 2% por ano extra de contribuição e o teto previdenciário',
    },
    intro:
      'Pergunte a qualquer trabalhador quanto ele vai receber do INSS e a resposta costuma ser um chute: "o último salário", "a média dos maiores salários" ou "o teto, porque sempre contribuí bastante". Desde a Reforma da Previdência (Emenda Constitucional nº 103/2019), nenhuma dessas respostas está certa. O valor da aposentadoria agora sai de uma fórmula de duas etapas: a média de todos os seus salários desde 1994, multiplicada por um coeficiente que começa em 60% e sobe 2 pontos por ano extra de contribuição. Entender essa fórmula muda decisões concretas, como trabalhar mais um ano, pedir o descarte de contribuições baixas ou começar uma previdência complementar agora em vez de daqui a dez anos.',
    sections: [
      {
        heading: 'Passo 1: a média de 100% dos salários desde julho de 1994',
        level: 'h2',
        body: [
          'Antes da reforma, o INSS descartava automaticamente os 20% menores salários de contribuição e fazia a média só dos 80% maiores. Isso protegia quem começou a carreira ganhando pouco. Para quem se aposenta pelas regras atuais, a média considera 100% dos salários de contribuição desde julho de 1994 (início do Plano Real), cada um corrigido monetariamente pelo INPC até a data do pedido. O resultado se chama salário de benefício.',
          'Dois detalhes pesam muito nessa média. Primeiro, cada salário entra limitado ao teto vigente na época: quem ganhava R$ 15 mil contribuiu sobre o teto, e é o teto que entra na conta. Segundo, os anos de estágio, salário mínimo e primeiros empregos agora puxam a média para baixo. Por isso, quem passou de R$ 2 mil para R$ 8 mil ao longo da carreira terá uma média bem menor do que o salário dos últimos anos sugere.',
        ],
      },
      {
        heading: 'Passo 2: o coeficiente de 60% + 2% por ano',
        level: 'h2',
        body: [
          'Sobre o salário de benefício aplica-se o coeficiente. A regra geral é 60% da média, mais 2 pontos percentuais para cada ano de contribuição que exceder 20 anos, no caso dos homens, ou 15 anos, no caso das mulheres. Assim, um homem precisa de 40 anos de contribuição e uma mulher de 35 anos para receber 100% da média. O coeficiente pode passar de 100% para quem contribuiu ainda mais, mas o benefício nunca ultrapassa o teto do INSS, que em 2026 é de R$ 8.475,55, nem fica abaixo do salário mínimo de R$ 1.621,00.',
          'Na prática, o teto é muito mais difícil de alcançar do que parece. É preciso ter média próxima do teto e, ao mesmo tempo, um coeficiente de 100%. Um homem com 35 anos de contribuição e média de R$ 7.500 recebe 90% dessa média: R$ 6.750 por mês, e não o teto.',
        ],
      },
      {
        heading: 'Quem pode se aposentar em 2026: regra permanente e transições',
        level: 'h2',
        body: [
          'Quem começou a contribuir depois de 13 de novembro de 2019 segue a regra permanente: 65 anos de idade e 20 anos de contribuição para homens, e 62 anos e 15 anos para mulheres. Quem já contribuía antes da reforma pode escolher a regra de transição mais vantajosa. Na regra por idade, o homem se aposenta aos 65 com apenas 15 anos de contribuição, e a mulher aos 62 com 15 anos. Na regra dos pontos, a soma de idade e tempo de contribuição precisa chegar a 103 para homens e 93 para mulheres em 2026, com mínimo de 35 e 30 anos de contribuição. Na idade mínima progressiva, são 64 anos e 6 meses para homens e 59 anos e 6 meses para mulheres em 2026, com os mesmos 35 e 30 anos. Essas três transições usam o coeficiente de 60% + 2%.',
        ],
      },
      {
        heading: 'A exceção que paga 100%: o pedágio de 100%',
        level: 'h3',
        body: [
          'A regra do pedágio de 100% exige idade mínima de 60 anos para homens e 57 para mulheres, os 35 ou 30 anos de contribuição e mais um período adicional igual ao tempo que faltava em 13/11/2019. Quem tinha 33 anos de contribuição na data da reforma precisa completar mais 4 anos (os 2 que faltavam mais 2 de pedágio). Em troca, o benefício é de 100% da média, sem coeficiente. Para um homem com 37 anos de contribuição, isso significa 100% em vez dos 94% das outras regras: com média de R$ 6.000, a diferença é de R$ 360 por mês, para o resto da vida.',
        ],
      },
      {
        heading: 'Exemplos com números: homem e mulher com a mesma carreira',
        level: 'h2',
        body: [
          'Uma mulher de 62 anos com 27 anos de contribuição e média corrigida de R$ 4.200 tem coeficiente de 60% + 2% × 12 = 84%, ou seja, aposentadoria de R$ 3.528,00. Um homem de 65 anos com a mesma carreira e a mesma média tem coeficiente de 60% + 2% × 7 = 74%, e recebe R$ 3.108,00. A diferença de R$ 420 por mês vem só do ponto de partida do coeficiente, 15 anos para elas e 20 para eles.',
          'Se esse homem trabalhar mais três anos mantendo a mesma média, o coeficiente sobe para 80% e o benefício para R$ 3.360,00, ou R$ 252 a mais por mês. Como o INSS paga 13 parcelas por ano, são R$ 3.276 adicionais por ano, corrigidos pelo INPC. Para decidir se vale a pena, compare esse ganho com o que você deixaria de receber nesses três anos e com sua expectativa de vida. Para muitos homens perto dos 30 anos de contribuição, cada ano extra aumenta o benefício em cerca de 2,5% a 3%.',
        ],
      },
      {
        heading: 'O descarte de contribuições: quando ajuda e quando atrapalha',
        level: 'h2',
        body: [
          'A própria reforma (art. 26, § 6º da EC 103) permite excluir da média as contribuições que reduzem o valor do benefício, desde que se mantenha o tempo mínimo exigido. O porém é que o tempo excluído deixa de contar para tudo, inclusive para o coeficiente. Cada ano descartado acima do mínimo custa 2 pontos percentuais. Para um homem com 30 anos de contribuição, só compensa descartar um ano se aquele salário for menor que cerca de um quarto da média. Com 35 anos, o limite cai para pouco mais de um quinto.',
          'Existe, porém, uma situação em que o descarte sai de graça: homens que já contribuíam antes da reforma e se aposentam pela regra de transição por idade. Eles precisam de só 15 anos de contribuição, mas o coeficiente só sobe depois dos 20. Os anos entre o 15º e o 20º não acrescentam nada ao coeficiente. Imagine um homem de 65 anos com 19 anos de contribuição: 14 anos com média de R$ 5.000 e 5 anos no salário mínimo. A média completa dá R$ 4.110,79, e 60% disso são R$ 2.466,47. Descartando os 4 anos mais baixos e mantendo exatamente 15, a média vai para R$ 4.774,73, e o benefício para R$ 2.864,84: quase R$ 400 a mais por mês. Confira na carta de concessão se o descarte foi considerado e, se não foi, peça revisão.',
        ],
      },
      {
        heading: 'Antes de pedir: confira seu CNIS',
        level: 'h3',
        body: [
          'Todo o cálculo depende do Cadastro Nacional de Informações Sociais (CNIS), o extrato com seus vínculos e salários, disponível no aplicativo e no site Meu INSS. Vínculos sem data de saída, salários faltando e períodos como autônomo sem recolhimento confirmado são comuns, e cada erro reduz a média ou o tempo. Corrija as pendências com carteira de trabalho, holerites e guias antes de dar entrada. O Meu INSS também tem um simulador que mostra qual regra de transição você já cumpre.',
        ],
      },
      {
        heading: 'Quanto falta para manter seu padrão de vida',
        level: 'h2',
        body: [
          'Quem ganha acima do teto, ou teve carreira irregular, vai receber do INSS bem menos do que o salário atual. Com salário de R$ 10.000 e uma aposentadoria estimada de R$ 6.750, faltam R$ 3.250 por mês. Para gerar essa renda retirando 4% ao ano acima da inflação, uma premissa conservadora, seria preciso acumular cerca de R$ 975 mil em valores de hoje. Com 25 anos pela frente e rendimento real de 4% ao ano, isso exige aportes de aproximadamente R$ 1.900 por mês, também em valores de hoje. Começar dez anos mais tarde, com só 15 anos de prazo, mais que dobra esse valor: cerca de R$ 4.000 por mês.',
          'Use a Calculadora de Aposentadoria para estimar quanto você precisa acumular e a Calculadora de Juros Compostos para testar diferentes aportes e prazos. Se for investir em previdência privada, a escolha entre PGBL e VGBL e o regime de tributação fazem diferença no valor que chega ao seu bolso, e a Calculadora de Salário Líquido CLT ajuda a saber quanto do salário de hoje realmente sobra para poupar.',
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Calculadora de Aposentadoria', href: '/pt-br/calculadoras/calculadora-de-aposentadoria' },
      { label: 'Calculadora de Juros Compostos', href: '/pt-br/calculadoras/calculadora-de-juros-compostos' },
      { label: 'Calculadora de Salário Líquido CLT', href: '/pt-br/calculadoras/calculadora-de-salario-liquido' },
    ],
  },
  {
    slug: 'a-vista-com-desconto-ou-parcelado-sem-juros-qual-compensa',
    title: 'À Vista com Desconto ou Parcelado "Sem Juros"? O Desconto Mínimo que Faz Valer a Pena Pagar de Uma Vez',
    metaDescription:
      'Parcelado sem juros nem sempre é vantagem. Veja como calcular o juro escondido no desconto à vista e qual desconto mínimo vence um CDB a 100% do CDI.',
    publishDate: '2026-11-27',
    category: 'Planejamento',
    image: {
      src: '/blog/a-vista-com-desconto-ou-parcelado-sem-juros-qual-compensa.svg',
      alt: 'Banner azul-marinho comparando pagamento à vista com desconto no Pix e compra parcelada sem juros no cartão de crédito, com a pergunta de qual desconto mínimo compensa frente ao rendimento do CDI',
    },
    intro:
      'Na Black Friday e nas compras de fim de ano, quase toda loja oferece a mesma escolha: pagar à vista no Pix com um desconto ou dividir em até 10 ou 12 vezes "sem juros" no cartão. A intuição popular diz que parcelar sem juros é sempre melhor, porque o dinheiro fica rendendo. A intuição oposta diz que desconto é dinheiro garantido no bolso. As duas estão certas em alguns casos e erradas em outros. O que decide é uma comparação simples entre o tamanho do desconto, o número de parcelas e quanto o seu dinheiro rende de verdade, depois do Imposto de Renda. Abaixo está essa conta, com números, e uma tabela para você decidir em segundos na hora do checkout.',
    sections: [
      {
        heading: 'Todo "sem juros" com desconto à vista tem juro embutido',
        level: 'h2',
        body: [
          'Desde a Lei nº 13.455/2017, o comércio pode cobrar preços diferentes conforme o meio e o prazo de pagamento. Isso legalizou uma prática antiga: o preço "cheio" já embute o custo que a loja tem para receber parcelado. Quando você divide no cartão, o lojista paga a taxa da maquininha e, muitas vezes, antecipa os recebíveis com a adquirente, pagando juros por isso. O Pix custa quase nada para ele. Por isso a loja consegue oferecer 5%, 10% ou até 15% de desconto à vista e ainda sair ganhando.',
          'Do seu lado, isso significa que a pergunta certa não é "tem juros ou não tem", e sim "qual é o preço real do dinheiro que a loja está me emprestando". Se a TV custa R$ 2.850 à vista ou 10 × R$ 300 no cartão, você está pegando R$ 2.850 emprestados e devolvendo R$ 3.000 em dez meses. Esse empréstimo tem uma taxa, e ela pode ser maior ou menor do que o rendimento do seu dinheiro aplicado.',
        ],
      },
      {
        heading: 'Como calcular a taxa escondida no parcelamento',
        level: 'h2',
        body: [
          'A taxa implícita é a taxa de juros que iguala o valor à vista ao fluxo das parcelas, exatamente como em um financiamento pela Tabela Price. No exemplo de R$ 2.850 à vista contra 10 parcelas de R$ 300 (com a primeira 30 dias depois da compra), a taxa é de cerca de 0,94% ao mês, ou 11,9% ao ano. Com desconto de 3%, ela cai para 0,56% ao mês (6,9% ao ano). Com 10% de desconto, sobe para 1,96% ao mês (26,3% ao ano). Com 15%, chega a 3,07% ao mês, o equivalente a 43,7% ao ano, uma taxa digna de crédito pessoal.',
          'Você pode chegar a esses números na Calculadora Tabela Price: informe o valor à vista como valor financiado, o número de parcelas, e ajuste a taxa até a parcela bater com a oferta da loja. A taxa que fizer a parcela coincidir é o custo real de parcelar.',
        ],
      },
      {
        heading: 'Com o que comparar: o rendimento líquido, não a SELIC',
        level: 'h3',
        body: [
          'Parcelar só compensa se o dinheiro que você deixa de pagar agora render mais do que essa taxa implícita. E o rendimento que importa é o líquido. Com CDI em torno de 13,9% ao ano, um CDB de liquidez diária a 100% do CDI rende cerca de 1,09% ao mês bruto. Como cada parcela é resgatada em menos de 180 dias ou entre 181 e 360 dias, o Imposto de Renda da tabela regressiva leva 22,5% ou 20% do rendimento, e o ganho efetivo fica entre 0,85% e 0,87% ao mês. Na poupança, que hoje rende perto de 8% ao ano isenta de IR, o ganho é de cerca de 0,64% ao mês.',
          'Repare que a comparação não é com a SELIC "cheia" que aparece no noticiário. Quem compara o desconto com 14% ao ano superestima a vantagem de parcelar e acaba escolhendo errado nas ofertas de desconto intermediário.',
        ],
      },
      {
        heading: 'O desconto mínimo que faz o à vista vencer',
        level: 'h2',
        body: [
          'Simulamos o caso de quem tem o dinheiro disponível e escolhe entre pagar à vista ou deixar o valor em um CDB a 100% do CDI, resgatando a cada mês só o necessário para a fatura. O desconto de equilíbrio é aquele em que as duas escolhas terminam empatadas. Acima dele, pague à vista. Abaixo, parcele e deixe o dinheiro rendendo.',
        ],
        table: {
          headers: ['Parcelas sem juros', 'Desconto de equilíbrio (CDB 100% do CDI)', 'Desconto de equilíbrio (poupança)'],
          rows: [
            ['3x', '1,7%', '1,3%'],
            ['6x', '2,9%', '2,2%'],
            ['10x', '4,6%', '3,5%'],
            ['12x', '5,4%', '4,1%'],
          ],
          caption: 'Premissas: CDI de 13,9% ao ano, IR pela tabela regressiva, poupança a 8% ao ano isenta, primeira parcela 30 dias após a compra.',
        },
      },
      {
        heading: 'Na prática: a TV de R$ 3.000',
        level: 'h3',
        body: [
          'Com 5% de desconto em 10 parcelas, a decisão é quase um empate. Pagando à vista, você economiza R$ 150 hoje, que aplicados viram cerca de R$ 164 em dez meses. Parcelando, sobram aproximadamente R$ 151 no CDB ao fim das dez faturas. A diferença de R$ 13 é tão pequena que outros fatores, como cashback do cartão ou a segurança de manter a reserva intacta, podem decidir. Já com 10% de desconto, o à vista vence com folga: a economia de R$ 300 é mais que o dobro do que o dinheiro renderia. E com 3%, parcelar é a escolha melhor, porque o empréstimo da loja sai mais barato do que o rendimento do CDB.',
        ],
      },
      {
        heading: 'Quatro situações em que a tabela não basta',
        level: 'h2',
        body: [
          'Primeiro, a conta só vale se o dinheiro realmente ficar aplicado. Se o valor que "sobrou" por parcelar for gasto em outra coisa, você trocou um desconto certo por uma dívida de dez meses. Segundo, o parcelamento ocupa o limite do cartão pelo valor total da compra, liberando aos poucos conforme as faturas são pagas. Somar várias compras parceladas no fim do ano é o caminho mais comum para uma fatura de janeiro e fevereiro que não cabe no orçamento, junto com IPVA, IPTU e material escolar.',
          'Terceiro, se houver qualquer chance de você não pagar a fatura inteira, esqueça o "sem juros". O rotativo do cartão costuma cobrar juros acima de 400% ao ano, e mesmo com o limite criado pela Lei nº 14.690/2023, que impede que juros e encargos ultrapassem 100% do valor original da dívida, uma parcela atrasada destrói qualquer vantagem de meses de rendimento. Quarto, verifique o cashback ou os pontos: um cartão que devolve 1% sobre a compra desloca o desconto de equilíbrio em cerca de um ponto percentual a favor de parcelar, mas só se a loja não excluir compras parceladas do programa.',
        ],
      },
      {
        heading: 'Um roteiro rápido para o checkout',
        level: 'h2',
        body: [
          'Antes de clicar em comprar, faça três perguntas. A compra cabe no orçamento do mês, à vista, sem mexer na reserva de emergência? Se não cabe, o problema não é a forma de pagamento, e sim a compra. Qual é o desconto no Pix comparado ao preço parcelado? Use a tabela acima como régua: até 6 vezes, descontos acima de 3% já favorecem o à vista; em 10 ou 12 vezes, o corte fica entre 4,5% e 5,5%. Por fim, o dinheiro que ficaria aplicado está mesmo em um investimento que rende perto de 100% do CDI? Se ele está parado na conta corrente, sem rendimento, qualquer desconto acima de zero vence o parcelamento.',
          'Para ver o impacto dessas parcelas no seu mês, lance-as na Calculadora de Orçamento Mensal. Para comparar o rendimento de manter o dinheiro aplicado, use a Calculadora de Juros Compostos com a taxa líquida, e não a bruta.',
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Calculadora Tabela Price', href: '/pt-br/calculadoras/tabela-price-calculadora' },
      { label: 'Calculadora de Juros Compostos', href: '/pt-br/calculadoras/calculadora-de-juros-compostos' },
      { label: 'Calculadora de Orçamento Mensal', href: '/pt-br/calculadoras/calculadora-de-orcamento-mensal' },
    ],
  },
  {
    slug: 'techfx-vs-wise',
    title: 'TechFX vs Wise: Qual Sai Mais Barato para Receber em Dólar como PJ (2026)',
    metaDescription:
      'TechFX ou Wise para receber do exterior? Fizemos a conta com as tarifas oficiais das duas: quanto cai em reais em US$ 1.000, US$ 3.000 e US$ 5.000, IOF, prazo e quando cada uma vale mais a pena.',
    publishDate: '2026-11-30',
    category: 'Renda Internacional',
    image: { src: '/blog/techfx-vs-wise.svg', alt: 'TechFX vs Wise: comparação de tarifas para receber em dólar como PJ no Brasil' },
    intro:
      'Atualizado em 30 de novembro de 2026. TechFX e Wise estão entre as opções mais citadas por quem presta serviço para o exterior e quer fugir do spread dos bancos. As duas usam o câmbio comercial e mostram a tarifa antes da conversão, mas cobram de jeitos diferentes, e a maior diferença está no IOF. Abaixo estão as tarifas tiradas dos sites e simuladores oficiais de cada uma, a conta completa para três valores de recebimento e os casos em que cada uma faz mais sentido. Para tudo sobre a TechFX (segurança, prazo, contabilidade integrada e quando não vale a pena), veja o [guia completo da TechFX](/pt-br/blog/techfx-e-confiavel-taxas-como-funciona/).',
    sections: [
      {
        heading: 'Resposta rápida',
        level: 'h2',
        body: [
          'Se você tem PJ e vai converter os dólares para reais, a TechFX sai mais barata em todos os cenários que simulamos: 0,5% de custo total, contra cerca de 0,87% a 0,90% na Wise quando o cliente paga por ACH. A maior parte da diferença é o IOF. A TechFX aplica IOF zero para PJ exportadora de serviços, e o simulador da Wise inclui 0,38% de IOF na conversão de dólar para real.',
          'A Wise é a melhor escolha em outros casos: se você recebe como pessoa física (a TechFX só atende PJ), se quer manter saldo em várias moedas ou se precisa de um cartão para gastar no exterior.',
        ],
      },
      {
        heading: 'As tarifas de cada uma',
        level: 'h2',
        body: [
          'Valores consultados em 30 de novembro de 2026 na página de preços e no simulador da TechFX, e nas páginas de tarifas e no simulador da Wise, no cenário de conversão de saldo em dólar para uma conta bancária em reais.',
        ],
        table: {
          headers: ['Item', 'TechFX', 'Wise'],
          rows: [
            ['Custo da conversão', '0,5% sobre o câmbio comercial', 'Cerca de 0,49% do valor + US$ 0,37'],
            ['IOF na conversão para reais', 'Zero para PJ exportadora de serviços', '0,38%'],
            ['Custo total em US$ 3.000 (cliente paga por ACH)', 'US$ 15,00 (0,50%)', 'US$ 26,24 (0,87%)'],
            ['Tarifa para receber por ACH', 'Zero', 'Zero'],
            ['Tarifa para receber por wire', 'Zero de tarifa fixa por operação', 'US$ 6,11 por pagamento'],
            ['Abertura de conta', 'Sem tarifa de conta', 'Conta pessoal grátis; Wise Empresas cobra R$ 250 uma vez'],
            ['Quem pode usar', 'Somente PJ', 'PF e PJ'],
            ['Moedas para receber', 'USD, EUR, CAD, GBP e AUD', 'Dados de conta locais em 9 moedas, incluindo USD, EUR e GBP, e outras por Swift'],
            ['Prazo para cair em reais', 'Até 1 dia útil; saques fechados entre 9h10 e 16h caem no mesmo dia', 'Informado no simulador antes de cada conversão'],
          ],
          caption: 'Fontes: techfx.com.br/precos, wise.com/br/pricing e simuladores oficiais das duas, consultados em 30/11/2026. Na Wise, a tarifa percentual varia com o valor e o momento: confirme no simulador antes de converter.',
        },
      },
      {
        heading: 'Quanto cai na conta: US$ 1.000, US$ 3.000 e US$ 5.000',
        level: 'h2',
        body: [
          'Para comparar, usamos o mesmo dólar comercial nas duas: R$ 5,50. A cotação muda a cada minuto, mas a diferença percentual entre as plataformas se mantém. Na Wise, os custos são os do simulador oficial para cada valor, já com o IOF. Não entram os impostos sobre a sua receita, como o Simples Nacional, que são iguais nas duas.',
        ],
        table: {
          headers: ['Valor recebido', 'Na cotação comercial', 'TechFX', 'Wise (cliente paga por ACH)', 'Wise (cliente paga por wire)'],
          rows: [
            ['US$ 1.000', 'R$ 5.500,00', 'R$ 5.472,50', 'R$ 5.450,50', 'R$ 5.417,23'],
            ['US$ 3.000', 'R$ 16.500,00', 'R$ 16.417,50', 'R$ 16.355,68', 'R$ 16.322,35'],
            ['US$ 5.000', 'R$ 27.500,00', 'R$ 27.362,50', 'R$ 27.260,75', 'R$ 27.227,47'],
          ],
          caption: 'Dólar comercial de referência: R$ 5,50. Custos da Wise conforme o simulador oficial em 30/11/2026.',
        },
      },
      {
        heading: 'O que isso significa em um ano',
        level: 'h3',
        body: [
          'Recebendo US$ 3.000 por mês, a TechFX deixa R$ 61,82 a mais por mês na conta do que a Wise via ACH, ou R$ 741,84 em um ano. Se o seu cliente paga por wire, a diferença sobe para R$ 95,15 por mês, ou R$ 1.141,80 por ano.',
        ],
      },
      {
        heading: 'Por que a Wise sai mais cara para PJ que converte para reais',
        level: 'h2',
        body: [
          'A Wise anuncia tarifas "a partir de 0,4%", mas esse é o piso considerando todas as moedas. Para converter dólar em real, o simulador mostrou uma tarifa fixa de US$ 0,37 mais cerca de 0,49% do valor. Em cima disso entra o IOF de 0,38%. Em US$ 3.000, são US$ 14,94 de tarifa da Wise e US$ 11,30 de IOF.',
          'A TechFX cobra 0,5% como custo único, aplicado na cotação. Com o dólar comercial a R$ 5,5266, por exemplo, o simulador dela mostrou cotação final de R$ 5,4990, o chamado VET. Como a TechFX informa IOF zero para PJ que exporta serviços, não há mais nada a descontar.',
          'O IOF zero vale para recebimentos classificados como exportação de serviços. Confirme com o seu contador se a sua operação se encaixa, e emita a nota fiscal de exportação para cada recebimento.',
        ],
      },
      {
        heading: 'Quando a Wise é a melhor escolha',
        level: 'h2',
        body: [
          'Você recebe como pessoa física. A TechFX só atende PJ, então a comparação certa passa a ser entre Wise, Husky e Remessa Online.',
          'Você quer manter dinheiro em moeda estrangeira. A Wise funciona como conta em várias moedas, com cartão de débito para gastar no exterior. Na TechFX, o saldo em moeda estrangeira pode ficar na conta por até 6 meses, à espera da conversão.',
          'Você recebe em moedas que a TechFX não aceita. A TechFX trabalha com USD, EUR, CAD, GBP e AUD. A Wise oferece dados de conta locais em nove moedas e recebe outras por Swift.',
          'Você também envia dinheiro para fora com frequência. A Wise nasceu como plataforma de remessas internacionais, e o envio é parte central do produto.',
        ],
      },
      {
        heading: 'Quando a TechFX é a melhor escolha',
        level: 'h2',
        body: [
          'Você tem PJ, presta serviço para o exterior e converte o dinheiro para reais. É o cenário em que o IOF zero e o custo único de 0,5% fazem diferença em todo recebimento.',
          'Você precisa do dinheiro rápido. Saques fechados em dia útil entre 9h10 e 16h caem na conta da PJ no mesmo dia, e, segundo a TechFX, a maioria dos pagamentos do exterior chega à plataforma em até duas horas.',
          'Você quer automatizar. Dá para definir uma cotação-alvo, e a conversão acontece sozinha quando o dólar chega nela, ou agendar saques.',
          'A sua contabilidade pede contrato de câmbio. A TechFX envia o contrato de câmbio de cada operação. As operações são feitas pelo Banco Travelex, do qual a TechFX é correspondente, e ficam registradas no Banco Central.',
        ],
      },
      {
        heading: 'Como fizemos a conta',
        level: 'h2',
        body: [
          'TechFX: valor em dólar × cotação comercial × 0,995. Wise: valor em dólar menos as tarifas e o IOF mostrados no simulador oficial, multiplicado pela mesma cotação comercial. No cenário por wire, descontamos antes a tarifa de US$ 6,11 que a Wise cobra para receber transferências wire em dólar.',
          'Tarifas mudam. Antes de escolher, simule o seu valor nos dois sites, no mesmo horário, e compare quanto cai em reais. Veja também [TechFX vs Husky](/pt-br/blog/techfx-vs-husky/) e o [comparativo com Payoneer, Husky, Remessa Online e PayPal](/pt-br/blog/techfx-vs-wise-vs-payoneer-comparativo/).',
        ],
      },
    ],
    affiliateOffer: {
      title: 'Tem PJ e recebe em dólar?',
      body: 'Pelo nosso link de indicação, os seus três primeiros saques na TechFX saem com taxa de 0,1% em vez de 0,5%. Em US$ 3.000 com o dólar a R$ 5,50, cada um desses saques deixa R$ 16.483,50 na conta, contra R$ 16.417,50 com a taxa normal.',
      ctaText: 'Abrir conta com 0,1% nos 3 primeiros saques',
      url: 'https://app.techfx.com.br/referral/rer1ogkj9myq',
      disclosure: 'Link de indicação: quem se cadastra por ele paga 0,1% em vez de 0,5% nos três primeiros saques, e quem indicou também ganha desconto nas próprias taxas da TechFX. As tarifas da TechFX e da Wise neste artigo foram tiradas das fontes oficiais de cada uma, independentemente da indicação.',
    },
    relatedCalculators: [
      { label: 'Calculadora CLT x PJ', href: '/pt-br/calculadoras/calculadora-clt-vs-pj' },
      { label: 'Calculadora de Orçamento Mensal', href: '/pt-br/calculadoras/calculadora-de-orcamento-mensal' },
    ],
  },
  {
    slug: 'techfx-vs-husky',
    title: 'TechFX vs Husky: Qual Escolher para Receber do Exterior em 2026',
    metaDescription:
      'TechFX ou Husky? Comparamos as tarifas oficiais das duas para receber em dólar: quanto cai em reais em US$ 500, US$ 1.000, US$ 3.000 e US$ 5.000, IOF, prazo e quem pode usar cada uma.',
    publishDate: '2026-11-30',
    category: 'Renda Internacional',
    image: { src: '/blog/techfx-vs-husky.svg', alt: 'TechFX vs Husky: comparação de tarifas para receber pagamentos do exterior no Brasil' },
    intro:
      'Atualizado em 30 de novembro de 2026. TechFX e Husky são parecidas no essencial: as duas usam o câmbio comercial, informam IOF zero para quem exporta serviços e creditam em reais em até 1 dia útil. A diferença está no preço e em quem pode usar cada uma. Abaixo estão as tarifas dos sites oficiais, a conta para quatro valores de recebimento e o perfil para o qual cada uma faz mais sentido. Para tudo sobre a TechFX (segurança, prazo, contabilidade integrada e quando não vale a pena), veja o [guia completo da TechFX](/pt-br/blog/techfx-e-confiavel-taxas-como-funciona/).',
    sections: [
      {
        heading: 'Resposta rápida',
        level: 'h2',
        body: [
          'Se você tem PJ, a TechFX sai mais barata: 0,5% sobre o câmbio comercial, contra até 1% na Husky para valores acima de US$ 1.000 e US$ 10 fixos até US$ 1.000. Em um recebimento de US$ 3.000, a diferença é de R$ 82,50 com o dólar a R$ 5,50.',
          'Se você recebe como pessoa física, a Husky é a escolha entre as duas, porque a TechFX só atende PJ. A Husky também aceita mais moedas: 14, contra 5 na TechFX.',
        ],
      },
      {
        heading: 'As tarifas lado a lado',
        level: 'h2',
        body: ['Valores das páginas de preços e dos simuladores oficiais, consultados em 30 de novembro de 2026.'],
        table: {
          headers: ['Item', 'TechFX', 'Husky'],
          rows: [
            ['Custo da conversão', '0,5% sobre o câmbio comercial', 'Até US$ 1.000: US$ 10 fixos. Acima: no máximo 1%'],
            ['Cotação usada', 'Comercial', 'Comercial'],
            ['IOF para exportação de serviços', 'Zero (para PJ)', 'Zero, segundo a Husky'],
            ['Outras tarifas da plataforma', 'Nenhuma', 'Nenhuma'],
            ['Prazo para cair em reais', 'Até 1 dia útil; saques fechados entre 9h10 e 16h caem no mesmo dia', '1 dia útil'],
            ['Quem pode usar', 'Somente PJ', 'PF e PJ'],
            ['Moedas para receber', 'USD, EUR, CAD, GBP e AUD', '14, entre elas USD, EUR, GBP, CAD, AUD, CHF e JPY'],
            ['Quem executa o câmbio', 'Banco Travelex (a TechFX é correspondente)', 'Ouribank (a Husky, do grupo Nomad, é correspondente)'],
          ],
          caption: 'Fontes: techfx.com.br/precos e husky.io/quanto-custa, consultados em 30/11/2026.',
        },
      },
      {
        heading: 'Quanto cai na conta em cada uma',
        level: 'h2',
        body: [
          'Usamos o mesmo dólar comercial nas duas: R$ 5,50. Na Husky, aplicamos a tarifa fixa de US$ 10 até US$ 1.000 e a tarifa máxima publicada, de 1%, acima disso. Não entram os impostos sobre a sua receita, que são iguais nas duas.',
        ],
        table: {
          headers: ['Valor recebido', 'Na cotação comercial', 'TechFX', 'Husky', 'Diferença a favor da TechFX'],
          rows: [
            ['US$ 500', 'R$ 2.750,00', 'R$ 2.736,25', 'R$ 2.695,00', 'R$ 41,25'],
            ['US$ 1.000', 'R$ 5.500,00', 'R$ 5.472,50', 'R$ 5.445,00', 'R$ 27,50'],
            ['US$ 3.000', 'R$ 16.500,00', 'R$ 16.417,50', 'R$ 16.335,00', 'R$ 82,50'],
            ['US$ 5.000', 'R$ 27.500,00', 'R$ 27.362,50', 'R$ 27.225,00', 'R$ 137,50'],
          ],
          caption: 'Dólar comercial de referência: R$ 5,50. Tarifas publicadas pelas duas plataformas em 30/11/2026.',
        },
      },
      {
        heading: 'Repare nos valores pequenos',
        level: 'h3',
        body: [
          'Os US$ 10 fixos da Husky pesam mais em recebimentos pequenos: em US$ 500, equivalem a 2% do valor, quatro vezes o custo da TechFX. Em um ano recebendo US$ 3.000 por mês, a TechFX deixa R$ 990 a mais na conta.',
        ],
      },
      {
        heading: 'Quando a Husky faz mais sentido',
        level: 'h2',
        body: [
          'Você não tem CNPJ. A Husky atende pessoa física, e a TechFX não.',
          'Você recebe em moedas como franco suíço, iene ou coroa sueca, que a TechFX não aceita.',
          'A Husky te oferece uma tarifa menor que 1%. Ela publica 1% como teto para valores acima de US$ 1.000. Se a sua tarifa for menor, refaça a conta: abaixo de 0,5%, a Husky passa à frente.',
        ],
      },
      {
        heading: 'Quando a TechFX faz mais sentido',
        level: 'h2',
        body: [
          'Você tem PJ, exporta serviços e converte cada pagamento para reais. Com 0,5% fixo, a TechFX custa metade da tarifa máxima da Husky acima de US$ 1.000, e bem menos que os US$ 10 fixos em valores pequenos.',
          'Você quer o dinheiro no mesmo dia. Saques fechados em dia útil entre 9h10 e 16h caem na conta da PJ no mesmo dia.',
          'Você quer automatizar. A TechFX permite definir uma cotação-alvo para converter sozinha, agendar saques e manter o saldo em moeda estrangeira por até 6 meses antes de converter.',
        ],
      },
      {
        heading: 'Como fizemos a conta',
        level: 'h2',
        body: [
          'TechFX: valor em dólar × cotação comercial × 0,995. Husky: até US$ 1.000, (valor − US$ 10) × cotação; acima de US$ 1.000, valor × cotação × 0,99. Conferimos a regra no simulador oficial da Husky: US$ 1.000 com o dólar a R$ 5,5412 resultaram em R$ 5.485,74, o que corresponde a 1% de custo e nenhum IOF para serviços de computação.',
          'Tarifas mudam. Antes de escolher, simule o seu valor nos dois sites, no mesmo horário, e compare quanto cai em reais. Veja também [TechFX vs Wise](/pt-br/blog/techfx-vs-wise/) e o [comparativo com Wise, Payoneer, Remessa Online e PayPal](/pt-br/blog/techfx-vs-wise-vs-payoneer-comparativo/).',
        ],
      },
    ],
    affiliateOffer: {
      title: 'Tem PJ e recebe do exterior?',
      body: 'Pelo nosso link de indicação, os seus três primeiros saques na TechFX saem com taxa de 0,1% em vez de 0,5%. Em US$ 3.000 com o dólar a R$ 5,50, cada um desses saques deixa R$ 16.483,50 na conta, contra R$ 16.417,50 com a taxa normal.',
      ctaText: 'Abrir conta com 0,1% nos 3 primeiros saques',
      url: 'https://app.techfx.com.br/referral/rer1ogkj9myq',
      disclosure: 'Link de indicação: quem se cadastra por ele paga 0,1% em vez de 0,5% nos três primeiros saques, e quem indicou também ganha desconto nas próprias taxas da TechFX. As tarifas da TechFX e da Husky neste artigo foram tiradas das fontes oficiais de cada uma, independentemente da indicação.',
    },
    relatedCalculators: [
      { label: 'Calculadora CLT x PJ', href: '/pt-br/calculadoras/calculadora-clt-vs-pj' },
      { label: 'Calculadora de Orçamento Mensal', href: '/pt-br/calculadoras/calculadora-de-orcamento-mensal' },
    ],
  },
  {
    slug: 'portabilidade-de-credito-como-reduzir-juros-trocando-de-banco',
    title: 'Portabilidade de Crédito: Como Levar Sua Dívida para um Banco Mais Barato (e Quando a Troca Compensa)',
    metaDescription:
      'Portabilidade de crédito é grátis e garantida pelo Banco Central. Veja o passo a passo, a conta da economia em empréstimo e financiamento e quando não vale.',
    publishDate: '2026-12-02',
    category: 'Dívidas',
    image: {
      src: '/blog/portabilidade-de-credito-como-reduzir-juros-trocando-de-banco.svg',
      alt: 'Banner azul-marinho sobre portabilidade de crédito, mostrando como transferir um empréstimo ou financiamento imobiliário para outro banco com juros menores e calcular a economia nas parcelas',
    },
    intro:
      'Quem pegou um empréstimo ou financiamento quando os juros estavam mais altos, ou quando o próprio histórico de crédito era pior, quase sempre está pagando mais do que precisaria hoje. A portabilidade de crédito existe justamente para isso: ela permite levar o saldo devedor para outra instituição que cobre uma taxa menor, sem pagar tarifa pela transferência e sem precisar da autorização do banco atual. Mesmo assim, pouca gente usa, em parte por desconhecimento e em parte porque não sabe fazer a conta para saber se a troca vale a pena. Este guia explica como a portabilidade funciona pelas regras do Banco Central, mostra a economia em dois exemplos reais e aponta as armadilhas que podem transformar uma boa ideia em uma dívida mais cara.',
    sections: [
      {
        heading: 'O que a regra do Banco Central garante',
        level: 'h2',
        body: [
          'A portabilidade de crédito é regulada pela Resolução CMN nº 4.292/2013. Ela vale para praticamente todas as operações de crédito de pessoa física: empréstimo pessoal, consignado, financiamento de veículo e financiamento imobiliário. O princípio é simples: a instituição nova paga a sua dívida diretamente à instituição antiga, e você passa a dever à nova, com uma taxa melhor. O dinheiro não passa pela sua conta, e as informações trafegam por um sistema interbancário, o que reduz a burocracia.',
          'Três garantias importam na prática. A primeira é que o banco de origem não pode cobrar tarifa nem impedir a transferência. A segunda é que o novo contrato não pode ter valor maior que o saldo devedor nem prazo maior que o prazo que falta no contrato original. Ou seja, portabilidade de verdade sempre reduz a taxa, nunca estica a dívida. A terceira é que o banco atual tem o direito de fazer uma contraproposta para não perder o cliente, e é aí que muita gente consegue a redução sem nem precisar mudar de instituição.',
        ],
      },
      {
        heading: 'Portabilidade não é refinanciamento',
        level: 'h3',
        body: [
          'É comum o banco oferecer "portabilidade com troco": ele quita sua dívida antiga e libera um valor extra na conta. Isso já não é portabilidade pura, e sim uma portabilidade combinada com um novo empréstimo, que pode ter prazo maior e taxa diferente. O troco parece vantagem, mas aumenta o saldo devedor e reinicia parte do prazo. Se o objetivo é pagar menos juros, peça a portabilidade sem troco e compare as duas propostas lado a lado.',
        ],
      },
      {
        heading: 'Exemplo 1: empréstimo pessoal de R$ 20 mil',
        level: 'h2',
        body: [
          'Imagine um saldo devedor de R$ 20.000 em um empréstimo pessoal, com 24 parcelas restantes a 4,5% ao mês. Pela Tabela Price, a parcela é de cerca de R$ 1.380. Se outro banco aceitar a portabilidade a 2,5% ao mês, mantendo as mesmas 24 parcelas, a nova prestação cai para aproximadamente R$ 1.118. São R$ 262 a menos por mês e cerca de R$ 6.270 de economia até o fim do contrato.',
          'Taxas como essas não são raras. Quem contratou crédito pessoal em um momento de aperto, com score baixo ou em uma financeira, costuma pagar bem acima da média de mercado que o Banco Central divulga nas estatísticas de taxas de juros por instituição. Depois de alguns meses pagando em dia e com o nome limpo, o perfil de risco melhora, e é exatamente essa melhora que a portabilidade permite capturar.',
        ],
        table: {
          headers: ['Cenário', 'Taxa mensal', 'Parcela (24 meses)', 'Total pago'],
          rows: [
            ['Contrato atual', '4,5%', 'R$ 1.379,75', 'R$ 33.114'],
            ['Após portabilidade', '2,5%', 'R$ 1.118,27', 'R$ 26.838'],
            ['Diferença', '-2 p.p.', 'R$ 261,48', 'R$ 6.276'],
          ],
          caption: 'Saldo devedor de R$ 20.000, sistema Price, prazo remanescente mantido. Valores aproximados.',
        },
      },
      {
        heading: 'Exemplo 2: financiamento imobiliário de R$ 300 mil',
        level: 'h2',
        body: [
          'No crédito imobiliário, diferenças pequenas na taxa viram valores grandes por causa do prazo. Considere um saldo de R$ 300.000 com 240 meses restantes no sistema SAC. A 11,5% ao ano (cerca de 0,91% ao mês), o total de juros até o fim é de aproximadamente R$ 329 mil. A 10% ao ano (cerca de 0,80% ao mês), cai para perto de R$ 288 mil. A economia passa de R$ 41 mil, e a primeira parcela já fica cerca de R$ 340 menor.',
          'Aqui, porém, a troca tem custos que no empréstimo pessoal não existem. O novo banco normalmente cobra a avaliação do imóvel, e é preciso averbar a nova alienação fiduciária na matrícula, no cartório de registro de imóveis. Não há ITBI, porque o imóvel não muda de dono, mas os custos de cartório e avaliação podem somar alguns milhares de reais, dependendo do estado e do valor do imóvel. Também vale comparar os seguros obrigatórios (MIP e DFI), que mudam de banco para banco e entram no CET.',
        ],
      },
      {
        heading: 'A conta do ponto de equilíbrio',
        level: 'h3',
        body: [
          'Para saber se a portabilidade imobiliária compensa, divida os custos da troca pela redução mensal da parcela. Se avaliação e cartório custarem R$ 4.000 e a parcela cair R$ 340, o investimento se paga em cerca de 12 meses. Se você pretende quitar ou vender o imóvel antes disso, a troca não vale. Se ainda faltam 20 anos, ela vale com folga. Em empréstimos pessoais e consignados, em que não há custo de cartório, qualquer redução real de taxa já compensa.',
        ],
      },
      {
        heading: 'Passo a passo para pedir a portabilidade',
        level: 'h2',
        body: [
          'Comece levantando suas dívidas no Registrato, o sistema gratuito do Banco Central que lista todos os empréstimos e financiamentos no seu CPF. Em seguida, peça ao banco atual o saldo devedor atualizado, a taxa contratada e o número do contrato. Com esses dados, solicite propostas em duas ou três instituições e exija que cada uma informe o CET, o Custo Efetivo Total, que inclui juros, seguros, tarifas e impostos. Comparar só a taxa nominal é o erro mais comum, como explicamos no artigo sobre [CET](/pt-br/blog/cet-custo-efetivo-total-como-comparar-financiamentos/).',
          'Escolhida a melhor proposta, você formaliza o pedido no banco novo, que se comunica com o antigo. O banco de origem então pode apresentar uma contraproposta. Se você aceitar, a portabilidade é cancelada e o contrato continua no mesmo lugar, com a taxa menor. Se recusar, a nova instituição quita a dívida e o contrato antigo é encerrado. Continue pagando as parcelas do contrato original até receber a confirmação da liquidação, para não ficar em atraso durante a transição.',
        ],
      },
      {
        heading: 'Quando a portabilidade não resolve',
        level: 'h2',
        body: [
          'Se a dívida está no rotativo do cartão ou no cheque especial, a portabilidade não é o melhor caminho: o ideal é trocar essa dívida por um crédito pessoal ou consignado mais barato e quitar o saldo de uma vez. Também não resolve se a parcela atual já não cabe no orçamento, porque a portabilidade pura mantém o prazo e reduz a prestação só na proporção da queda dos juros. Nesse caso, o problema é de fluxo de caixa, e uma renegociação de prazo pode ser necessária, sabendo que ela aumenta o total pago.',
          'Por fim, desconfie de quem liga oferecendo portabilidade de consignado com "dinheiro na hora". Golpes e vendas casadas nesse segmento são frequentes. Só aceite propostas que você mesmo pediu, confira o CET e o prazo no contrato e nunca forneça senhas ou códigos recebidos por SMS.',
        ],
      },
      {
        heading: 'Simule antes de negociar',
        level: 'h2',
        body: [
          'Chegar ao banco sabendo quanto a parcela deveria cair dá poder de negociação. Use a Calculadora de Financiamento para refazer o empréstimo com a nova taxa e o prazo restante, a Calculadora de Financiamento Imobiliário para comparar o SAC com as duas taxas e a Calculadora de Quitação de Dívidas para ver quanto tempo e juros você economiza ao direcionar a diferença das parcelas para outras dívidas.',
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Calculadora de Financiamento', href: '/pt-br/calculadoras/calculadora-de-financiamento' },
      { label: 'Calculadora de Financiamento Imobiliário', href: '/pt-br/calculadoras/calculadora-de-financiamento-imobiliario' },
      { label: 'Calculadora de Quitação de Dívidas', href: '/pt-br/calculadoras/calculadora-de-quitacao-de-dividas' },
    ],
  },
  {
    slug: 'ipva-iptu-material-escolar-como-planejar-despesas-de-janeiro',
    title: 'IPVA, IPTU e Material Escolar: Como Atravessar Janeiro Sem Entrar no Vermelho (e Quando Vale Pagar à Vista)',
    metaDescription:
      'IPVA, IPTU, matrícula e a fatura do Natal chegam juntos em janeiro. Veja quanto reservar, quando o desconto à vista vale mais que parcelar e como usar o 13º.',
    publishDate: '2026-12-04',
    category: 'Planejamento',
    image: {
      src: '/blog/ipva-iptu-material-escolar-como-planejar-despesas-de-janeiro.svg',
      alt: 'Banner azul-marinho sobre o planejamento das despesas de início de ano, com IPVA, IPTU, matrícula e material escolar, comparando o desconto do pagamento à vista com o parcelamento dos impostos',
    },
    intro:
      'Janeiro é o mês mais caro do ano para boa parte das famílias brasileiras. No mesmo período chegam o IPVA, o IPTU, a matrícula e o material escolar, o licenciamento do carro e a fatura do cartão com as compras de Natal, justamente quando o 13º salário já foi gasto e as férias pesaram no orçamento. O resultado é conhecido: cheque especial, rotativo ou parcelamentos que se arrastam até o meio do ano. A boa notícia é que nenhuma dessas despesas é surpresa. Este guia mostra como estimar o tamanho do seu "pacote de janeiro", faz a conta de quando o desconto à vista dos impostos compensa mais do que parcelar e explica onde guardar o dinheiro até lá.',
    sections: [
      {
        heading: 'Monte a lista do seu pacote de janeiro',
        level: 'h2',
        body: [
          'O primeiro passo é transformar a sensação de aperto em números. O IPVA é calculado sobre o valor venal do veículo, que na maioria dos estados segue a Tabela FIPE, multiplicado pela alíquota estadual. Em São Paulo, por exemplo, a alíquota para carros de passeio é de 4%, então um carro avaliado em R$ 60 mil gera um IPVA de R$ 2.400. O IPTU depende do município e vem no carnê enviado pela prefeitura no início do ano, mas o valor do ano anterior corrigido pela inflação é uma boa estimativa.',
          'Some a isso a matrícula e a primeira mensalidade escolar, a lista de material, uniformes, o licenciamento anual do veículo e, principalmente, a fatura do cartão que vence em janeiro com as compras de dezembro. Muita gente esquece este último item, e ele costuma ser o maior de todos. Uma família com um carro, um imóvel próprio e um filho na escola facilmente chega a R$ 6.000 ou mais em despesas concentradas entre janeiro e fevereiro.',
        ],
        table: {
          headers: ['Despesa', 'Base de cálculo', 'Valor no exemplo'],
          rows: [
            ['IPVA', '4% de um carro de R$ 60 mil', 'R$ 2.400'],
            ['IPTU', 'Carnê da prefeitura', 'R$ 1.800'],
            ['Matrícula e material escolar', 'Escola e lista do ano', 'R$ 1.500'],
            ['Licenciamento e taxas', 'Detran do estado', 'R$ 300'],
            ['Total', '', 'R$ 6.000'],
          ],
          caption: 'Exemplo ilustrativo, sem contar a fatura do cartão de dezembro. Valores reais variam por estado, município e escola.',
        },
      },
      {
        heading: 'Desconto à vista ou parcelamento: a taxa escondida',
        level: 'h2',
        body: [
          'Estados e prefeituras costumam oferecer duas opções: pagar tudo em janeiro com desconto ou dividir em parcelas sem desconto. Parece uma escolha de conforto, mas na verdade é uma decisão financeira. Abrir mão do desconto equivale a pegar um empréstimo do governo, e esse empréstimo tem uma taxa de juros implícita que pode ser calculada. Se essa taxa for maior do que o rendimento líquido do seu dinheiro aplicado, pagar à vista é melhor. Se for menor, vale parcelar e deixar o dinheiro rendendo.',
          'O detalhe que muda tudo é o número de parcelas. O mesmo desconto de 3% significa uma taxa altíssima quando a alternativa são poucas parcelas e uma taxa modesta quando o parcelamento é longo, porque o "empréstimo" dura mais tempo.',
        ],
      },
      {
        heading: 'IPVA: o desconto quase sempre ganha',
        level: 'h3',
        body: [
          'Voltando ao IPVA de R$ 2.400 com 3% de desconto à vista, você pagaria R$ 2.328 em janeiro. Se a alternativa fossem três parcelas mensais de R$ 800, a primeira delas também em janeiro, a taxa implícita do parcelamento seria de cerca de 3,1% ao mês. Em cinco parcelas de R$ 480, ainda seria em torno de 1,5% ao mês. Nenhuma aplicação conservadora rende isso: um CDB ou o Tesouro Selic a 100% do CDI, com o CDI perto de 1% ao mês, entrega algo como 0,75% a 0,8% ao mês depois do Imposto de Renda de 22,5% cobrado em resgates de até 180 dias.',
          'Conclusão: se você tem o dinheiro, pague o IPVA à vista. Os percentuais de desconto e o número de parcelas mudam a cada ano e de estado para estado, por isso confira o calendário da Secretaria da Fazenda do seu estado assim que ele for publicado, normalmente em dezembro.',
        ],
      },
      {
        heading: 'IPTU em 10 parcelas: a conta fica apertada',
        level: 'h3',
        body: [
          'Com o IPTU a história pode ser diferente. Um IPTU de R$ 1.800 com 3% de desconto sai por R$ 1.746 à vista, contra dez parcelas de R$ 180. Como o pagamento se espalha por quase o ano inteiro, a taxa implícita cai para cerca de 0,68% ao mês, ou aproximadamente 8,5% ao ano. Isso é próximo, e às vezes abaixo, do que o dinheiro rende líquido em uma aplicação de liquidez diária com a Selic em dois dígitos.',
          'Na prática, parcelar o IPTU em dez vezes e manter o dinheiro aplicado empata ou ganha por pouco, desde que você realmente deixe o valor guardado e não o use para outra coisa. Se o desconto da sua cidade for maior que 3% ou o parcelamento for mais curto, a vantagem volta para o pagamento à vista. Refaça a conta com os números do seu carnê: o que decide é a taxa implícita comparada com o rendimento líquido que você consegue.',
        ],
      },
      {
        heading: 'Material escolar e matrícula: direitos que reduzem a conta',
        level: 'h2',
        body: [
          'A Lei nº 12.886/2013 proíbe as escolas particulares de exigir na lista de material itens de uso coletivo, como papel higiênico, produtos de limpeza ou resmas de papel para a secretaria. Esses custos já devem estar embutidos na mensalidade. Vale conferir a lista item por item e questionar o que não for de uso individual do aluno. Pesquisar preços, reaproveitar material do ano anterior e comprar em grupo com outras famílias também reduzem bastante o valor final.',
          'Já a Lei nº 9.870/1999 obriga a escola a divulgar o valor da anuidade com pelo menos 45 dias de antecedência do prazo final de matrícula. Isso dá tempo para comparar, negociar desconto por pagamento antecipado ou semestral e incluir o valor correto no planejamento, em vez de descobrir o reajuste só na hora de pagar.',
        ],
      },
      {
        heading: 'Use o 13º com estratégia e crie uma provisão mensal',
        level: 'h2',
        body: [
          'Para quem tem carteira assinada, a segunda parcela do 13º, paga até 20 de dezembro, é a fonte mais natural para cobrir o pacote de janeiro. O ideal é separar esse valor assim que ele cair, em uma aplicação de liquidez diária, antes que as compras de fim de ano o consumam. Se o 13º não cobrir tudo, priorize o que tem maior taxa implícita, ou seja, pague à vista o IPVA e deixe para parcelar o IPTU.',
          'Para os anos seguintes, a solução definitiva é a provisão mensal: divida o total anual dessas despesas por 12 e guarde esse valor todo mês, separado da reserva de emergência. No exemplo de R$ 6.000, são R$ 500 por mês. Aplicado em um investimento que rende cerca de 0,8% ao mês líquido, esse dinheiro ainda gera cerca de R$ 270 de juros ao longo de 12 meses, que ajudam a cobrir o reajuste do IPTU e da escola. Despesas previsíveis não devem sair da reserva de emergência, que existe para o que não dá para prever.',
        ],
      },
      {
        heading: 'O que evitar em janeiro',
        level: 'h2',
        body: [
          'Pagar o IPVA no cartão de crédito parcelado por meio de empresas credenciadas pode parecer prático, mas essas operações costumam ter juros e taxas de serviço que tornam o imposto bem mais caro. O mesmo vale para usar o cheque especial ou deixar parte da fatura no rotativo para "fechar o mês": são as linhas de crédito mais caras do país, com juros que passam com folga de 100% ao ano. Se for inevitável financiar alguma despesa, compare o CET e prefira um empréstimo pessoal ou consignado com prazo curto.',
          'Também tenha cuidado com o atraso. IPVA e IPTU em atraso geram multa e juros pela Selic, e o IPVA não pago impede o licenciamento do veículo. Se o dinheiro não fecha, é melhor escolher o parcelamento oficial desde o início do que pagar à vista um imposto e atrasar outro.',
        ],
      },
      {
        heading: 'Simule o seu janeiro antes que ele chegue',
        level: 'h2',
        body: [
          'Coloque o pacote de janeiro dentro do seu orçamento na Calculadora de Orçamento Mensal para ver quanto precisa separar por mês, use a Calculadora de Poupança para projetar o rendimento da provisão até a data dos pagamentos e, se já existe saldo no cartão, a Calculadora de Cartão de Crédito mostra quanto custa cada mês de rotativo. Fazer essa conta em dezembro é o que separa um janeiro tranquilo de seis meses pagando juros.',
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Calculadora de Orçamento Mensal', href: '/pt-br/calculadoras/calculadora-de-orcamento-mensal' },
      { label: 'Calculadora de Poupança', href: '/pt-br/calculadoras/calculadora-de-poupanca' },
      { label: 'Calculadora de Cartão de Crédito', href: '/pt-br/calculadoras/calculadora-de-cartao-de-credito' },
    ],
  },
  {
    slug: 'ferias-clt-como-calcular-terco-abono-pecuniario',
    title: 'Férias CLT em 2026: Como Calcular o Terço, Quanto Rende Vender 10 Dias e Por que o Salário Seguinte Vem Menor',
    metaDescription:
      'Aprenda a calcular as férias CLT com o terço constitucional, veja quanto rende vender 10 dias, como INSS e IR incidem e por que o salário seguinte vem menor.',
    publishDate: '2026-12-09',
    category: 'Renda',
    image: {
      src: '/blog/ferias-clt-como-calcular-terco-abono-pecuniario.svg',
      alt: 'Banner azul-marinho explicando o cálculo das férias CLT, com o terço constitucional, a venda de 10 dias pelo abono pecuniário e o impacto no salário líquido do mês seguinte',
    },
    intro:
      'Dezembro e janeiro concentram boa parte das férias dos trabalhadores com carteira assinada, e com elas vêm duas surpresas recorrentes: o valor que cai na conta antes da viagem parece generoso, mas o contracheque do mês seguinte chega bem menor do que o normal. Somam-se a isso dúvidas práticas, como se vale a pena vender 10 dias, quanto de imposto incide e o que acontece se a empresa atrasar o pagamento. Este guia explica, com base na CLT e em exemplos numéricos com as tabelas de 2026, como as férias são calculadas, quanto você realmente ganha com o abono pecuniário e como organizar o orçamento para não terminar as férias no cheque especial.',
    sections: [
      {
        heading: 'Quem tem direito e quantos dias',
        level: 'h2',
        body: [
          'Pelo artigo 130 da CLT, a cada 12 meses de trabalho (o período aquisitivo) o empregado ganha direito a 30 dias corridos de férias, que a empresa precisa conceder nos 12 meses seguintes (o período concessivo). O número de dias, porém, cai conforme as faltas injustificadas no período aquisitivo. Atestados médicos, licenças legais e outras ausências previstas no artigo 131 não contam como falta.',
          'A data das férias é definida pelo empregador, que precisa avisar por escrito com pelo menos 30 dias de antecedência. Desde a Reforma Trabalhista de 2017, as férias podem ser divididas em até três períodos, desde que o empregado concorde, um deles tenha no mínimo 14 dias corridos e os demais pelo menos 5 dias cada. Também é proibido começar as férias nos dois dias que antecedem um feriado ou o descanso semanal remunerado.',
        ],
        table: {
          headers: ['Faltas injustificadas no período aquisitivo', 'Dias de férias'],
          rows: [
            ['Até 5', '30 dias'],
            ['De 6 a 14', '24 dias'],
            ['De 15 a 23', '18 dias'],
            ['De 24 a 32', '12 dias'],
            ['Mais de 32', 'Perde o direito naquele período'],
          ],
          caption: 'Proporção prevista no artigo 130 da CLT.',
        },
      },
      {
        heading: 'Como calcular o valor bruto das férias',
        level: 'h2',
        body: [
          'O cálculo parte da remuneração mensal, que inclui o salário fixo e a média das parcelas variáveis habituais, como horas extras, adicional noturno e comissões dos últimos 12 meses. Sobre o valor correspondente aos dias de descanso, a Constituição (artigo 7º, inciso XVII) garante um acréscimo de um terço. Para 30 dias de férias, a conta é simples: salário mais um terço do salário.',
          'Para um salário de R$ 3.000, as férias de 30 dias somam R$ 3.000 de salário mais R$ 1.000 de terço constitucional, totalizando R$ 4.000 brutos. Pelo artigo 145 da CLT, esse valor deve ser pago até dois dias antes do início das férias, e não junto com a folha do mês.',
        ],
      },
      {
        heading: 'INSS e Imposto de Renda nas férias',
        level: 'h3',
        body: [
          'O valor das férias gozadas e o terço entram no salário de contribuição do INSS, com as mesmas faixas progressivas de 2026 e o mesmo teto de R$ 8.475,55. Nos R$ 4.000 do exemplo, o desconto seria de cerca de R$ 368,60: 7,5% sobre os primeiros R$ 1.621,00, 9% sobre a fatia até R$ 2.902,84 e 12% sobre o restante. Na prática, a folha distribui a contribuição entre as competências dos dias de férias e os dias trabalhados de cada mês, sempre respeitando o teto.',
          'O Imposto de Renda é retido em separado do salário mensal, no mês do pagamento, usando a tabela progressiva mensal e as mesmas deduções (INSS, dependentes ou desconto simplificado). Como as férias seguem a tabela mensal, a folha também deve considerar a redução criada pela Lei 15.270/2025 para quem ganha até R$ 7.350. Vale conferir no recibo de férias se a retenção bate com essas regras, porque erros de parametrização em sistemas de folha são comuns no primeiro ano de uma lei nova.',
        ],
      },
      {
        heading: 'Vender 10 dias compensa? A conta do abono pecuniário',
        level: 'h2',
        body: [
          'O artigo 143 da CLT permite converter um terço das férias, ou seja, 10 dos 30 dias, em dinheiro. É o chamado abono pecuniário, e é um direito do empregado: a empresa não pode recusar se o pedido for feito por escrito até 15 dias antes do fim do período aquisitivo. Depois desse prazo, a venda depende de acordo com o empregador.',
          'O ponto que pouca gente entende é de onde vem o ganho. Quem vende 10 dias recebe, na data das férias, os mesmos R$ 4.000 brutos do exemplo, só que divididos de outra forma: R$ 2.666,67 pelos 20 dias de descanso com seu terço e R$ 1.333,33 pelo abono dos 10 dias vendidos com seu terço. O dinheiro extra aparece depois, porque você trabalha esses 10 dias e recebe o salário por eles normalmente, cerca de R$ 1.000 a mais no exemplo.',
        ],
        table: {
          headers: ['Item', '30 dias de férias', '20 dias + venda de 10'],
          rows: [
            ['Férias + terço (tributável)', 'R$ 4.000,00', 'R$ 2.666,67'],
            ['Abono + terço do abono (isento)', '—', 'R$ 1.333,33'],
            ['Salário pelos 10 dias trabalhados', '—', 'R$ 1.000,00'],
            ['Total bruto no ciclo', 'R$ 4.000,00', 'R$ 5.000,00'],
          ],
          caption: 'Exemplo com salário de R$ 3.000, sem verbas variáveis.',
        },
      },
      {
        heading: 'A vantagem tributária do abono',
        level: 'h3',
        body: [
          'Além dos R$ 1.000 a mais, o abono pecuniário e o terço que incide sobre ele não sofrem desconto de INSS, por expressa previsão do artigo 28, parágrafo 9º, da Lei 8.212/1991, e a Receita Federal reconhece que também são isentos de Imposto de Renda. Como a parcela tributável das férias diminui, o desconto de INSS no pagamento cai junto: no exemplo, a base passa de R$ 4.000 para R$ 2.666,67. Para quem está em faixas mais altas de IR, a economia fica ainda mais evidente.',
          'A decisão, portanto, não é só financeira. Vender 10 dias rende o equivalente a um terço de salário a mais, mas reduz o descanso. Faz sentido quando o objetivo é quitar uma dívida cara, como rotativo do cartão ou cheque especial, ou reforçar a reserva de emergência. Se a motivação é apenas consumo, vale pesar se os 10 dias de folga não valem mais do que o dinheiro.',
        ],
      },
      {
        heading: 'Por que o salário seguinte vem menor',
        level: 'h2',
        body: [
          'Como as férias são pagas adiantadas, o contracheque do mês em que elas acontecem traz apenas os dias efetivamente trabalhados. Quem sai de férias no dia 5 de janeiro por 30 dias, por exemplo, recebe as férias no início de janeiro, mas a folha de janeiro, paga no começo de fevereiro, terá só quatro dias de salário. Muita gente gasta o valor das férias como se fosse um bônus e se assusta com o próximo pagamento.',
          'A regra prática é tratar o pagamento de férias como o salário do mês das férias, e não como renda extra. Separe do valor recebido o equivalente ao seu salário líquido normal em uma aplicação de liquidez diária, como o Tesouro Selic ou um CDB com liquidez diária de banco coberto pelo FGC, e use apenas o terço e o eventual abono para a viagem. Quem tem a primeira parcela do 13º a receber pode pedir, por escrito e no mês de janeiro, que ela seja paga junto com as férias, conforme a Lei 4.749/1965, o que ajuda a reforçar o caixa.',
        ],
      },
      {
        heading: 'Atrasos, férias vencidas e rescisão',
        level: 'h2',
        body: [
          'Se a empresa não conceder as férias dentro do período concessivo, o artigo 137 da CLT manda pagá-las em dobro. Já a antiga regra que também dobrava as férias pagas com atraso (Súmula 450 do TST) foi derrubada pelo Supremo Tribunal Federal em 2022, no julgamento da ADPF 501. O atraso continua sendo irregular e pode gerar multa administrativa, mas não gera mais a dobra automática.',
          'Na rescisão, o trabalhador recebe as férias vencidas e as proporcionais, sempre com o terço, à razão de 1/12 por mês trabalhado (frações de 15 dias ou mais contam como mês inteiro). Isso vale inclusive para quem pede demissão. Só a dispensa por justa causa retira o direito às férias proporcionais, mantendo as vencidas.',
        ],
      },
      {
        heading: 'Simule antes de marcar as férias',
        level: 'h2',
        body: [
          'Use a Calculadora de Salário Líquido CLT para estimar os descontos sobre o seu salário e projetar o contracheque do mês de retorno, e a Calculadora de Orçamento Mensal para distribuir o valor das férias entre o mês de descanso, a viagem e o mês seguinte. Se a ideia é vender 10 dias para quitar dívidas, a Calculadora de Quitação de Dívidas mostra quantos meses e quanto de juros você economiza ao usar o abono para abater o saldo mais caro.',
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Calculadora de Salário Líquido CLT', href: '/pt-br/calculadoras/calculadora-de-salario-liquido' },
      { label: 'Calculadora de Orçamento Mensal', href: '/pt-br/calculadoras/calculadora-de-orcamento-mensal' },
      { label: 'Calculadora de Quitação de Dívidas', href: '/pt-br/calculadoras/calculadora-de-quitacao-de-dividas' },
    ],
  },
  {
    slug: 'consorcio-ou-financiamento-de-carro-qual-sai-mais-barato',
    title: 'Consórcio ou Financiamento de Carro: A Conta que Mostra Qual Sai Mais Barato (e Para Quem)',
    metaDescription:
      'Compare consórcio e financiamento de carro com números reais: taxa de administração, juros, IOF, lance e espera. Veja quando cada opção compensa em 2026.',
    publishDate: '2026-12-11',
    category: 'Planejamento',
    image: {
      src: '/blog/consorcio-ou-financiamento-de-carro-qual-sai-mais-barato.svg',
      alt: 'Banner azul-marinho comparando consórcio e financiamento de carro, com destaque para taxa de administração, juros do CDC, lance e tempo de espera até a contemplação',
    },
    intro:
      'Quem decide trocar de carro costuma ouvir duas promessas opostas: o vendedor de consórcio diz que ali "não tem juros", e o gerente do banco garante que o financiamento entrega o carro hoje. As duas frases são verdadeiras e, ao mesmo tempo, incompletas. O consórcio cobra taxa de administração e fundo de reserva, e o financiamento cobra juros, IOF e tarifas. O que decide a melhor escolha não é o rótulo, mas três variáveis: quanto custa o dinheiro em cada modalidade, quanto tempo você pode esperar pelo carro e o que você faria com a parcela enquanto espera. Este guia faz essa conta com um exemplo de R$ 80 mil e mostra para quem cada opção faz sentido.',
    sections: [
      {
        heading: 'Como cada modalidade funciona',
        level: 'h2',
        body: [
          'O financiamento de veículo, quase sempre na forma de CDC (Crédito Direto ao Consumidor), é um empréstimo: o banco paga o carro à vista para a concessionária, você recebe o veículo na hora e devolve o valor em parcelas fixas calculadas pela Tabela Price, com o carro alienado fiduciariamente ao banco até a quitação. O custo vem dos juros mensais, do IOF (0,38% fixo mais 0,0082% ao dia para pessoa física, limitado a pouco mais de 3% do valor financiado) e de tarifas como a de cadastro, tudo somado no CET (Custo Efetivo Total) que o banco é obrigado a informar.',
          'O consórcio, regulado pela Lei 11.795/2008 e fiscalizado pelo Banco Central, é uma poupança coletiva. Um grupo de pessoas paga parcelas mensais para um fundo comum, e todo mês uma ou mais delas são contempladas com uma carta de crédito, por sorteio ou por lance. Não há juros, mas a administradora cobra uma taxa de administração sobre o valor da carta, geralmente entre 12% e 20% no prazo total em grupos de automóveis, além de fundo de reserva (comumente 1% a 3%) e, em muitos casos, seguro prestamista.',
        ],
      },
      {
        heading: 'O exemplo: um carro de R$ 80 mil',
        level: 'h2',
        body: [
          'No financiamento, suponha entrada de 20% (R$ 16 mil) e R$ 64 mil financiados em 48 meses a 1,7% ao mês, taxa usada apenas como ilustração, próxima do que bancos praticam para veículos usados ou seminovos com bom cadastro. A parcela pela Tabela Price fica em cerca de R$ 1.961, e o total pago chega a aproximadamente R$ 94.140, ou seja, cerca de R$ 30 mil de juros, antes de IOF e tarifas.',
          'No consórcio, considere uma carta de R$ 80 mil em 60 meses, com taxa de administração de 15% e fundo de reserva de 2%. O total a pagar é R$ 93.600, em parcelas de R$ 1.560 sem considerar a correção anual da carta. O custo extra em relação ao preço do carro é de R$ 13.600, menos da metade dos juros do financiamento. O detalhe é que ninguém garante quando o carro chega.',
        ],
        table: {
          headers: ['Item', 'Financiamento (CDC)', 'Consórcio'],
          rows: [
            ['Valor do bem', 'R$ 80.000', 'R$ 80.000'],
            ['Entrada', 'R$ 16.000', 'Não exige'],
            ['Prazo', '48 meses', '60 meses'],
            ['Parcela inicial', '≈ R$ 1.961', '≈ R$ 1.560'],
            ['Custo além do bem', '≈ R$ 30.140 de juros + IOF e tarifas', 'R$ 13.600 (taxa + fundo de reserva)'],
            ['Quando você recebe o carro', 'Na assinatura', 'Entre o mês 1 e o mês 60'],
          ],
          caption: 'Valores ilustrativos: juros de 1,7% ao mês no CDC; taxa de administração de 15% e fundo de reserva de 2% no consórcio.',
        },
      },
      {
        heading: 'O custo do consórcio depende do mês em que você é contemplado',
        level: 'h3',
        body: [
          'Para quem é sorteado logo no primeiro mês, o consórcio funciona como um crédito muito barato: receber R$ 80 mil e devolver 60 parcelas de R$ 1.560 equivale a uma taxa de cerca de 0,53% ao mês, algo como 6,6% ao ano, bem abaixo de qualquer financiamento de veículo. Já para quem é contemplado no último mês, a lógica se inverte: a pessoa pagou R$ 13.600 a mais para receber, no fim, um valor que poderia ter juntado sozinha. Num grupo em que todos têm a mesma chance no sorteio, metade dos participantes só recebe o crédito depois da metade do prazo.',
          'É por isso que o lance pesa tanto. Ofertar um lance, ou seja, antecipar parcelas para ser contemplado mais cedo, transforma o consórcio em algo próximo de um financiamento barato com entrada. Muitas administradoras permitem o lance embutido, que usa parte da própria carta (frequentemente até 25% a 30%) para dar o lance. Ele não exige dinheiro do bolso, mas reduz o crédito disponível: com uma carta de R$ 80 mil e lance embutido de 25%, sobram R$ 60 mil para o carro, e a diferença precisa vir de recursos próprios.',
        ],
      },
      {
        heading: 'A terceira opção: juntar o dinheiro e comprar à vista',
        level: 'h2',
        body: [
          'A comparação justa do consórcio não é só com o financiamento, mas também com o caminho de poupar a mesma parcela por conta própria. Se você aplicar R$ 1.560 por mês num investimento de liquidez diária, como o Tesouro Selic ou um CDB que pague 100% do CDI, e obtiver um rendimento líquido de 0,4% ao mês acima da inflação do preço do carro, atinge o equivalente a R$ 80 mil de hoje em cerca de 47 meses. Isso é mais rápido do que o prazo total do consórcio, sem taxa de administração e com o dinheiro disponível a qualquer momento.',
          'A desvantagem é a disciplina: o consórcio obriga o pagamento todo mês, e muitas pessoas o usam justamente como poupança forçada. Se você sabe que não conseguiria manter o aporte numa aplicação que pode ser resgatada com um clique, a taxa de administração pode ser o preço aceitável por esse compromisso. Mas é um preço, e vale conhecê-lo antes de assinar.',
        ],
      },
      {
        heading: 'Armadilhas que encarecem as duas modalidades',
        level: 'h2',
        body: [
          'No consórcio, a carta de crédito é corrigida periodicamente, normalmente pela tabela de preço do fabricante ou por um índice de inflação previsto em contrato, e as parcelas sobem junto. Isso preserva o poder de compra da carta, mas aperta o orçamento de quem planejou com a parcela inicial. Quem desiste também deve saber que, pela Lei 11.795/2008, a devolução das parcelas pagas ao consorciado excluído acontece apenas quando ele é sorteado para restituição ou no encerramento do grupo, descontadas a taxa de administração e eventual multa contratual. Além disso, mesmo contemplado, você só recebe o carro após a análise de crédito da administradora, que pode exigir garantias.',
          'No financiamento, os vilões costumam ser a taxa de juros aceita sem pesquisa e os itens embutidos na parcela, como seguros e serviços adicionais. Compare propostas sempre pelo CET, e não pela taxa nominal, e lembre-se de que a portabilidade de crédito permite levar o contrato para outro banco se as condições melhorarem. Amortizar antecipadamente também reduz os juros proporcionalmente, um direito garantido pelo Código de Defesa do Consumidor.',
        ],
      },
      {
        heading: 'Para quem cada opção faz sentido',
        level: 'h3',
        body: [
          'O financiamento compensa quando o carro é necessário agora, por exemplo para trabalhar, quando você tem uma entrada robusta que reduz o saldo financiado e quando consegue uma taxa competitiva. Prazo curto e entrada alta são as duas alavancas que mais derrubam o custo total.',
          'O consórcio compensa quando a troca de carro pode esperar, quando você tem recursos para ofertar um lance e antecipar a contemplação, ou quando valoriza a disciplina da parcela obrigatória. Já se você consegue poupar com regularidade e não tem pressa, juntar o dinheiro e negociar à vista costuma ser a opção mais barata de todas, inclusive porque o pagamento à vista abre espaço para desconto na concessionária.',
        ],
      },
      {
        heading: 'Faça a sua simulação',
        level: 'h2',
        body: [
          'Use a Calculadora de Financiamento para ver a parcela e os juros totais da proposta que o banco ofereceu, e a Calculadora de Tabela Price para conferir a evolução do saldo devedor mês a mês. Para medir a alternativa de poupar a parcela e comprar à vista, a Calculadora de Juros Compostos mostra em quantos meses o aporte mensal chega ao valor do carro. Com os três números lado a lado, a escolha deixa de ser uma questão de discurso de vendas e vira uma conta.',
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Calculadora de Financiamento', href: '/pt-br/calculadoras/calculadora-de-financiamento' },
      { label: 'Calculadora de Tabela Price', href: '/pt-br/calculadoras/tabela-price-calculadora' },
      { label: 'Calculadora de Juros Compostos', href: '/pt-br/calculadoras/calculadora-de-juros-compostos' },
    ],
  },
  {
    slug: 'quanto-investir-por-mes-para-juntar-1-milhao',
    title: 'Quanto Investir por Mês para Juntar R$ 1 Milhão: A Conta com Inflação, Imposto de Renda e o Custo de Começar Tarde',
    metaDescription:
      'Quanto aplicar por mês para chegar a R$ 1 milhão em 10, 20, 30 ou 40 anos, já descontando inflação e IR da renda fixa. Tabelas e simulações para 2027.',
    publishDate: '2026-12-16',
    category: 'Investimentos',
    image: {
      src: '/blog/quanto-investir-por-mes-para-juntar-1-milhao.svg',
      alt: 'Banner azul-marinho sobre quanto investir por mês para juntar um milhão de reais, destacando aporte mensal, juros compostos, rentabilidade real acima do IPCA e prazo de 10 a 40 anos',
    },
    intro:
      'Juntar R$ 1 milhão é a meta financeira mais citada por quem começa a investir, mas a maioria das simulações que circulam por aí erra de um jeito que faz o objetivo parecer mais fácil do que é: usa a taxa nominal do investimento e ignora a inflação e o imposto de renda. Um milhão daqui a 20 anos, com o IPCA rodando perto de 4% ao ano, compra menos da metade do que compra hoje. Este guia refaz a conta do jeito certo, em reais de hoje, mostra quanto é preciso aportar por mês em cada prazo, quanto do resultado vem dos juros e quanto vem do seu bolso, e quanto custa, em dinheiro, adiar o começo em dez anos.',
    sections: [
      {
        heading: 'O erro mais comum: esquecer que o milhão do futuro vale menos',
        level: 'h2',
        body: [
          'Imagine uma aplicação que rende 0,8% ao mês, algo como 10% ao ano. Pela fórmula dos juros compostos, quem aplica cerca de R$ 1.390 por mês durante 20 anos chega a R$ 1 milhão no extrato. O problema é que esse milhão é nominal. Se a inflação média for de 4% ao ano no período, o poder de compra desse valor equivale a cerca de R$ 456 mil em dinheiro de hoje. A pessoa atinge a meta no papel e descobre que o padrão de vida que ela imaginava custa o dobro.',
          'A forma correta de planejar é trabalhar com a rentabilidade real, ou seja, o quanto o investimento rende acima da inflação, já depois do imposto. Assim, todos os valores da simulação, inclusive a meta e o aporte, ficam em reais de hoje. Na prática, isso significa que você deve reajustar o aporte todo ano pela inflação: se hoje investe R$ 2.500, no ano seguinte, com IPCA de 4%, passa a investir R$ 2.600. Esse reajuste costuma acompanhar os aumentos salariais, o que torna o plano realista.',
        ],
      },
      {
        heading: 'Qual rentabilidade real usar na simulação',
        level: 'h3',
        body: [
          'O imposto de renda da renda fixa segue a tabela regressiva: 22,5% para aplicações de até 180 dias, 20% de 181 a 360 dias, 17,5% de 361 a 720 dias e 15% acima de 720 dias. Num plano de longo prazo vale a alíquota de 15%, mas com um detalhe que pouca gente percebe: o imposto incide sobre todo o ganho nominal, inclusive a parte que só repõe a inflação. Uma aplicação que rende 11% ao ano, com IPCA de 4,5%, entrega 9,35% líquidos depois dos 15% de IR, o que equivale a um ganho real de cerca de 4,6% ao ano.',
          'Por isso, este guia usa como premissa central uma rentabilidade real líquida de 0,4% ao mês, aproximadamente 4,9% ao ano. É uma hipótese prudente para uma carteira de renda fixa diversificada, com Tesouro IPCA+, Tesouro Selic e CDBs de bons emissores, ao longo de décadas. Em períodos de juros muito altos, como quando a SELIC fica na casa dos dois dígitos, o ganho real pode ser bem maior, mas usar uma taxa conservadora evita que o plano dependa de um cenário favorável que pode não durar. Lembre também de custos como a taxa de custódia da B3 no Tesouro Direto, de 0,20% ao ano, e o come-cotas semestral dos fundos, que reduzem o retorno efetivo.',
        ],
      },
      {
        heading: 'Quanto aportar por mês em cada prazo',
        level: 'h2',
        body: [
          'Com rentabilidade real de 0,4% ao mês, o aporte necessário para chegar a R$ 1 milhão em valores de hoje sai da fórmula do valor futuro de uma série de pagamentos: aporte = meta × taxa ÷ [(1 + taxa)^meses − 1]. A tabela abaixo mostra o resultado para quatro prazos, junto com o total que sai do seu bolso e a parte que é construída pelos juros.',
          'O padrão é claro: com 10 anos, quase 80% do milhão vem dos seus aportes; com 40 anos, a proporção se inverte e dois terços do patrimônio são juros. O tempo é o ingrediente mais barato da receita, e é exatamente o que não se pode comprar depois.',
        ],
        table: {
          headers: ['Prazo', 'Aporte mensal (reais de hoje)', 'Total aportado', 'Parte formada por juros'],
          rows: [
            ['10 anos', '≈ R$ 6.510', '≈ R$ 781.200', '≈ R$ 218.800 (22%)'],
            ['20 anos', '≈ R$ 2.490', '≈ R$ 597.600', '≈ R$ 402.400 (40%)'],
            ['30 anos', '≈ R$ 1.247', '≈ R$ 448.900', '≈ R$ 551.100 (55%)'],
            ['40 anos', '≈ R$ 690', '≈ R$ 331.200', '≈ R$ 668.800 (67%)'],
          ],
          caption: 'Simulação com rentabilidade real líquida de 0,4% ao mês (≈ 4,9% ao ano), aportes no fim de cada mês, reajustados anualmente pela inflação.',
        },
      },
      {
        heading: 'Quanto custa começar dez anos depois',
        level: 'h3',
        body: [
          'Compare duas pessoas que querem ter R$ 1 milhão aos 55 anos. A primeira começa aos 25 e precisa de R$ 1.247 por mês durante 30 anos. A segunda começa aos 35 e precisa de R$ 2.490 por mês durante 20 anos, praticamente o dobro. Somando tudo, a que começou cedo tira do bolso cerca de R$ 449 mil; a que adiou desembolsa quase R$ 598 mil. Os dez anos de atraso custam cerca de R$ 149 mil a mais em aportes, além de exigirem uma parcela mensal que muitas famílias não conseguem encaixar no orçamento.',
          'A taxa também importa, mas menos do que parece. Em 20 anos, se a rentabilidade real for de 0,3% ao mês em vez de 0,4%, o aporte sobe para cerca de R$ 2.850; se for de 0,5%, cai para cerca de R$ 2.165. Ou seja, um ponto percentual a mais de ganho real ao ano reduz o aporte em pouco mais de 10%, enquanto dez anos a mais de prazo cortam o aporte pela metade.',
        ],
      },
      {
        heading: 'Como acelerar sem depender de rentabilidade milagrosa',
        level: 'h2',
        body: [
          'O primeiro atalho é usar o que você já tem. Quem começa o plano de 20 anos com R$ 50 mil guardados vê esse valor crescer para cerca de R$ 130 mil em reais de hoje pela mesma taxa, e o aporte mensal necessário cai de R$ 2.490 para cerca de R$ 2.165. O segundo é direcionar dinheiro extraordinário, como 13º salário, restituição do imposto de renda, PLR e o terço de férias, para a carteira de longo prazo. Duas ou três entradas desse tipo por ano equivalem a vários meses de aporte.',
          'O terceiro é eliminar o que corrói o patrimônio pelo outro lado. Não faz sentido aplicar a 5% reais ao ano enquanto se paga juros de rotativo do cartão ou de cheque especial, que passam de 100% ao ano. Quitar dívidas caras é o investimento com maior retorno garantido disponível. Por fim, para quem declara o IR no modelo completo, a previdência PGBL permite deduzir até 12% da renda tributável, o que transforma parte do imposto que seria pago em mais aporte, desde que o plano tenha taxas baixas e seja mantido até a aposentadoria.',
        ],
      },
      {
        heading: 'R$ 1 milhão é suficiente para se aposentar?',
        level: 'h2',
        body: [
          'Depende da renda que você quer. Com o patrimônio investido a 0,4% ao mês acima da inflação, é possível retirar cerca de R$ 4.000 por mês, corrigidos pela inflação, sem consumir o principal. Uma abordagem mais conservadora, inspirada na chamada regra dos 4% ao ano, sugere retiradas em torno de R$ 3.300 por mês. Somada a um benefício do INSS, essa renda pode ser confortável para muitas famílias; sozinha, pode ficar abaixo do padrão de vida de quem hoje gasta R$ 8 mil ou R$ 10 mil por mês.',
          'O caminho mais útil é inverter a pergunta: comece pela renda mensal desejada na aposentadoria, descubra o patrimônio necessário para sustentá-la e só então calcule o aporte. Para uma renda de R$ 6.000 mensais pela mesma lógica, por exemplo, a meta passa a ser de R$ 1,5 milhão, e o milhão vira apenas um marco no meio do caminho.',
        ],
      },
      {
        heading: 'Faça a sua simulação',
        level: 'h2',
        body: [
          'Use a Calculadora de Juros Compostos para testar o seu prazo, o valor que você já tem guardado e diferentes taxas reais; a Calculadora de Aposentadoria para partir da renda desejada e chegar ao patrimônio necessário; e a Calculadora de Poupança para ver quanto tempo leva para atingir metas intermediárias. Refaça a conta uma vez por ano, reajuste o aporte pela inflação e acompanhe se a carteira está entregando o ganho real que o plano supõe. Um milhão deixa de ser um número mágico quando vira uma parcela mensal que cabe no orçamento.',
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Calculadora de Juros Compostos', href: '/pt-br/calculadoras/calculadora-de-juros-compostos' },
      { label: 'Calculadora de Aposentadoria', href: '/pt-br/calculadoras/calculadora-de-aposentadoria' },
      { label: 'Calculadora de Poupança', href: '/pt-br/calculadoras/calculadora-de-poupanca' },
    ],
  },
  {
    slug: 'regra-50-30-20-orcamento-salario-liquido-brasil',
    title: 'Regra 50-30-20 no Brasil: Como Dividir o Salário Líquido (e O Que Fazer Quando a Conta Não Fecha)',
    metaDescription:
      'A regra 50-30-20 aplicada ao salário líquido brasileiro: exemplos com INSS e IRRF de 2026, onde entram dívidas, 13º e vale-transporte, e versões para PJ.',
    publishDate: '2026-12-18',
    category: 'Planejamento',
    image: {
      src: '/blog/regra-50-30-20-orcamento-salario-liquido-brasil.svg',
      alt: 'Banner azul-marinho sobre a regra 50-30-20 de orçamento doméstico, mostrando a divisão do salário líquido entre gastos essenciais, desejos e reserva para o futuro no contexto brasileiro',
    },
    intro:
      'A regra 50-30-20 é o método de orçamento mais repetido em livros e vídeos de finanças pessoais: metade da renda para necessidades, 30% para desejos e 20% para o futuro. Ela foi popularizada nos Estados Unidos, e quase sempre é apresentada sem adaptação para a realidade brasileira, onde o salário que cai na conta já passou pelo INSS e pelo IRRF, o aluguel pesa mais no orçamento das famílias de renda menor e parte da renda chega em parcelas anuais, como 13º e terço de férias. Este guia mostra como aplicar a regra ao salário líquido, com exemplos calculados pelas tabelas de 2026, onde encaixar dívidas e despesas que confundem, e o que fazer quando os 50% simplesmente não cobrem o básico.',
    sections: [
      {
        heading: 'A regra vale sobre o líquido, não sobre o bruto',
        level: 'h2',
        body: [
          'O primeiro ajuste é usar a renda que de fato chega à sua conta. Para quem é CLT, isso significa o salário bruto menos INSS, IRRF e outros descontos obrigatórios em folha, como a parte do vale-transporte, que pode chegar a 6% do salário-base. Planejar sobre o bruto cria um orçamento que já nasce estourado, porque os impostos consomem de 8% a mais de 25% da renda dependendo da faixa.',
          'Pelas tabelas de 2026, um salário bruto de R$ 3.000 tem cerca de R$ 248,60 de INSS e nenhum IRRF, resultando em R$ 2.751,40 líquidos. Um bruto de R$ 5.000 paga R$ 501,51 de INSS e, graças à redução da Lei 15.270/2025, também fica isento de IR, com líquido de R$ 4.498,49. Já um bruto de R$ 10.000 paga o INSS máximo de R$ 988,09 e cerca de R$ 1.569,55 de IRRF, sobrando R$ 7.442,36. A tabela abaixo mostra como a regra divide cada um desses valores.',
        ],
        table: {
          headers: ['Salário bruto', 'Salário líquido', '50% necessidades', '30% desejos', '20% futuro'],
          rows: [
            ['R$ 3.000', 'R$ 2.751,40', 'R$ 1.375,70', 'R$ 825,42', 'R$ 550,28'],
            ['R$ 5.000', 'R$ 4.498,49', 'R$ 2.249,25', 'R$ 1.349,55', 'R$ 899,70'],
            ['R$ 10.000', 'R$ 7.442,36', 'R$ 3.721,18', 'R$ 2.232,71', 'R$ 1.488,47'],
          ],
          caption: 'Salário líquido calculado com as tabelas de INSS e IRRF de 2026, sem dependentes, sem vale-transporte e com desconto simplificado quando mais vantajoso.',
        },
      },
      {
        heading: 'O que entra em cada fatia',
        level: 'h2',
        body: [
          'Necessidades são os gastos que, se cortados, comprometem a moradia, a saúde, o trabalho ou a alimentação: aluguel ou parcela do financiamento imobiliário, condomínio, contas de luz, água, gás e internet, supermercado, transporte até o trabalho, plano de saúde, remédios de uso contínuo, mensalidade escolar dos filhos e o pagamento mínimo das dívidas. Desejos são tudo o que melhora a vida mas pode ser reduzido: restaurantes e delivery, streaming, viagens, roupas além do necessário, academia, presentes e a diferença entre o carro que você precisa e o carro que você escolheu.',
          'Os 20% de futuro cobrem a reserva de emergência, os investimentos de longo prazo, a previdência e a amortização extra de dívidas, ou seja, qualquer pagamento acima do mínimo que acelera a quitação. Essa separação importa: o mínimo da fatura é obrigação; o valor que você paga a mais para se livrar da dívida é uma decisão de futuro, e costuma ser o melhor "investimento" disponível quando os juros passam de 100% ao ano.',
        ],
      },
      {
        heading: 'Casos que confundem: carro, plano de saúde e mensalidade',
        level: 'h3',
        body: [
          'O carro é o exemplo clássico de despesa híbrida. Se você precisa dele para trabalhar, o custo de um veículo simples, com combustível, seguro e IPVA rateado por mês, é necessidade; a diferença para um modelo mais caro é desejo. O mesmo raciocínio vale para o plano de saúde (o básico com boa rede é necessidade, o upgrade de acomodação ou abrangência é desejo) e para a escola particular quando a pública da região atende bem. Não existe classificação certa para todo mundo, mas ser honesto nessa divisão é o que faz o método funcionar.',
        ],
      },
      {
        heading: 'Quando 50% não cobre o básico',
        level: 'h2',
        body: [
          'Para muitas famílias brasileiras, a regra quebra logo na primeira fatia. Segundo a Pesquisa de Orçamentos Familiares (POF) do IBGE, habitação, transporte e alimentação somam mais de 70% das despesas de consumo das famílias, e essa proporção é ainda maior nas faixas de renda mais baixas. Com R$ 2.751,40 líquidos, sobram R$ 1.375,70 para necessidades, um valor que mal cobre o aluguel de um apartamento pequeno em muitas capitais.',
          'Nesses casos, forçar a proporção original só gera frustração. Uma adaptação mais realista é a divisão 70-20-10: 70% para necessidades, 20% para desejos e 10% para o futuro. O ponto não negociável é manter alguma fatia de futuro, mesmo pequena, até formar a reserva de emergência. À medida que a renda sobe ou um custo fixo grande cai, como o fim de um financiamento, a fatia de necessidades encolhe e o excedente deve migrar para o futuro, não para desejos. Quem tem renda alta pode fazer o caminho inverso e adotar algo como 40-30-30.',
        ],
      },
      {
        heading: 'Dívidas: quando o orçamento precisa de outra prioridade',
        level: 'h3',
        body: [
          'Se as parcelas de empréstimos, financiamentos e cartão já ocupam mais de 30% da renda líquida, o orçamento está comprometido e a fatia de desejos deve ser temporariamente redirecionada para a quitação, começando pelas dívidas de juros mais altos, como rotativo e cheque especial. Para quem chegou ao superendividamento, a Lei 14.181/2021 permite pedir a repactuação das dívidas de consumo com todos os credores ao mesmo tempo, preservando um mínimo existencial, hoje fixado em R$ 600 pelo Decreto 11.567/2023.',
        ],
      },
      {
        heading: '13º, férias e renda variável: o orçamento anual',
        level: 'h2',
        body: [
          'O 13º salário e o terço de férias não devem entrar no orçamento mensal, mas também não podem ser tratados como dinheiro livre. A melhor prática é antecipar as despesas sazonais, como IPVA, IPTU, material escolar e seguro do carro, e destinar essas entradas extras a elas e à fatia de futuro. Quem recebe PLR ou restituição do imposto de renda pode aplicar a mesma lógica: definir a divisão antes de o dinheiro cair evita que ele desapareça em gastos não planejados.',
          'Para quem é PJ ou MEI, a conta tem dois passos a mais. Primeiro, separe o imposto (o DAS do Simples Nacional ou do MEI) e custos como contador antes de aplicar qualquer percentual. Segundo, lembre que não há 13º, férias remuneradas nem FGTS: a fatia de futuro precisa ser maior, de 25% a 30%, para cobrir esses benefícios por conta própria. Com renda variável, faça o orçamento sobre a média dos últimos seis a doze meses, ou sobre o mês mais fraco, e guarde o excedente dos meses bons.',
        ],
      },
      {
        heading: 'Como colocar em prática',
        level: 'h2',
        body: [
          'Comece levantando os gastos dos últimos três meses pelo extrato e pela fatura do cartão e classifique cada item nas três categorias. Use a Calculadora de Salário Líquido CLT para saber o valor exato que entra, e a Calculadora de Orçamento Mensal para comparar a sua divisão atual com a meta. Automatize a fatia de futuro com uma transferência programada para o dia do pagamento, de preferência para um investimento com liquidez diária como o Tesouro Selic ou um CDB que renda pelo menos 100% do CDI, e só depois distribua o restante. A regra 50-30-20 não precisa ser seguida à risca; ela é útil porque obriga a responder, todo mês, quanto do seu dinheiro está construindo o futuro.',
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Calculadora de Orçamento Mensal', href: '/pt-br/calculadoras/calculadora-de-orcamento-mensal' },
      { label: 'Calculadora de Salário Líquido CLT', href: '/pt-br/calculadoras/calculadora-de-salario-liquido' },
      { label: 'Calculadora de Quitação de Dívidas', href: '/pt-br/calculadoras/calculadora-de-quitacao-de-dividas' },
    ],
  },
  {
    slug: 'alugar-ou-comprar-imovel-qual-compensa-simulacao',
    title: 'Alugar ou Comprar Imóvel em 2027: A Simulação de 5 a 30 Anos que Mostra Quando Cada Um Compensa',
    metaDescription:
      'Alugar ou comprar? Simulamos um imóvel de R$ 500 mil financiado contra aluguel de R$ 2.550 com a diferença investida, em prazos de 5 a 30 anos. Veja a conta.',
    publishDate: '2026-12-28',
    category: 'Imóveis',
    image: {
      src: '/blog/alugar-ou-comprar-imovel-qual-compensa-simulacao.svg',
      alt: 'Banner azul-marinho sobre alugar ou comprar imóvel, com o desenho de uma casa ao lado de um gráfico de barras que representa o patrimônio de quem aluga e investe a diferença do financiamento',
    },
    intro:
      '"Aluguel é dinheiro jogado fora" e "financiar é pagar três imóveis e levar um" são as duas frases que dominam essa discussão, e as duas estão incompletas. Quem aluga paga para morar sem formar patrimônio no imóvel, mas quem financia também paga algo que não volta: juros, ITBI, cartório, seguros e manutenção. A pergunta útil é outra: depois de alguns anos, quem termina com mais dinheiro, a pessoa que comprou ou a que alugou um imóvel igual e investiu a diferença? Este guia faz essa conta com valores próximos dos praticados no fim de 2026 e mostra o que precisa mudar para o resultado virar.',
    sections: [
      {
        heading: 'O que realmente se perde em cada opção',
        level: 'h2',
        body: [
          'No aluguel, o custo irrecuperável é fácil de ver: é o próprio aluguel. Segundo o Índice FipeZAP, a rentabilidade bruta média do aluguel residencial estava em 6,13% ao ano em novembro de 2026. Na prática, um apartamento de R$ 500 mil é alugado, em média, por cerca de R$ 2.550 por mês, com variação grande entre cidades e tamanhos: imóveis de um dormitório tendem a ter aluguel proporcionalmente mais alto que os de quatro.',
          'Na compra, o custo irrecuperável fica escondido dentro da parcela. Em um financiamento de R$ 400 mil com custo efetivo de 12% ao ano, os juros do primeiro mês somam cerca de R$ 3.800, contra apenas R$ 952 de amortização pelo SAC. Ou seja, no início, o comprador gasta mais com juros do que o inquilino gasta com aluguel. Soma-se a isso o custo de oportunidade da entrada: R$ 100 mil que deixam de render em um momento em que a SELIC está em 13,75% ao ano.',
        ],
      },
      {
        heading: 'As premissas da simulação',
        level: 'h2',
        body: [
          'Comparamos duas pessoas com o mesmo dinheiro. A primeira compra um imóvel de R$ 500 mil, dá 20% de entrada, gasta 5% com ITBI, escritura e registro e financia R$ 400 mil em 420 meses pelo SAC, a 12% ao ano, algo como 11% mais uma TR próxima de 1%. A segunda aluga um imóvel idêntico por R$ 2.550, investe os R$ 125 mil que não gastou com entrada e taxas e, todo mês, aplica a diferença entre o custo do comprador e o aluguel.',
          'As demais hipóteses são: imóvel e aluguel sobem 5% ao ano, os investimentos rendem 9% ao ano já líquidos de imposto, a manutenção paga pelo proprietário custa 0,5% do valor do imóvel por ano, seguros e tarifa do financiamento somam R$ 150 mensais e a venda consome 6% em corretagem. Condomínio ordinário e IPTU ficaram de fora porque, na maioria dos contratos, o inquilino também os paga. Os 9% líquidos são menores do que a renda fixa entrega hoje, de propósito: não é prudente supor que a SELIC fique em dois dígitos por 30 anos.',
        ],
      },
      {
        heading: 'O resultado: quem tem mais patrimônio em cada prazo',
        level: 'h2',
        body: [
          'No primeiro mês, o comprador desembolsa cerca de R$ 5.107, entre parcela, seguros e manutenção, e o inquilino paga R$ 2.550. Essa sobra de R$ 2.557, somada à entrada que continuou aplicada, explica a vantagem inicial do aluguel. Com o tempo, a parcela do SAC cai e o aluguel sobe; por volta do décimo ano, o aluguel ultrapassa o custo mensal do comprador, e a partir daí o inquilino passa a usar parte dos rendimentos para pagar a moradia.',
          'Nesse cenário, alugar e investir vence com folga em 5 e 10 anos, ainda vence por margem menor em 20 anos e perde em 30. Os valores são nominais, sem descontar a inflação, então servem para comparar as duas colunas, não para imaginar o poder de compra futuro.',
        ],
        table: {
          headers: ['Prazo', 'Comprou (venda líquida menos dívida)', 'Alugou e investiu', 'Vantagem'],
          rows: [
            ['5 anos', '≈ R$ 257 mil', '≈ R$ 349 mil', 'Aluguel, R$ 92 mil'],
            ['10 anos', '≈ R$ 480 mil', '≈ R$ 599 mil', 'Aluguel, R$ 119 mil'],
            ['20 anos', '≈ R$ 1,08 milhão', '≈ R$ 1,18 milhão', 'Aluguel, R$ 102 mil'],
            ['30 anos', '≈ R$ 1,97 milhão', '≈ R$ 1,79 milhão', 'Compra, R$ 186 mil'],
          ],
          caption: 'Simulação própria com imóvel de R$ 500 mil, financiamento SAC de 420 meses a 12% ao ano, aluguel inicial de R$ 2.550, valorização de 5% ao ano e investimento a 9% líquidos ao ano.',
        },
      },
      {
        heading: 'O que faz a conta virar a favor da compra',
        level: 'h2',
        body: [
          'O resultado é sensível às premissas, e vale conhecer as que mais pesam. Se o imóvel se valorizar 7% ao ano em vez de 5%, a compra passa a vencer já em 10 anos, com cerca de R$ 639 mil contra R$ 604 mil. Se a valorização for de só 3%, o aluguel ganha até no prazo de 30 anos. A taxa do financiamento também muda o quadro: a 10% ao ano no total, a compra vence em 15 anos. Por isso, quem se enquadra no Minha Casa, Minha Vida, com juros bem menores e possível subsídio, costuma ter uma conta muito mais favorável à compra.',
          'O tamanho da entrada age na mesma direção. Com 50% de entrada, a compra vence no horizonte de 20 anos; à vista, vence em 10. A razão é simples: cada real financiado custa 12% ao ano, enquanto o investimento supostamente rende 9%. Quanto menos dívida, menor a desvantagem do comprador.',
        ],
      },
      {
        heading: 'Um atalho: divida o aluguel pelo preço do imóvel',
        level: 'h3',
        body: [
          'Para uma triagem rápida, divida o aluguel mensal pelo preço de venda de um imóvel equivalente. No nosso exemplo, R$ 2.550 sobre R$ 500 mil dá 0,51% ao mês. Mantidas as outras premissas, a compra só empata em 5 anos se o aluguel estiver perto de R$ 3.700 (0,74%), em 10 anos perto de R$ 3.100 (0,62%) e em 20 anos perto de R$ 2.700 (0,54%). Quanto mais baixo o percentual na sua cidade, mais tempo você precisa ficar no imóvel para a compra compensar.',
        ],
      },
      {
        heading: 'O ponto fraco do aluguel: investir a diferença de verdade',
        level: 'h2',
        body: [
          'A vantagem do inquilino só existe se a sobra for investida todos os meses, por anos, sem virar viagem ou troca de carro. O financiamento funciona como uma poupança forçada: a parcela vence, e o patrimônio cresce mesmo para quem não tem disciplina. Se você aluga e gasta a diferença, a comparação deixa de ser "imóvel contra carteira" e passa a ser "imóvel contra nada". Uma transferência automática para Tesouro Selic, Tesouro IPCA+ ou CDB no dia do pagamento resolve boa parte do problema.',
          'Há também custos que não cabem na planilha. O inquilino está sujeito a reajustes anuais e a ter de se mudar quando o proprietário pede o imóvel nas hipóteses da Lei do Inquilinato (Lei 8.245/1991). O comprador ganha estabilidade e liberdade para reformar, mas concentra o patrimônio em um único bem, difícil de vender com pressa, e assume uma dívida que continua existindo em caso de desemprego.',
        ],
      },
      {
        heading: 'FGTS, ITBI e imposto de renda: detalhes que mudam o valor',
        level: 'h3',
        body: [
          'O FGTS favorece a compra. O saldo rende 3% ao ano mais TR e distribuição de resultados, bem menos que uma aplicação comum, então usá-lo como entrada tem custo de oportunidade baixo, desde que você e o imóvel cumpram as regras do fundo. Já o ITBI é municipal, em geral entre 2% e 3% do valor, e deve ser pago à parte. Na primeira aquisição residencial financiada pelo SFH, a Lei de Registros Públicos prevê desconto de 50% nos emolumentos do cartório, benefício que muitas vezes precisa ser solicitado.',
          'Na venda, o ganho de capital é tributado a partir de 15%, mas há isenções relevantes, como usar o dinheiro da venda na compra de outro imóvel residencial no país em até 180 dias. Do lado dos investimentos, acompanhe as regras de LCI e LCA: em dezembro de 2026, o governo anunciou a intenção de cobrar IOF sobre novas aplicações, medida que o setor imobiliário diz que pode encarecer o crédito habitacional.',
        ],
      },
      {
        heading: 'Como decidir no seu caso',
        level: 'h2',
        body: [
          'Comece pelo prazo. Se há chance real de mudar de cidade, de emprego ou de tamanho de família nos próximos cinco anos, os custos de entrada e saída, cerca de 11% do valor do imóvel no nosso exemplo, tornam a compra difícil de justificar. Se o plano é ficar 15 anos ou mais, a parcela cabe com folga na renda e a entrada não consome a reserva de emergência, comprar passa a ser uma escolha defensável mesmo quando a planilha mostra um empate.',
          'Depois, refaça a conta com os seus números. Use a Calculadora de Financiamento Imobiliário para ver as parcelas e os juros totais no SAC e na Price, a Calculadora de Juros Compostos para projetar a entrada e a diferença mensal investidas, e a Calculadora de Orçamento Mensal para conferir se o custo completo da casa própria cabe no mês. Esta simulação é educativa e não substitui a análise da sua situação, mas troca a frase pronta por uma comparação que você pode verificar.',
        ],
      },
    ],
    relatedCalculators: [
      { label: 'Calculadora de Financiamento Imobiliário', href: '/pt-br/calculadoras/calculadora-de-financiamento-imobiliario' },
      { label: 'Calculadora de Juros Compostos', href: '/pt-br/calculadoras/calculadora-de-juros-compostos' },
      { label: 'Calculadora de Orçamento Mensal', href: '/pt-br/calculadoras/calculadora-de-orcamento-mensal' },
    ],
  },
  {
    slug: "techfx-e-confiavel-taxas-como-funciona",
    title: "TechFX É Confiável? Taxas, Como Funciona e Quando Não Vale a Pena (2027)",
    metaDescription: "TechFX vale a pena em 2027? Taxa de 0,5%, IOF zero para PJ, prazo, segurança, contabilidade integrada e quando Wise ou Husky saem melhor. Valores conferidos nas fontes oficiais.",
    publishDate: "2026-12-29",
    category: "Renda Internacional",
    image: {"src": "/blog/techfx-e-confiavel-taxas-como-funciona.svg", "alt": "Guia TechFX 2027: taxa de 0,5%, IOF zero para PJ e crédito em até 1 dia útil para receber pagamentos do exterior"},
    intro: "Atualizado em 29 de dezembro de 2026, com valores para 2027. A TechFX é uma plataforma de câmbio para quem tem PJ e presta serviços para clientes no exterior: o dinheiro chega em dólar ou outra moeda, você converte quando quiser e recebe em reais na conta da empresa. Este guia reúne o que ela cobra, como funciona na prática, o que sustenta a confiança na operação e, principalmente, os casos em que outra plataforma é a escolha melhor. Todas as taxas foram conferidas nas páginas oficiais na data acima.",
    sections: [
      {"heading": "Resposta rápida", "level": "h2", "body": ["Para PJ que exporta serviços e recebe em dólar, a TechFX é hoje uma das opções mais baratas: 0,5% sobre a cotação comercial, sem tarifa fixa por operação, sem mensalidade e com IOF zero. Em US$ 3.000, com o dólar a R$ 5,68, isso deixa R$ 16.952,71 na conta, R$ 85,19 a mais que na Husky e R$ 63,83 a mais que convertendo pela Wise.", "Ela não serve para quem recebe como pessoa física, porque atende apenas empresas. E, se você precisa gastar em dólar fora do Brasil ou manter o dinheiro em moeda estrangeira por muito tempo, uma conta global como a Wise pode fazer mais sentido."]},
      {"heading": "Quanto a TechFX cobra", "level": "h2", "body": ["Segundo a central de ajuda da TechFX, uma operação de câmbio pode ter três custos: spread (taxa de câmbio), tarifa fixa por contrato e IOF. Na TechFX só existe o primeiro, de 0,5%, aplicado no momento da conversão. Não há tarifa por operação nem mensalidade da conta, e o IOF é zero porque o recebimento é uma exportação de serviços."], "table": {"headers": ["Item", "TechFX"], "rows": [["Taxa de câmbio", "0,5% sobre a cotação comercial"], ["Tarifa fixa por operação", "Nenhuma"], ["IOF", "Zero para PJ que exporta serviços"], ["Mensalidade da conta", "Nenhuma"], ["Prazo para os reais caírem", "Até 1 dia útil; saques em horário comercial costumam ser enviados no mesmo dia"], ["Moedas", "5, recebidas por ACH ou SWIFT"], ["Quem pode usar", "Somente pessoa jurídica"], ["Contabilidade integrada (opcional)", "R$ 259/mês, com desconto de até R$ 150 conforme a taxa de câmbio paga"]], "caption": "Fontes: páginas de preços, contabilidade e central de ajuda da TechFX, consultadas em 29/12/2026."}},
      {"heading": "Quanto cai em reais: TechFX, Husky e Wise", "level": "h2", "body": ["A tabela usa a cotação comercial de R$ 5,6793 por dólar, a mesma referência usada pela Wise no momento da consulta. Na TechFX, o cálculo é valor × cotação × 0,995. Na Husky, US$ 10 fixos até US$ 1.000 e até 1% acima disso. Na Wise, o valor é o do simulador oficial para converter saldo em dólar para uma conta no Brasil, já com a tarifa da Wise descontada."], "table": {"headers": ["Você recebe", "TechFX", "Husky", "Wise"], "rows": [["US$ 1.000", "R$ 5.650,90", "R$ 5.622,51", "R$ 5.628,19"], ["US$ 3.000", "R$ 16.952,71", "R$ 16.867,52", "R$ 16.888,88"], ["US$ 5.000", "R$ 28.254,52", "R$ 28.112,53", "R$ 28.149,45"]], "caption": "Cotação de referência R$ 5,6793 (29/12/2026). Husky: regra da página oficial. Wise: simulador oficial, conversão de saldo USD para conta bancária em BRL."}},
      {"heading": "O que isso significa no ano", "level": "h3", "body": ["Quem recebe US$ 5.000 por mês deixa cerca de R$ 1.700 a mais por ano na TechFX do que na Husky, e cerca de R$ 1.260 a mais do que na Wise, mantida a cotação. A diferença vem toda da taxa: 0,5% contra 1% na Husky e cerca de 0,87% na Wise."]},
      {"heading": "A TechFX é confiável?", "level": "h2", "body": ["A TechFX não é um banco. As operações de câmbio são feitas em parceria com o Travelex Bank, instituição autorizada pelo Banco Central a operar câmbio, e você pode pedir o contrato de câmbio de cada operação. É esse contrato que comprova a natureza da operação para a contabilidade da sua empresa e para a Receita.", "Dois detalhes operacionais reduzem risco: os reais só podem ser enviados para uma conta bancária no CNPJ da própria empresa, e o dinheiro em moeda estrangeira não fica parado indefinidamente: depois de cerca de seis meses, se você não sacar, o saque é feito automaticamente.", "Antes de abrir conta, vale fazer duas checagens que servem para qualquer plataforma: procurar a instituição parceira na lista de instituições autorizadas do Banco Central e ler as avaliações recentes no Reclame Aqui."]},
      {"heading": "Como funciona na prática", "level": "h2", "body": ["Você cadastra a empresa e os sócios, envia os documentos e, depois de aprovado, recebe os dados bancários no exterior para passar ao cliente, por ACH (dentro dos EUA) ou SWIFT. Quando o pagamento chega, ele fica disponível em moeda estrangeira na plataforma.", "A conversão é feita por você: na hora, ou com uma cotação-alvo, que executa o saque automaticamente quando o dólar atinge o valor que você definiu. Saques feitos em horário comercial costumam ser enviados no mesmo dia, normalmente em até duas horas. Fora do horário, você agenda o saque."]},
      {"heading": "Contabilidade integrada: vale a pena?", "level": "h2", "body": ["A novidade mais recente é a contabilidade dentro da plataforma, opcional. Ela emite a nota fiscal automaticamente a cada câmbio, lê os extratos via Open Finance, calcula os impostos com antecedência e mostra a situação da empresa na Receita, no estado e na prefeitura. A mensalidade é de R$ 259, e o que você pagou de taxa de câmbio no mês anterior vira desconto de até R$ 150.", "Na prática, até cerca de US$ 5.280 por mês, câmbio e contabilidade somados custam R$ 259: quem recebe US$ 3.000 paga R$ 85,19 de taxa e R$ 173,81 de mensalidade. Por enquanto ela atende só empresas do Simples Nacional (ME ou EPP, não MEI), que só prestam serviços, sem funcionários CLT e com sede em uma das 27 cidades da lista. Os detalhes e as contas estão no guia [Contabilidade TechFX: preço, o que inclui e quem pode contratar](/pt-br/blog/contabilidade-techfx-preco-o-que-inclui/)."]},
      {"heading": "Quando a TechFX não é a melhor escolha", "level": "h2", "body": ["Se você recebe como pessoa física: a TechFX não atende PF. A Husky e a Wise aceitam, e a escolha entre elas depende do valor de cada recebimento. Veja o [comparativo TechFX vs Husky](/pt-br/blog/techfx-vs-husky/).", "Se você quer gastar ou investir em dólar: a TechFX converte para reais ou transfere para uma conta global, mas não é uma conta para o dia a dia em moeda estrangeira. Uma conta global, com cartão, resolve melhor. Os detalhes estão em [TechFX vs Wise](/pt-br/blog/techfx-vs-wise/).", "Se o seu cliente só paga por uma plataforma específica: alguns marketplaces e empresas só enviam por PayPal, Payoneer ou pela própria plataforma. Nesse caso, o custo de tirar o dinheiro de lá pesa mais que a taxa de câmbio. O [comparativo com Wise, Payoneer, Remessa Online e PayPal](/pt-br/blog/techfx-vs-wise-vs-payoneer-comparativo/) mostra as alternativas.", "Se você recebe valores pequenos e esporádicos: a diferença de 0,5 ponto percentual em US$ 300 é de cerca de R$ 8. Nesse caso, a praticidade de uma conta que você já tem pode valer mais que a economia."]},
      {"heading": "Como saber se o PJ compensa", "level": "h2", "body": ["A TechFX resolve o câmbio, mas a decisão anterior é se vale a pena ter PJ. Com o Fator R, o Simples Nacional começa em 6% no Anexo III, e na exportação de serviços parte dos tributos é isenta. A [calculadora CLT x PJ](/pt-br/calculadoras/calculadora-clt-vs-pj/) mostra quanto sobra em cada regime com as tabelas de 2026, e o guia de [como receber em dólar sendo PJ](/pt-br/blog/como-receber-em-dolar-sendo-pj-freelancer/) explica a parte fiscal.", "Taxas mudam. Antes de escolher, simule o seu valor nos sites oficiais, no mesmo horário, e compare quanto cai em reais."]},
    ],
    affiliateOffer: {"title": "Tem PJ e recebe do exterior?", "body": "Pelo nosso link de indicação, os seus três primeiros saques na TechFX saem com taxa de 0,1% em vez de 0,5%. Em US$ 3.000, com o dólar a R$ 5,68, cada um desses saques deixa R$ 17.020,86 na conta, R$ 68,15 a mais do que com a taxa normal.", "ctaText": "Abrir conta com 0,1% nos 3 primeiros saques", "url": "https://app.techfx.com.br/referral/rer1ogkj9myq", "disclosure": "Link de indicação: quem se cadastra por ele paga 0,1% em vez de 0,5% nos três primeiros saques, e quem indicou também ganha desconto nas próprias taxas da TechFX. As tarifas da TechFX, da Husky e da Wise neste artigo foram tiradas das fontes oficiais de cada uma, independentemente da indicação."},
    relatedCalculators: [{"label": "Calculadora CLT x PJ", "href": "/pt-br/calculadoras/calculadora-clt-vs-pj"}, {"label": "Calculadora de Orçamento Mensal", "href": "/pt-br/calculadoras/calculadora-de-orcamento-mensal"}],
  },
  {
    slug: "contabilidade-techfx-preco-o-que-inclui",
    title: "Contabilidade TechFX: Preço, O Que Inclui e Quem Pode Contratar (2027)",
    metaDescription: "Contabilidade da TechFX em 2027: mensalidade de R$ 259 com desconto de até R$ 150 pela taxa de câmbio, o que está incluído, quem é elegível e quando não compensa.",
    publishDate: "2026-12-29",
    category: "Renda Internacional",
    image: {"src": "/blog/contabilidade-techfx-preco-o-que-inclui.svg", "alt": "Contabilidade TechFX 2027: R$ 259 por mês com desconto de até R$ 150 pela taxa de câmbio"},
    intro: "Atualizado em 29 de dezembro de 2026, com valores para 2027. Além do câmbio, a TechFX passou a oferecer contabilidade para a PJ dentro da mesma plataforma: a nota fiscal sai sozinha quando você converte o dinheiro, os extratos chegam classificados e o imposto do mês aparece calculado antes do vencimento. Este guia mostra quanto custa de verdade, o que está incluído, quem pode contratar e em quais casos manter o seu contador atual faz mais sentido. As regras e os preços foram conferidos na página oficial e na política de elegibilidade da TechFX nessa data.",
    sections: [
      {"heading": "Resposta rápida", "level": "h2", "body": ["A mensalidade é de R$ 259, mas a taxa de câmbio que você pagou na TechFX no mês anterior vira desconto de até R$ 150. Na prática, para quem recebe até cerca de US$ 5.280 por mês, câmbio e contabilidade somados custam R$ 259 por mês. Acima disso, a mensalidade fica em R$ 109 e você paga só a taxa de 0,5% do câmbio.", "Ela é opcional: dá para usar só o câmbio. E, por enquanto, atende apenas empresas do Simples Nacional que só prestam serviços, não têm funcionários CLT e ficam em uma das 27 cidades da lista. MEI não pode contratar."]},
      {"heading": "Quanto custa, de verdade", "level": "h2", "body": ["Pela regra da TechFX, se você pagou R$ 100 de taxa de câmbio no mês passado, a mensalidade deste mês fica em R$ 159. Se pagou R$ 150 ou mais, fica em R$ 109. Como a taxa do câmbio é 0,5%, o desconto máximo é atingido quando você converte R$ 30.000 no mês. A tabela usa o dólar a R$ 5,6793 e supõe o mesmo valor recebido todo mês."], "table": {"headers": ["Recebe por mês", "Taxa do câmbio (0,5%)", "Mensalidade no mês seguinte", "Câmbio + contabilidade"], "rows": [["US$ 1.000", "R$ 28,40", "R$ 230,60", "R$ 259,00"], ["US$ 2.000", "R$ 56,79", "R$ 202,21", "R$ 259,00"], ["US$ 3.000", "R$ 85,19", "R$ 173,81", "R$ 259,00"], ["US$ 5.000", "R$ 141,98", "R$ 117,02", "R$ 259,00"], ["US$ 8.000", "R$ 227,17", "R$ 109,00", "R$ 336,17"]], "caption": "Regra de desconto e mensalidade: página oficial da TechFX Contabilidade, consultada em 29/12/2026. Cotação de referência R$ 5,6793."}},
      {"heading": "Como comparar com o que você paga hoje", "level": "h3", "body": ["Some o que você paga hoje por mês ao contador com o que perde no câmbio na plataforma atual. Se o total passa de R$ 259 (ou de R$ 109 mais 0,5% do valor convertido, para quem recebe mais de US$ 5.280), a TechFX sai mais barata. Exemplo: quem recebe US$ 3.000 pela Husky perde cerca de R$ 170 no câmbio; se o contador atual cobrar mais de R$ 89, o conjunto na TechFX fica mais em conta. Para os custos de câmbio de cada plataforma, veja o [guia da TechFX](/pt-br/blog/techfx-e-confiavel-taxas-como-funciona/).", "Um cuidado: o desconto vem do mês anterior. Se você recebe de forma irregular, um mês sem recebimento significa mensalidade cheia de R$ 259 no mês seguinte."]},
      {"heading": "O que está incluído", "level": "h2", "body": ["Nota fiscal automática: ao fazer o câmbio, a nota fiscal de serviço é emitida automaticamente, do jeito que você configurou. Para clientes brasileiros, você pode emitir notas manualmente pela mesma plataforma.", "Extratos e lançamentos: os extratos bancários são recebidos via Open Finance e chegam classificados. Você só confere.", "Impostos: você vê com antecedência quanto vai pagar no mês, recebe lembrete antes do vencimento e paga a guia em um clique.", "Saúde da empresa: um painel mostra se a empresa está em ordem com a Receita Federal, o estado e a prefeitura.", "Atendimento: dúvidas respondidas pelo time de especialistas da TechFX. Quem vem de outro contador faz a troca dentro da plataforma, e até o aviso para a contabilidade antiga já vem pronto. Se a sua empresa usa o endereço do contador atual, a TechFX indica uma empresa parceira que oferece novo endereço e faz a alteração no CNPJ.", "O serviço é prestado pela TechFX Contabilidade Ltda., organização contábil com CNPJ próprio, separada da operação de câmbio."]},
      {"heading": "Quem pode contratar", "level": "h2", "body": ["A política de elegibilidade (versão 1.0.0, publicada em 15/12/2026) exige que a empresa atenda a todos os critérios abaixo ao mesmo tempo. O pagamento de pró-labore aos sócios não conta como ter empregado."], "table": {"headers": ["Critério", "Regra"], "rows": [["Regime tributário", "Simples Nacional, como microempresa (ME) ou empresa de pequeno porte (EPP). MEI não é elegível."], ["Atividade", "Somente prestação de serviços, sem venda de produtos ou mercadorias"], ["Funcionários", "Nenhum empregado CLT"], ["Sede", "Em uma das 27 cidades atendidas, sem filiais em outros municípios"]], "caption": "Fonte: Política de Elegibilidade dos Serviços Contábeis da TechFX, versão 1.0.0, consultada em 29/12/2026."}},
      {"heading": "Cidades atendidas", "level": "h3", "body": ["São Paulo, Campinas, São José dos Campos, Sorocaba e São Carlos (SP); Rio de Janeiro (RJ); Belo Horizonte e Uberlândia (MG); Vitória (ES); Curitiba e Maringá (PR); Florianópolis, Joinville e Blumenau (SC); Porto Alegre, Caxias do Sul, Viamão, Novo Hamburgo, Xangri-lá, Três Coroas e Campo Bom (RS); Brasília (DF); Goiânia (GO); Salvador (BA); Recife (PE); Fortaleza (CE); João Pessoa (PB).", "A TechFX diz que amplia a lista de cidades e regimes mês a mês. Empresas que não se encaixam podem entrar na lista de espera ou contratar só a emissão de notas fiscais avulsa, que não inclui apuração de impostos nem obrigações acessórias e exige manter um contador."]},
      {"heading": "Quando não compensa", "level": "h2", "body": ["Se a empresa está no Lucro Presumido, é MEI, tem funcionário CLT, vende produtos ou fica fora das cidades atendidas: hoje ela não é elegível. Para o MEI que fatura em dólar, vale ver se já é hora de migrar para ME; a [calculadora CLT x PJ](/pt-br/calculadoras/calculadora-clt-vs-pj/) ajuda a ver quanto sobra em cada cenário.", "Se você recebe pouco e de forma irregular: com recebimentos pequenos, o desconto é pequeno e, nos meses sem câmbio, a mensalidade é cheia. Um contador online barato pode sair mais em conta.", "Se você depende de um atendimento mais consultivo: planejamento tributário, abertura de filial, mudança de regime ou várias fontes de receita no Brasil pedem um contador que acompanhe a empresa de perto. A contabilidade da TechFX foi desenhada para o caso mais comum de quem presta serviço para fora, com operação simples.", "Se você não quer concentrar tudo em uma empresa só: câmbio e contabilidade no mesmo lugar simplificam a rotina, mas trocar de plataforma depois significa trocar as duas coisas de uma vez. O serviço também é recente: a política de elegibilidade é de dezembro de 2026."]},
      {"heading": "Como contratar", "level": "h2", "body": ["Primeiro, abra a conta de câmbio da empresa na TechFX. A plataforma confere o regime e a cidade pelos dados públicos do CNPJ e pergunta sobre venda de produtos, empregados e endereço. Se a empresa for elegível, o onboarding da contabilidade é feito ali mesmo, incluindo a troca de contador.", "Antes de trocar, confirme no seu contador atual se há multa ou aviso prévio no contrato, e combine a data de corte, para que o mesmo mês não seja fechado por dois escritórios. Para planejar o caixa da PJ com impostos e pró-labore, use a [calculadora de orçamento mensal](/pt-br/calculadoras/calculadora-de-orcamento-mensal/)."]},
    ],
    affiliateOffer: {"title": "Vai abrir conta na TechFX?", "body": "Pelo nosso link de indicação, os três primeiros saques saem com taxa de 0,1% em vez de 0,5%. A contabilidade é contratada depois, dentro da mesma conta, e o desconto pela taxa de câmbio passa a valer a partir dos meses em que você fizer câmbio.", "ctaText": "Abrir conta com 0,1% nos 3 primeiros saques", "url": "https://app.techfx.com.br/referral/rer1ogkj9myq", "disclosure": "Link de indicação: quem se cadastra por ele paga 0,1% em vez de 0,5% nos três primeiros saques, e quem indicou também ganha desconto nas próprias taxas da TechFX. Preços e regras deste artigo foram tirados das páginas oficiais da TechFX, independentemente da indicação."},
    relatedCalculators: [{"label": "Calculadora CLT x PJ", "href": "/pt-br/calculadoras/calculadora-clt-vs-pj"}, {"label": "Calculadora de Orçamento Mensal", "href": "/pt-br/calculadoras/calculadora-de-orcamento-mensal"}],
  },
];

export function getBlogPostBrBySlug(slug: string): BlogPostBr | undefined {
  return BLOG_POSTS_BR.find((p) => p.slug === slug);
}
