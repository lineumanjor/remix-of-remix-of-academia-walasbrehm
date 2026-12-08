# Plano — Atendimento dos Agentes e Localização GPS

## Resultado
Criar um atendimento real entre clientes e agentes, com a identidade visual aprovada, controles por papel e partilha de localização pelo GPS.

## O que será feito
1. Criar uma página de conversa para o cliente e uma caixa de atendimento protegida para Agentes e Administradores; Representantes e Clientes não terão acesso à caixa dos agentes.
2. Guardar conversas e mensagens no Lovable Cloud, limitando cada leitura ao cliente dono, ao agente responsável e à fila sem responsável. Incluir estados de fila, atendimento e arquivo, assumir, transferir e encerrar conversas, com atualizações em tempo real.
3. Permitir mensagens de texto, cartões informativos de produtos e anexos de imagem/documento privados por conversa. Agentes não poderão alterar preços, carrinhos, encomendas nem pagamentos.
4. Partilhar localização só quando o cliente tocar em “Partilhar localização” e confirmar a permissão do navegador. Enviar coordenadas obtidas pelo GPS como mensagem da conversa; não gravar no perfil nem acompanhar a pessoa em segundo plano. Mostrar um link para abrir o ponto no mapa.
5. Usar retratos fictícios e fotografias originais nos pontos de imagem, sem reutilizar a captura como conteúdo. Adaptar as telas a telemóvel e computador.
6. Verificar os limites entre papéis, criação e resposta de conversas, anexos, localização permitida/recusada e atualizações da conversa.

## Decisões técnicas
- A autorização será aplicada pelas regras do Lovable Cloud, com permissões por conversa e papel; não dependerá apenas de esconder botões.
- Conversas e mensagens terão leitura em tempo real com acesso restrito. Os anexos ficarão num espaço privado e ligado à conversa.
- O mapa será aberto por um link externo com as coordenadas partilhadas, sem recolher localização automaticamente.

## Limites e dependências
- A ligação do ChatGPT partilhada só apresentou o título; este plano usa a imagem enviada e as regras do PRD já registadas.
- Ainda falta o e-mail para ativar a primeira conta Administrador. Nenhuma conta receberá esse papel sem essa indicação.
- Encomendas e pagamentos continuam fora deste escopo; o painel não inventará dados nem permitirá que agentes os alterem.
