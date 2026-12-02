/* ============================================================
   FN DESIGN — CATÁLOGO (25 produtos sugeridos)
   >>> PREÇOS, MEDIDAS E PRAZOS AQUI SÃO EXEMPLOS: substitua pelos reais. <<<

   Como as imagens funcionam: coloque os arquivos em  img/produtos/
   com o nome do produto + número:
        fn-art-01-1.jpg   (principal)
        fn-art-01-2.jpg   (foto em ambiente)
        fn-art-01-3.jpg   (detalhe)   ... até -4.jpg
   Enquanto a foto não existe, o site mostra uma ilustração provisória.
   ============================================================ */

/* Tamanhos e molduras (obras impressas, produzidas sob demanda) */
const TAM_ART  = [ {label:"30 × 40 cm", preco:289}, {label:"50 × 70 cm", preco:489}, {label:"70 × 100 cm", preco:789} ];
const TAM_REL  = [ {label:"30 × 40 cm", preco:259}, {label:"50 × 70 cm", preco:449}, {label:"70 × 100 cm", preco:729} ];
const TAM_COL  = [ {label:"30 × 40 cm", preco:349}, {label:"50 × 70 cm", preco:589}, {label:"70 × 100 cm", preco:949} ];
const MOLDURAS = [
  {label:"Sem moldura (somente impressão)", extra:[0,0,0]},
  {label:"Moldura preta fosca",             extra:[149,229,349]},
  {label:"Moldura carvalho natural",        extra:[159,249,369]}
];

const MAT_ART = "Impressão fine art em papel algodão 300 g/m², tintas pigmentadas com alta resistência à luz. Moldura em madeira com vidro (quando escolhida).";
const CUID_ART = "Evite sol direto e áreas úmidas. Limpe a moldura com pano seco e macio. Não use produtos químicos sobre o vidro da obra.";
const CUID_MAD = "Limpe com pano levemente úmido e seque em seguida. Evite sol direto, calor intenso e excesso de água. Pode aplicar cera ou óleo para madeira a cada 6 meses.";

const AVISO_REL = "Releitura autoral inspirada em obra de domínio público. Não é reprodução da obra original.";
const AVISO_COL = "Obra autoral inspirada no universo do automobilismo. Sem vínculo, patrocínio ou aprovação de pilotos, equipes, fabricantes, circuitos ou eventos citados.";

window.FN_PRODUTOS = [

/* ===================== FN ART — 5 obras originais ===================== */
{ id:"fn-art-01", linha:"art", sub:"originais", destaque:true, forma:"abstrata",
  nome:"Horizonte Ocre", curto:"Abstrato geométrico em tons de terra e ouro.",
  descricao:"Formas geométricas sobrepostas em ocre, verde-musgo e azul-petróleo criam um horizonte de equilíbrio e calor. Uma obra autoral assinada pela FN Design, pensada para dar presença a salas, escritórios e corredores.",
  tamanhos:TAM_ART, molduras:MOLDURAS, materiais:MAT_ART, cuidados:CUID_ART, aviso:"Obra autoral assinada pela FN Design." },
{ id:"fn-art-02", linha:"art", sub:"originais", forma:"natureza",
  nome:"Mata Atlântica", curto:"Folhagens em camadas, em verdes profundos.",
  descricao:"Camadas de folhagem em verdes profundos e luz filtrada, inspiradas na floresta brasileira. Traz calma e textura para ambientes de descanso, quartos e home offices.",
  tamanhos:TAM_ART, molduras:MOLDURAS, materiais:MAT_ART, cuidados:CUID_ART, aviso:"Obra autoral assinada pela FN Design." },
{ id:"fn-art-03", linha:"art", sub:"originais", forma:"paisagem",
  nome:"Chapada ao Amanhecer", curto:"Paisagem brasileira em luz suave.",
  descricao:"A luz do amanhecer sobre as formações de uma chapada brasileira, em planos suaves de areia, rosa e azul-acinzentado. Uma paisagem silenciosa, para quem gosta de ambientes serenos.",
  tamanhos:TAM_ART, molduras:MOLDURAS, materiais:MAT_ART, cuidados:CUID_ART, aviso:"Obra autoral assinada pela FN Design." },
{ id:"fn-art-04", linha:"art", sub:"originais", forma:"cidade",
  nome:"Metrópole em Azul", curto:"Skyline urbano em azul profundo.",
  descricao:"O skyline de uma grande cidade ao entardecer, reduzido a blocos de azul e grafite com pontos de luz dourada. Ideal para ambientes contemporâneos e espaços de trabalho.",
  tamanhos:TAM_ART, molduras:MOLDURAS, materiais:MAT_ART, cuidados:CUID_ART, aviso:"Obra autoral assinada pela FN Design." },
{ id:"fn-art-05", linha:"art", sub:"originais", forma:"arquitetura",
  nome:"Fachada Modernista", curto:"Linhas e sombras da arquitetura moderna.",
  descricao:"Linhas retas, brises e jogos de sombra inspirados na arquitetura modernista. Uma composição limpa e gráfica que combina com ambientes minimalistas.",
  tamanhos:TAM_ART, molduras:MOLDURAS, materiais:MAT_ART, cuidados:CUID_ART, aviso:"Obra autoral assinada pela FN Design." },

/* ===================== FN ART — 5 releituras (domínio público) =====================
   Escolhidos artistas com obras em domínio público. Antes de incluir artistas ainda
   protegidos (ex.: Picasso, Tarsila do Amaral), valide os direitos — veja o LEIA-ME. */
{ id:"fn-art-06", linha:"art", sub:"releituras", destaque:true, forma:"abstrata",
  nome:"Jardim de Nenúfares", curto:"Releitura inspirada em Claude Monet.",
  descricao:"Uma interpretação contemporânea da luz sobre a água e dos nenúfares que marcaram a obra de Claude Monet. Pinceladas largas e paleta suave, adaptadas para ambientes atuais.",
  tamanhos:TAM_REL, molduras:MOLDURAS, materiais:MAT_ART, cuidados:CUID_ART, aviso:AVISO_REL },
{ id:"fn-art-07", linha:"art", sub:"releituras", forma:"natureza",
  nome:"Noite de Cipreste", curto:"Releitura inspirada em Vincent van Gogh.",
  descricao:"Céu em movimento, cipreste em primeiro plano e uma paleta de azuis intensos, em uma releitura inspirada na pincelada vibrante de Vincent van Gogh.",
  tamanhos:TAM_REL, molduras:MOLDURAS, materiais:MAT_ART, cuidados:CUID_ART, aviso:AVISO_REL },
{ id:"fn-art-08", linha:"art", sub:"releituras", forma:"paisagem",
  nome:"A Grande Onda", curto:"Releitura inspirada em Hokusai.",
  descricao:"A força do mar e a elegância das linhas da estampa japonesa, reinterpretadas em uma versão minimalista inspirada em Katsushika Hokusai.",
  tamanhos:TAM_REL, molduras:MOLDURAS, materiais:MAT_ART, cuidados:CUID_ART, aviso:AVISO_REL },
{ id:"fn-art-09", linha:"art", sub:"releituras", forma:"abstrata",
  nome:"Árvore Dourada", curto:"Releitura inspirada em Gustav Klimt.",
  descricao:"Espirais, ornamentos e fundo dourado em uma releitura inspirada na fase dourada de Gustav Klimt. Uma peça para ambientes sofisticados e acolhedores.",
  tamanhos:TAM_REL, molduras:MOLDURAS, materiais:MAT_ART, cuidados:CUID_ART, aviso:AVISO_REL },
{ id:"fn-art-10", linha:"art", sub:"releituras", forma:"arquitetura",
  nome:"Composição em Cores Primárias", curto:"Releitura inspirada em Piet Mondrian.",
  descricao:"Grades pretas, blocos de vermelho, azul e amarelo, em uma releitura inspirada no neoplasticismo de Piet Mondrian. Gráfica, equilibrada e atemporal.",
  tamanhos:TAM_REL, molduras:MOLDURAS, materiais:MAT_ART, cuidados:CUID_ART, aviso:AVISO_REL },

/* ===================== FN LIVING — 5 peças de madeira rústica =====================
   Peças selecionadas de fornecedor parceiro. NÃO comunicar como design exclusivo
   nem fabricação própria. Medidas/preços/prazos abaixo são EXEMPLOS. */
{ id:"fn-living-01", linha:"living", sub:"madeira", destaque:true, forma:"mesa-centro",
  nome:"Mesa de Centro Rústica", curto:"Madeira maciça com acabamento natural.",
  descricao:"Mesa de centro em madeira maciça de acabamento natural, com veios e marcas que tornam cada peça única. Selecionada pela FN Design junto a um fornecedor parceiro, com a nossa curadoria e assinatura de qualidade.",
  preco:1490, medidas:"100 × 60 × 40 cm (C × L × A)", peso:"Aprox. 22 kg",
  materiais:"Madeira maciça com acabamento em verniz fosco ou cera natural.", cuidados:CUID_MAD,
  aviso:"Madeira natural: cor, veios e pequenas marcas variam de peça para peça — isso faz parte do material." },
{ id:"fn-living-02", linha:"living", sub:"madeira", destaque:true, forma:"mesa-lateral",
  nome:"Mesa Lateral Rústica", curto:"Apoio versátil para sala, quarto e varanda.",
  descricao:"Mesa lateral em madeira maciça, de proporções compactas e acabamento natural. Funciona ao lado do sofá, da poltrona ou da cama.",
  preco:790, medidas:"45 × 45 × 50 cm (C × L × A)", peso:"Aprox. 9 kg",
  materiais:"Madeira maciça com acabamento em verniz fosco ou cera natural.", cuidados:CUID_MAD,
  aviso:"Madeira natural: cor, veios e pequenas marcas variam de peça para peça — isso faz parte do material." },
{ id:"fn-living-03", linha:"living", sub:"madeira", forma:"tabua",
  nome:"Tábua de Servir Rústica", curto:"Para servir com personalidade.",
  descricao:"Tábua grande em madeira maciça, com alça vazada para pendurar. Serve queijos, frios e petiscos e também funciona como objeto decorativo na bancada.",
  preco:249, medidas:"50 × 25 × 3 cm (C × L × A)", peso:"Aprox. 1,5 kg",
  materiais:"Madeira maciça tratada para contato com alimentos.", cuidados:"Lave à mão com água e detergente neutro, seque logo em seguida e passe óleo mineral de uso alimentício de tempos em tempos. Não leve à lava-louças.",
  aviso:"Madeira natural: cor, veios e pequenas marcas variam de peça para peça." },
{ id:"fn-living-04", linha:"living", sub:"madeira", forma:"bandeja",
  nome:"Bandeja Decorativa de Madeira", curto:"Organiza e decora mesas de centro e bancadas.",
  descricao:"Bandeja retangular em madeira maciça com alças laterais. Reúne velas, livros e objetos sobre a mesa de centro ou serve o café da manhã.",
  preco:179, medidas:"45 × 30 × 6 cm (C × L × A)", peso:"Aprox. 1,2 kg",
  materiais:"Madeira maciça com acabamento natural.", cuidados:CUID_MAD,
  aviso:"Madeira natural: cor, veios e pequenas marcas variam de peça para peça." },
{ id:"fn-living-05", linha:"living", sub:"madeira", forma:"banco",
  nome:"Banco Rústico", curto:"Banco de madeira para apoio e decoração.",
  descricao:"Banco em madeira maciça, de linhas simples e robustas. Pode ser usado como assento extra, apoio de plantas ou pé de cama.",
  preco:690, medidas:"60 × 30 × 45 cm (C × L × A)", peso:"Aprox. 7 kg",
  materiais:"Madeira maciça com acabamento em verniz fosco ou cera natural.", cuidados:CUID_MAD,
  aviso:"Madeira natural: cor, veios e pequenas marcas variam de peça para peça." },

/* ===================== FN COLLECTIONS — The Art of Speed ===================== */
/* 5 inspiradas em circuitos internacionais.
   Antes de publicar, valide o uso dos nomes e dos traçados de cada circuito. */
{ id:"fn-col-01", linha:"collections", sub:"circuitos", destaque:true, forma:"circuito",
  nome:"Interlagos", curto:"O traçado de São Paulo em linhas puras.",
  descricao:"O desenho do traçado de Interlagos, com as curvas que marcam o automobilismo brasileiro, em uma composição gráfica sobre fundo escuro com detalhes dourados.",
  tamanhos:TAM_COL, molduras:MOLDURAS, materiais:MAT_ART, cuidados:CUID_ART, aviso:AVISO_COL },
{ id:"fn-col-02", linha:"collections", sub:"circuitos", forma:"circuito",
  nome:"Mônaco", curto:"Ruas estreitas, túneis e glamour.",
  descricao:"O circuito de rua mais famoso do mundo, em uma versão minimalista: curvas fechadas, túnel e a atmosfera do Principado.",
  tamanhos:TAM_COL, molduras:MOLDURAS, materiais:MAT_ART, cuidados:CUID_ART, aviso:AVISO_COL },
{ id:"fn-col-03", linha:"collections", sub:"circuitos", forma:"circuito",
  nome:"Spa-Francorchamps", curto:"Floresta, velocidade e Eau Rouge.",
  descricao:"O traçado das Ardenas, com sua mistura de altas velocidades, subidas e curvas lendárias, em uma interpretação gráfica e elegante.",
  tamanhos:TAM_COL, molduras:MOLDURAS, materiais:MAT_ART, cuidados:CUID_ART, aviso:AVISO_COL },
{ id:"fn-col-04", linha:"collections", sub:"circuitos", forma:"circuito",
  nome:"Silverstone", curto:"O berço do automobilismo moderno.",
  descricao:"O circuito britânico em suas linhas rápidas e fluidas, representado em traços minimalistas que destacam o movimento.",
  tamanhos:TAM_COL, molduras:MOLDURAS, materiais:MAT_ART, cuidados:CUID_ART, aviso:AVISO_COL },
{ id:"fn-col-05", linha:"collections", sub:"circuitos", forma:"circuito",
  nome:"Suzuka", curto:"O único traçado em formato de oito.",
  descricao:"O famoso cruzamento em forma de oito do circuito japonês, destacado em uma composição simétrica e precisa.",
  tamanhos:TAM_COL, molduras:MOLDURAS, materiais:MAT_ART, cuidados:CUID_ART, aviso:AVISO_COL },

/* 5 inspiradas em grandes ícones do automobilismo.
   Títulos descritivos, sem nomes de pilotos. Ao nomear pilotos, equipes ou carros,
   obtenha autorização de uso de nome e imagem. */
{ id:"fn-col-06", linha:"collections", sub:"icones", destaque:true, forma:"icone",
  nome:"Ícone I — A Era Turbo", curto:"Potência bruta dos anos 80.",
  descricao:"Uma homenagem visual à era dos motores turbo, com formas agressivas, cores intensas e a sensação de velocidade absoluta.",
  tamanhos:TAM_COL, molduras:MOLDURAS, materiais:MAT_ART, cuidados:CUID_ART, aviso:AVISO_COL },
{ id:"fn-col-07", linha:"collections", sub:"icones", forma:"icone",
  nome:"Ícone II — O Mestre da Chuva", curto:"Precisão e coragem no asfalto molhado.",
  descricao:"Gotas, reflexos e linhas de movimento, em uma obra que celebra os pilotos que brilharam nas corridas mais difíceis.",
  tamanhos:TAM_COL, molduras:MOLDURAS, materiais:MAT_ART, cuidados:CUID_ART, aviso:AVISO_COL },
{ id:"fn-col-08", linha:"collections", sub:"icones", forma:"icone",
  nome:"Ícone III — Duelo de Gigantes", curto:"Rivalidades que viraram lenda.",
  descricao:"Duas silhuetas lado a lado, em tensão e equilíbrio, representando as grandes rivalidades que marcaram a história do esporte.",
  tamanhos:TAM_COL, molduras:MOLDURAS, materiais:MAT_ART, cuidados:CUID_ART, aviso:AVISO_COL },
{ id:"fn-col-09", linha:"collections", sub:"icones", forma:"icone",
  nome:"Ícone IV — Bandeira Quadriculada", curto:"O momento da vitória.",
  descricao:"O padrão xadrez da bandeira de chegada em uma composição gráfica e dinâmica, simbolizando a linha final e a conquista.",
  tamanhos:TAM_COL, molduras:MOLDURAS, materiais:MAT_ART, cuidados:CUID_ART, aviso:AVISO_COL },
{ id:"fn-col-10", linha:"collections", sub:"icones", forma:"icone",
  nome:"Ícone V — Pole Position", curto:"A largada a partir do primeiro lugar.",
  descricao:"O silêncio antes da largada: linhas limpas, luz dourada e a tensão do instante que antecede a corrida.",
  tamanhos:TAM_COL, molduras:MOLDURAS, materiais:MAT_ART, cuidados:CUID_ART, aviso:AVISO_COL }
];
