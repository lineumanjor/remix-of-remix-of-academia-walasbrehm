# Remix of Remix of Academia WalasBrehm

Neste documento ou PRD (M26 - Academia_WalasBrehm_Documentacao_Completa.doc.docx) consta tudo sobre a plataforma que vamos construir: o fluxo, os papéis, os usuários e o funcionamento. O design deve ser exactamente como o planeado na imagem do nosso plano (image-2.png), com os ícones, bibliotecas, fontes, cores, tudo exactamente como a imagem, e as redes com os seus logos. Começar pela Fase 1 do PRD (fundação, autenticação, papéis e permissões), já com este visual, usando o logótipo enviado (image-3.png) por agora; será trocado mais tarde por um ficheiro em alta resolução.

## Locked
- Nome oficial: "Academia WalasBrehm" (o PRD diz "Walabrehm"; o utilizador confirmou: é "Academia WalasBrehm"). O cartão lateral "Walabrehm Premium" mantém-se como está na imagem.
- Visual: a tela inicial reproduz exactamente image-2.png (desktop): cabeçalho com logótipo, menu, pesquisa "Pesquisar produtos, marcas...", "Luanda", sino com contador 3, "Olá, Cliente CUS-000125"; menu lateral (Início activo em dourado, Categorias, Meus Pedidos, Chat com Agente com contador 1, Rastreamento, Favoritos, Perfil, Ajuda), cartão "Walabrehm Premium – Mais vantagens para si! – Saiba Mais", ícones sociais; banner "Bem-vindo à Academia WalasBrehm / Inovação, qualidade e confiança num só lugar!" com "Comprar Agora" e "Conheça a Plataforma", skyline de Luanda e dispositivos em pódio dourado, frase "Conectamos você com o que há de melhor!"; faixa de 5 benefícios; Categorias em Destaque (9); Produtos em Destaque em carrossel com avaliações, descontos, preços riscados, favoritos e "Adicionar ao Carrinho"; coluna direita com "Fale com um Agente" (foto da agente, Iniciar Chat, Online), "Rastreie sua Encomenda" e "Entrega em Todo Angola". Utilizador: "o design deve ser exatamento como o planeado nessa imagen do noso plano".
- Só duas diferenças em relação à imagem, confirmadas pelo utilizador: o rastreio tem exactamente 7 etapas (Pedido realizado; Pagamento confirmado; Em aquisição; Produto adquirido; Em transporte; Chegada ao destino; Encomenda concluída) em vez de 4; e "Em Stock" é substituído pelos estados de disponibilidade Disponível / Sob consulta / Indisponível.
- Cores (medidas na imagem): fundo #000000, menu lateral #0A0701, cabeçalho #101011, superfícies #121210 e #171717, campo de pesquisa #131313; dourado da marca #F0B442; botões com gradiente #FDCB60 → #E09B28 e texto preto; títulos de secção #FCDE5A; Premium #FFE654; separador activo #EEAE3C; cartões de produto #F1F3F5; selo de desconto #F8AABE com texto #F00630; "Novo" #498B5A; alertas #EA0018; estrelas #FAA10F; online #20C735; contornos dourados finos #E09C2A a ~40%.
- Fontes (Google Fonts, correspondência mais próxima): Poppins 700/800 nos títulos, Barlow 400–700 na interface, Kaushan Script na frase manuscrita do banner.
- Ícones: lucide-react, conforme o guia visual anexado (House, LayoutGrid, ClipboardList, MessageCircleMore, LocateFixed, Heart, User, CircleHelp, Crown, ShieldCheck, Headset, Truck, CreditCard, Star, ShoppingCart, CirclePlay, Flame, etc.). Redes sociais com logótipos oficiais via react-icons/si (WhatsApp #25D366, Telegram #26A5E4, YouTube #FF0000, TikTok, Instagram com gradiente oficial) em círculos; ligações configuráveis pelo admin. Carrossel com embla (shadcn).
- Logótipo: usar image-3.png tal como está (baixa resolução, 232×60) no cabeçalho, de forma fácil de trocar depois.
- Dados fictícios para já (produtos, preços em Kz, códigos PROD-000001, encomendas). Utilizador: "inicialmente podemos usar dado ficticio".
- Papéis (PRD): Cliente, Agente, Representante, Administrador; papéis em tabela separada, verificação no servidor, nenhum utilizador pode promover-se a admin.
- Regras de produto já decididas (para fases seguintes, não construir agora além da estrutura): o pagamento acontece no chat através de um cartão oficial de pagamento enviado pelo agente (métodos BAI, Atlântico, BFA e Envio Express configurados só pelo admin, com versões e histórico; Envio Express mostra o número de 9 dígitos sem indicativo, ex. 923456789, e o nome do titular); o agente só partilha cartões informativos de produto, nunca adiciona ao carrinho, muda preços ou cria encomendas — carrinho e encomenda pertencem ao cliente; GPS só no chat com consentimento.
- Mobile-first: o PRD pede abordagem mobile-first; a versão telemóvel segue o mesmo visual (ver ecrã telemóvel desenhado).

## Open
- Arquitectura, Lovable Cloud (autenticação e base de dados), estrutura de rotas e páginas por papel (painéis vazios ou base para agente, representante e admin), estados de carregamento/erro, acessibilidade, layout tablet.
- Imagens: gerar o banner (Luanda ao entardecer com dispositivos em pódio dourado e ondas de luz dourada), fotos de produto e categorias fictícias, foto da agente com headset (pessoa fictícia), mapa de Angola; não copiar a imagem de referência.
- O rastreio na tela inicial mostra apenas encomendas do cliente autenticado (não expor dados por código público).

Build a real working app, not a clickable prototype; the screen and kit files show layout, content and look and are never code to copy. The screens are the moments the user designed, not the whole product. Before building, walk through each flow as its user would and design what the pictures leave out, as a product designer would for this product: the steps a flow needs to finish and how the app responds to what the user does, including the moments its users will actually run into, like waiting on something or finding nothing yet. Add nothing a user of this product would never meet, and keep an app the user wants simple, simple. Never leave a step the product's core flows need as "coming soon", unless the brief says the user chose to. Where such a step needs an outside service, build every part up to it and say in your reply what's left to connect. Fill product gaps only, never a look the design set: an added step reuses the design's tokens, chrome and parts and the nearest designed screen's layout, with no new visual direction. Look at every screen's picture before writing code; design.md says which picture or sheet holds each screen. Use each finished screen's copy exactly as design.md lists it; never invent copy for one. The screens' photos are placeholders for the mockups only: replace every photo with a new image generated for its slot, any person in it one who doesn't exist, never from the photo or a picture showing it. Build and check each screen at the canvas it was drawn at: phone 393×764, desktop 1280×832. After building, screenshot the app at those sizes and states, compare each finished screen with its picture, and fix every visual difference you didn't choose. End your reply with "Changed from the mockups": each deliberate change and why, and "Added beyond the mockups": each step, state or interaction you built that no screen shows.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/dcc4c764-d66c-485d-a952-881ae969b42a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
