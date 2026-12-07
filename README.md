# NEWCLASS — protótipo modular

Este projeto separa o protótipo HTML original em arquivos por domínio, respeitando a estrutura de pastas enviada. A interface continua em HTML, CSS e JavaScript, sem framework ou dependências externas.

## Executar

Na pasta do projeto, rode `npm start` ou `python3 -m http.server 4173` e abra `http://localhost:4173`. Não abra o `index.html` via `file://`: o carregador usa arquivos JavaScript externos.

## Como o código foi dividido

- `index.html`: shell da aplicação.
- `src/app.js`: carrega os scripts de domínio em sequência e inicia a tela.
- `src/core/`: estado, dados compartilhados, UI, rotas e ícones.
- `src/login/`: dados de demonstração, lógica e tela de login em arquivos separados, além do CSS.
- `src/modules/`: comunidade, perfil, agenda, chamadas, atividades, moderação, formulários, ferramentas e salas virtuais/aulas ao vivo.
- `src/roles/`: complementos específicos para estudante, professor, instituição, responsável e administração.
- `src/shared/styles/`: tema e estilos base.

### Compatibilidade do protótipo

Os blocos JavaScript permanecem como scripts clássicos carregados sequencialmente porque o código original compartilha estado global entre telas. Isso evita reescrever os fluxos e preserva a compatibilidade. Os arquivos estão separados por área, mas ainda não foram convertidos para módulos ES independentes; essa migração exigiria substituir o estado global por imports/exports e testar cada tela.

## Limites conhecidos

O conteúdo continua sendo um protótipo com dados fictícios em memória. Login, publicação, aulas ao vivo, chamadas, relatórios e uploads não persistem em servidor. `src/core/supabase.js` é somente um ponto de extensão seguro: não há conexão Supabase configurada e nenhuma credencial privada está incluída. A transmissão de vídeo ao vivo também depende da integração futura com um provedor.

A árvore solicitada contém módulos planejados que ainda não possuem implementação no HTML-base; foram criados arquivos apenas para código existente, sem placeholders que aparentem funcionalidades prontas.
# NewClass
