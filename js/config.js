/* CONFIGURAÇÕES GERAIS — edite aqui */
window.JV = window.JV || {};
JV.config = {
  store: "JV Impressões",
  whatsapp: "5583999227888",   // ← número com DDI+DDD, só dígitos. Ex.: "5581999999999"
  instagram: "",  // ← link do perfil. Ex.: "https://www.instagram.com/seu_perfil". Vazio = botão não aparece.
  incluirDescontoNaMensagem: false, // true = mostra o desconto de cada produto na mensagem do WhatsApp
};
JV.categories = [
  { id: "polaroids", name: "Polaroids" },
  { id: "photocards", name: "Photocards" },
  { id: "impressoes", name: "Impressões" },
];
/* GALERIA: img = caminho da foto (ex.: "assets/images/galeria-polaroids.jpg"). Vazio = usa a foto de exemplo do produto, ou mostra um espaço reservado. */
JV.gallery = [
  { title: "Polaroids", cat: "polaroids", img: "" },
  { title: "Photocards", cat: "photocards", img: "" },
  { title: "Impressões fotográficas", cat: "impressoes", img: "" },
  { title: "Papel e acabamento", cat: "", img: "" },
];
