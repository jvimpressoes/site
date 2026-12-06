/* PRODUTOS E PREÇOS — edite aqui.
   tiers: [quantidade mínima, preço por unidade em reais]. A faixa vale da quantidade mínima até antes da próxima.
   images: fotos de exemplo (ex.: ["assets/images/polaroid1.jpg"]). Vazio = ilustração padrão.
   defaultQty: quantidade inicial na calculadora (padrão 1). "A confirmar" = preencher com a informação real. */
window.JV = window.JV || {};
JV.products = [
  { id: "polaroid", cat: "polaroids", name: "Polaroids personalizadas", unit: "polaroid", popular: true, defaultQty: 10, images: ["assets/images/polaroid1.webp"],
    short: "Suas fotos impressas com a clássica moldura branca.",
    desc: "Polaroids impressas com as fotos que você enviar, no formato com moldura branca.",
    paper: "Papel fotográfico.", custom: "Depois de finalizar o pedido, combine o envio das fotos pelo WhatsApp.",
    tiers: [[1, 1.00], [6, 0.90], [16, 0.75], [31, 0.70], [51, 0.65], [101, 0.60]] },
  { id: "photocard", cat: "photocards", name: "Photocards personalizados", unit: "photocard", popular: true, images: ["assets/images/photocard1.webp"],
    short: "Photocards com a sua imagem.",
    desc: "Photocards impressos com a imagem que você escolher.",
    paper: "Papel fotográfico.", custom: "Combine os detalhes da arte pelo WhatsApp.",
    tiers: [[1, 2.50]] },
  { id: "foto", cat: "impressoes", name: "Impressão fotográfica", unit: "foto", popular: true, images: ["assets/images/fotografica1.webp"],
    short: "Suas fotos impressas em papel fotográfico.",
    desc: "Impressão de fotos em papel fotográfico.",
    paper: "Papel fotográfico.", custom: "Tamanho: combine pelo WhatsApp.",
    tiers: [[1, 2.00]] },
  { id: "colorida", cat: "impressoes", name: "Impressão colorida", unit: "página", images: ["assets/images/colorida1.webp"],
    short: "Impressão colorida de documentos e imagens.",
    desc: "Impressão colorida de documentos e imagens.", paper: "A confirmar.", custom: "Envie o arquivo ao combinar o pedido.",
    tiers: [[1, 1.00]] },
  { id: "pb", cat: "impressoes", name: "Impressão preto e branco", unit: "página", images: ["assets/images/pb1.webp"],
    short: "Impressão em preto e branco.",
    desc: "Impressão em preto e branco de documentos e imagens.", paper: "A confirmar.", custom: "Envie o arquivo ao combinar o pedido.",
    tiers: [[1, 0.50]] },
];
