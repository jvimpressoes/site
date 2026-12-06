# JV Impressões — site

Loja virtual estática (HTML, CSS e JavaScript puros), feita para o GitHub Pages. Sem backend, sem banco de dados, sem Node em produção.

## 1. Executar localmente
Abra o `index.html` no navegador. Se preferir um servidor local: `python3 -m http.server` na pasta do projeto e acesse http://localhost:8000.

## 2. Publicar no GitHub Pages
1. Suba o **conteúdo** desta pasta para a raiz do repositório (o `index.html` precisa ficar na raiz).
2. No repositório: **Settings → Pages → Build and deployment**, branch `main`, pasta **/ (root)**.
3. Aguarde o deploy e abra `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`. Depois de atualizar, use Ctrl+F5.

## 3. Alterar os preços
`js/products.js`. Cada produto tem `tiers: [[quantidade mínima, preço por unidade em reais], ...]`.
- Preço único: `tiers: [[1, 2.50]]`
- Desconto por quantidade: `tiers: [[1, 1.00], [6, 0.90], [16, 0.75]]` (a faixa vale até antes da próxima).
O desconto é calculado por produto. Produtos com `popular: true` aparecem também na faixa compacta “Destaques” (é só um atalho para o cartão no catálogo; não repete calculadora nem botão de compra). Não existe desconto geral sobre o carrinho.

## 4. Alterar o número do WhatsApp
`js/config.js` → `whatsapp: "5581999999999"` (DDI + DDD + número, só dígitos).
Atenção: ao substituir os arquivos no GitHub, confira se o seu número continua preenchido.

## 5. Links das redes sociais
`js/config.js` → `instagram: "https://www.instagram.com/seu_perfil"`. Vazio = o botão não aparece.

## 6. Adicionar novos produtos
Em `js/products.js`, copie um bloco `{ ... }` e altere `id` (único, sem espaços), `cat` (`polaroids`, `photocards` ou `impressoes`), `name`, `unit`, textos e `tiers`. Para nova categoria, inclua também em `JV.categories` (`js/config.js`).

## 7. Substituir as imagens
- Fotos de exemplo dos produtos: coloque em `assets/images/` e preencha `images: ["assets/images/polaroid1.jpg"]` no produto. A foto entra dentro da moldura da polaroid/photocard.
- Galeria: `js/config.js` → `JV.gallery`, campo `img`.
- Logos: `assets/images/logo-jv.png`, `croc.png`, `logo-completa.png`. Imagem de compartilhamento: `og-image.png` (1200×630).

## Pendências do proprietário
- Formas de pagamento e retirada/entrega (FAQ, marcadas como “Pendente de preenchimento” em `index.html`).
- Papel das impressões coloridas e preto e branco (“A confirmar” em `js/products.js`).
- Fotos reais para produtos e galeria; link do Instagram; número do WhatsApp.

## Testes
`node tests/calculos.test.js` (preços, faixas, carrinho e mensagem do WhatsApp).
