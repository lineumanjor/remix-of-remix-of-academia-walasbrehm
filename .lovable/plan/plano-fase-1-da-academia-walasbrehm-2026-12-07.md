# Plano — Fase 1 da Academia WalasBrehm

## Resultado
Construir a base real da plataforma com autenticação, perfil, papéis separados e páginas iniciais por papel, mantendo a identidade visual aprovada no ecrã inicial.

## O que será feito
1. Ativar Lovable Cloud e configurar entrada/saída de conta, confirmação de e-mail e recuperação de palavra-passe.
2. Criar perfil com nome, telefone, estado e contactos Unitel/Africell/WhatsApp, província, município, bairro e endereço. Guardar Cliente, Agente, Representante e Administrador em tabela de papéis separada; novos registos recebem apenas Cliente. RLS e verificações no servidor impedem que alguém se promova.
3. Reproduzir o ecrã inicial aprovado em desktop e telemóvel, com o logótipo fornecido, produtos fictícios, fotografias originais geradas, ícones oficiais das redes e a linha temporal de sete etapas. O rastreio não revelará encomendas de outras contas.
4. Criar páginas iniciais protegidas para os quatro papéis, com perfil editável, navegação adequada e estados de carregamento, vazio, erro e acesso negado. Os fluxos de compras, pagamentos, chat operacional e logística permanecem para fases posteriores.
5. Testar registo/perfil, fronteiras de papéis, metadados das páginas e a apresentação nos canvases de 1280×832 e 393×764.

## Decisões técnicas
- Lovable Cloud para autenticação e dados persistentes.
- Tabelas `profiles` e `user_roles` separadas; atribuição de papéis protegida no servidor e limitada a administradores.
- Rotas TanStack Start públicas para entrada e início da loja, com páginas por papel sob uma área autenticada.
- Usar os tokens visuais do projeto para preto/dourado, fontes Poppins/Barlow/Kaushan Script e os componentes já instalados.

## Dependência pendente
O primeiro Administrador só será atribuído à conta cujo e-mail for indicado; nenhuma conta poderá autoatribuir esse papel.