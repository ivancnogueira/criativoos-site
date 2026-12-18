export type ChangelogCategory = "added" | "changed" | "fixed" | "security";

export type ChangelogFilter = "all" | ChangelogCategory;

export interface ChangelogGroup {
  type: ChangelogCategory;
  heading: string;
  items: string[];
}

export interface ChangelogRelease {
  version: string;
  anchor: string;
  date: string;
  summary: string;
  notices?: string[];
  groups: ChangelogGroup[];
}

export const CHANGELOG_CATEGORY_META: Record<
  ChangelogCategory,
  { label: string; dotClass: string; badgeClass: string }
> = {
  added: {
    label: "Novidades",
    dotClass: "bg-[#B9FC01] shadow-[0_0_10px_rgba(185,252,1,0.65)]",
    badgeClass: "border-[#B9FC01]/30 bg-[#B9FC01]/10 text-[#B9FC01]",
  },
  changed: {
    label: "Melhorias",
    dotClass: "bg-[#38BDF8] shadow-[0_0_10px_rgba(56,189,248,0.55)]",
    badgeClass: "border-sky-400/30 bg-sky-400/10 text-sky-300",
  },
  fixed: {
    label: "Correções",
    dotClass: "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]",
    badgeClass: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  },
  security: {
    label: "Segurança",
    dotClass: "bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.5)]",
    badgeClass: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  },
};

export const CRIATIVOOS_CHANGELOG_RELEASES: readonly ChangelogRelease[] = [
  {
    version: "v1.3.1",
    anchor: "v1-3-1",
    date: "2026-12-18",
    summary:
      "Hotfix v1.3.1: correcao definitiva do login Google Antigravity (CLI 1.5.29+) com fluxo oficial acp --login e campo de codigo OAuth no Desktop e VPS, alem do novo modal de Novidades em 2 colunas com palco animado de avatares rotativos.",
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "Novo modal de Novidades em 2 colunas com palco animado de avatares rotativos que conversam, reagem ao cursor e renovam o elenco automaticamente a cada nova versao.",
          "Campo integrado para colar o codigo de autorizacao ou URL completa do Google no Onboarding e na tela de Conectores (Desktop e servidores remotos VPS).",
        ],
      },
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "Fluxo de autenticacao Google do Antigravity migrado para o modo oficial acp --login, mantendo a CLI sempre atualizada e evitando abas duplicadas no navegador.",
        ],
      },
      {
        type: "fixed",
        heading: "Correcoes",
        items: [
          "Corrigida a tela preta exibida ao conectar novas contas Google Antigravity nas versoes 1.5.29 a 1.6.0 da CLI causada por ausencia de cookie CSRF na pagina local de onboarding.",
        ],
      },
    ],
  },
  {
    version: "v1.3.0",
    anchor: "v1-3-0",
    date: "2026-12-16",
    summary:
      "Marco completo v1.3.0: Hospedagem Instantanea Meta (Cloudflare R2 + Cloudinary), Social Selling Pro v2 com motor de follow-ups inteligentes, busca multi-provedor, CRM Multi-Kanban, Pool multi-numero WhatsApp/Instagram, Inbox 6 abas, retomada de turnos no Chat e distribuicao protegida em Cloudflare R2.",
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "**Ponte Meta Instantanea (Cloudflare R2 e Cloudinary):** drivers zero-deps no Cofre AES-256-GCM para publicar carrosseis e feeds em menos de 2 segundos com failover automatico e gestao de ciclo de vida.",
          "**Social Selling Pro v2 e Follow-ups Inteligentes:** especialistas SDR e Closer, Playbook com 5 presets, CRM Multi-Kanban, busca multi-provedor com rodizio, Pool multi-conta com Sticky Sender, Inbox 3 colunas / 6 abas com gravacao de audio inline, etiquetas aplicadas por IA e varredura continua de retomada.",
          "**Chat Resiliente e Acesso Antecipado:** botao Continuar trabalhando com auto-continuacao controlada (1x), colapso de conversas longas com contagem de nao-lidas em sub-threads e canal opt-in Acesso Antecipado (Beta).",
        ],
      },
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "**Composer Mais Rapido:** Tab e Shift+Tab para listas markdown sem atrapalhar comandos / e @, colagem inteligente de texto rico Word/Docs/Excel e retry curto para anexos no Windows.",
          "**Distribuicao Oficial em Cloudflare R2:** instaladores Desktop e pacote VPS agora sao servidos diretamente pelo Painel com URLs pre-assinadas e instalador VPS autenticado por chave de licenca.",
        ],
      },
      {
        type: "fixed",
        heading: "Correções",
        items: [
          "**Consistencia Comercial e Anti-Ban:** eliminada dupla inscricao entre Piloto Automatico Outbound e cadencia legada, corrigido outbound_ai no whatsapp_1to1, dedup de imagens no self_chat do WhatsApp e fallback global no motor de follow-ups inteligentes.",
        ],
      },
      {
        type: "security",
        heading: "Segurança",
        items: [
          "**Blindagem de Licenca nos Binarios:** trava de producao compilada no bundle Desktop neutraliza variaveis de teste/bypass e reforca a validacao Ed25519 nos instaladores.",
        ],
      },
    ],
  },
  {
    version: "v1.2.11",
    anchor: "v1-2-11",
    date: "2026-12-09",
    summary:
      "Correcao definitiva da finalizacao do Onboarding e das operacoes proxiadas em novos servidores locais/remotos (eliminando bloqueio HTTP 403 por vazamento do cabecalho Origin), persistencia da chave mestra do Cofre em servidores filhos e feedback visual de erro na etapa final.",
    groups: [
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "**Onboarding Mais Resiliente:** a etapa final agora exibe eventuais erros na interface (sem falhar em silencio) e isola as chamadas pos-conclusao para liberar a entrada no Estudio imediatamente.",
          "**Protecao de Chaves de Servidores no Cofre:** identificadores internos server_token_* e server_vault_key_* agora sao exibidos em modo somente leitura.",
        ],
      },
      {
        type: "fixed",
        heading: "Correções",
        items: [
          "**Finalizacao de Novos Servidores Locais e Remotos (HTTP 403):** o proxy multi-servidor agora remove os cabecalhos Origin, Referer e Sec-Fetch-* ja validados pelo servidor principal antes de encaminhar chamadas PUT/POST/DELETE ao servidor filho ou VPS.",
          "**Cofre Estavel em Servidores Filhos:** a chave mestra server_vault_key_<id> dos servidores locais passou a ser persistida no Cofre do servidor principal, evitando que segredos fiquem ilegiveis apos reiniciar.",
        ],
      },
    ],
  },
  {
    version: "v1.2.10",
    anchor: "v1-2-10",
    date: "2026-12-05",
    summary:
      "Hotfix dedicado ao ecossistema macOS com geração de binário Universal verdadeiro (Intel x64 + Apple Silicon arm64) nos instaladores .dmg/.zip e detecção correta da arquitetura darwin-x64 para runtimes locais.",
    groups: [
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "**Detecção de Runtimes para Mac Intel (darwin-x64):** resolução automática diferenciada entre processadores Intel (darwin-x64) e Apple Silicon (darwin-arm64) nos provedores e ferramentas locais.",
        ],
      },
      {
        type: "fixed",
        heading: "Correções",
        items: [
          "**Instalador macOS Universal Real (Intel x64 + Apple Silicon arm64):** adicionada a flag --universal nos scripts dist:desktop:mac e dist:mac do electron-builder, corrigindo o erro de incompatibilidade ao abrir o CriativoOS.dmg em Macs com processador Intel.",
        ],
      },
    ],
  },
  {
    version: "v1.2.9",
    anchor: "v1-2-9",
    date: "2026-12-04",
    summary:
      "Cofre (Vault) redesenhado com edicao, renomeio e exclusao de chaves por categoria, auto-update desktop NSIS 100% direto (sem pergunta de modo/pasta), logo oficial no modal/banner Novidades do CriativoOS e icones vetoriais multi-resolucao na bandeja do Windows e barra de titulo.",
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "**Edicao, Renomeio e Exclusao no Cofre (Vault):** agora e possivel renomear identificadores (mantendo o segredo AES-256-GCM preservado), atualizar tokens ou excluir qualquer chave de usuario com confirmacao segura, mantendo chaves internas de sistema (licenciamento e infraestrutura) protegidas em modo somente leitura e identificadores de integracoes travados.",
        ],
      },
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "**Novo Design da Tela do Cofre:** cabecalho limpo com botao + Nova chave e modelos rapidos, abas por categoria com contadores, busca instantanea, pilulas de escopo por agente, menu de acoes (Editar / Copiar nome / Excluir) e diagnostico visual de legibilidade.",
          "**Logo Oficial no Modal e Banner de Novidades:** substituido o icone generico de estrela pelo simbolo oficial oO do CriativoOS.",
          "**Icones HD Multi-Resolucao no Desktop e Bandeja:** barra de titulo da janela e icone da bandeja do Windows agora carregam pacotes .ico vetoriais (16px a 256px) e variantes HiDPI sem serrilhado nem pixelizacao.",
        ],
      },
      {
        type: "fixed",
        heading: "Correções",
        items: [
          "**Auto-Update Direto Sem Pergunta de Modo/Pasta:** o launcher envia /currentuser ou /allusers e o instalador NSIS aplica customInstallMode automatico em atualizacoes, abrindo direto a instalacao e relancando o app.",
        ],
      },
    ],
  },
  {
    version: "v1.2.8",
    anchor: "v1-2-8",
    date: "2026-12-04",
    summary:
      "Reposicionamento integral dos controles e overlays da tela de Fluxos Criativos para dentro do quadro do editor com quebra responsiva (flex-wrap), mantendo todos os botoes e paineis contidos na area util, alem do ajuste final do instalador NSIS desktop.",
    groups: [
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "**Editor de Fluxos Criativos Contido no Quadro:** HUD superior, barra de ferramentas inferior (+ Adicionar no), widget de Uso, busca, minimapa, zoom e drawer do inspetor agora utilizam posicionamento relativo ao container do editor com flex-wrap responsivo.",
        ],
      },
      {
        type: "fixed",
        heading: "Correções",
        items: [
          "**Fim da Sobreposicao e Truncamento em Fluxos Criativos:** removida a ancoragem fixed que fazia os controles superiores e o widget inferior invadirem o cabecalho principal, o banner de novidades e a barra lateral de Automacoes.",
          "**Instalador NSIS Windows:** ajustado o comando nativo de relancamento automatico apos atualizacao (ExecShellAsUser direto no installer.nsh).",
        ],
      },
    ],
  },
  {
    version: "v1.2.7",
    anchor: "v1-2-7",
    date: "2026-12-04",
    summary:
      "Auto-update nativo reescrito com instalador NSIS e reinicio automatico no desktop, orquestracao autonoma de agencia (conversa viva 1-para-1, Mesa Redonda e rotinas ao vivo no chat), failover multi-conta Gemini sem perda de sessao, publicacao Meta completa para Carrossel e Reels com envio previo ao Copywriter, preview blindado e cartao de resposta estilo WhatsApp.",
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "**Orquestracao Autonoma da Agencia e Rotinas Ao Vivo:** conversa viva 1-para-1 entre especialistas com revisao de Diretores, modo opcional Mesa Redonda (1 a 4 rodadas) nos canais de equipe e transmissao em tempo real das etapas das rotinas no chat com botao para interromper a execucao.",
          "**Publicacao Meta Completa com Ponte Publica:** suporte integral para Carrossel multi-lamina e Reels via Resumable Upload retornando permalink real, com validacao que separa legenda pronta do pedido original e permite gerar legenda pelo Copywriter antes da aprovacao.",
          "**Resposta Estilo WhatsApp e Conclusao Celebrativa:** cartao visual de citacao acima do compositor de mensagens, acoes funcionais no hover das mensagens do usuario (copiar, fixar, responder e ramificar), operacao assincrona em segundo plano (HTTP 202) durante publicacoes e tela celebrativa ao concluir o Assistente de Configuracao.",
        ],
      },
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "**Auto-Update Nativo Desktop (NSIS, macOS e Linux):** telemetria ao vivo com bytes baixados e velocidade em KB/s ou MB/s, botao unico para reiniciar abrindo o instalador e reabrindo o CriativoOS automaticamente, alem do modal Novidades integrado ao cabecalho.",
          "**Diretrizes dos 16 Especialistas e Workspace Seguro:** atualizacao das diretrizes em dois niveis (Diretores e Especialistas Autonomos), padronizacao das 16 habilidades com acesso seguro as Pastas Autorizadas em modo workspace e mascaramento das chaves de licenca no historico de migracao.",
          "**Propagacao no GitHub Pages e OpenCode CLI:** verificacao de blob SHA-256 para evitar reenvios duplicados ao publicar entregaveis e leitura semver estavel de versoes instaladas do OpenCode CLI.",
        ],
      },
      {
        type: "fixed",
        heading: "Correcoes",
        items: [
          "**Failover Multi-Conta Gemini e Antigravity:** alternancia imediata diante de verificacao 403, cota ou creditos esgotados (com cooldown separado para texto e imagem e payload compativel em loadCodeAssist), mantendo a sessao ACP de texto ativa quando uma ferramenta de imagem falha.",
          "**Preview Mobile Blindado no Chat e nas Rotinas:** bloqueio estrito contra arquivos Markdown na vitrine visual, isolamento do preview ao agente ativo e tratamento de imagens quebradas sem falhas visuais.",
          "**Fila FIFO, Onboarding e Ramificacoes:** prevenida dupla execucao entre chat e fila de tarefas, corrigida a exibicao do logotipo acima de 100 arquivos no workspace e isoladas ramificacoes manuais das subthreads de rotinas.",
        ],
      },
    ],
  },
  {
    version: "v1.2.6",
    anchor: "v1-2-6",
    date: "2026-12-03",
    summary:
      "Hotfix crítico de inicialização do CriativoOS Desktop (Windows, macOS e Linux): corrigida a verificação de saúde /health entre o daemon local e o launcher do Electron que causava timeout após a atualização para a v1.2.5.",
    groups: [
      {
        type: "fixed",
        heading: "Correções",
        items: [
          "**Inicialização do CriativoOS Desktop (`/health`):** corrigida a incompatibilidade entre o campo retornado por `GET /health` (`status: \"ok\"`) e a validação do `daemon-launcher` (`ok === true`), eliminando o erro de timeout ao abrir o aplicativo após a atualização da `v1.2.5`.",
        ],
      },
    ],
  },
  {
    version: "v1.2.5",
    anchor: "v1-2-5",
    date: "2026-12-03",
    summary:
      "Resiliência total do Cofre SQLite (CRV-VAULT-002) para nunca mais bloquear conversas diante de credenciais legadas, seletor nativo de pastas do sistema operacional no painel de Pastas Autorizadas, leitura paginada de PDFs extensos, exibição de cota do OpenCode nos anéis de uso, abertura automática do chat já posicionada no fim do histórico e pacote completo de endurecimento de segurança.",
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "**Seletor Nativo de Pastas do Sistema:** botão direto em **Pastas Autorizadas** para abrir a janela nativa de escolha de diretório do sistema operacional (Windows Explorer / Finder / seletor desktop), mantendo navegador local seguro como alternativa.",
          "**Cota do OpenCode e Paginação de PDFs Extensos:** exibição da cota real do OpenCode nos anéis de uso do Cockpit e leitura completa ou paginada (`startPage`/`endPage` e `offsetBytes`) para documentos PDF grandes acima de 25 páginas.",
          "**Diagnóstico Granular do Cofre:** `GET /api/vault/status` passa a detalhar separadamente cada chave armazenada com status de legibilidade (`legivel` e `chaves_ilegiveis`), facilitando suporte e auditoria local.",
        ],
      },
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "**Abertura de Conversas no Fim do Histórico:** os chats agora abrem diretamente posicionados na mensagem mais recente, preservando o estado de rolagem sem saltos visuais do topo ao final.",
        ],
      },
      {
        type: "fixed",
        heading: "Correções",
        items: [
          "**Resiliência do Cofre SQLite (`CRV-VAULT-002`):** implementado isolamento por chave (`getSecretSafe` e `tryGetSecret`) para que uma única credencial cifrada com outra chave mestra (como migração de máquina, perfil do Windows ou ambiente dev/prod) não derrube mais conversas do chat, listagem de contas nativas, servidores MCP nem provedores gratuitos como OpenCode.",
          "**Polimento de Mensagens e Leitura de PDF:** removido o ponto final duplicado nos avisos de erro do chat e corrigida a extração de texto em PDFs extensos.",
        ],
      },
      {
        type: "security",
        heading: "Segurança",
        items: [
          "**Hardening Completo do Daemon, Desktop e Infraestrutura:** validação estrita de `Origin`/CORS cross-origin, `/health` sem exposição de caminho absoluto de banco, modo fail-closed em bind remoto e RBAC, cabeçalhos anti-XSS em preview de arquivos, rate limit em rotas sensíveis de sistema/autenticação, proteção contra auto-aprovação forjada e hardening de Docker e instaladores.",
        ],
      },
    ],
  },
  {
    version: "v1.2.4",
    anchor: "v1-2-4",
    date: "2026-12-03",
    summary:
      "Modelos reais do Claude com família e versão completas e indicador Suporta imagem, descoberta universal das cotas reais (janelas de 5h e semanal) em Windows, Linux e macOS via protocolo nativo get_usage do CLI com auto-refresh OAuth, formatação legível de planos (Claude Pro, Claude Max) e detecção transparente de sessão OAuth expirada.",
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "**Cotas Reais Universais do Claude (5h e Semanal):** leitura ao vivo das janelas de consumo (5 horas, semanal e limites específicos por família quando presentes) via protocolo nativo `get_usage` do Claude CLI com auto-refresh OAuth em Windows, Linux e macOS, fallback direto para `/api/oauth/usage` e deduplicação de processos concorrentes.",
        ],
      },
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "**Modelos Reais do Claude no Seletor:** normalização completa do catálogo `initialize` e `cache/model-catalog`, exibindo família e versão completas (como `Claude Opus 5.5`, `Claude Sonnet 5.5`, `Claude Fable 5.2` e `Claude Haiku 5.5`), indicador **Suporta imagem** e níveis de esforço reais.",
          "**Planos Legíveis e Popover Limpo:** substituição de identificadores internos (`stripe_subscription`) pelos nomes legíveis da assinatura (`Claude Pro`, `Claude Max`, `Claude Team`) e remoção de cabeçalho duplicado no popover de uso do Claude.",
        ],
      },
      {
        type: "fixed",
        heading: "Correções",
        items: [
          "**Detecção Real de Sessão Expirada:** quando o OAuth da conta Claude expira (respeitando Credential Manager no Windows e Keychain no macOS), o Cockpit passa a sinalizar **Sessão expirada** com botão direto para reconectar em **Conexões**, em vez de exibir **Conectada** com anel de cota vazio.",
        ],
      },
    ],
  },
  {
    version: "v1.2.3",
    anchor: "v1-2-3",
    date: "2026-12-02",
    summary:
      "Leitura universal automática de PDFs e anexos multimodais para todos os provedores e plataformas (Windows, Linux e macOS): extração automática de texto em PDFs anexados e no contexto recente da conversa (como ao repetir tentativas), suporte a .pdf em fs_read, blocos de imagem nativos no OpenCode ACP e Claude CLI, filtragem estrita no Gemini/Antigravity contra erro 400 de imagem e aprovação persistente de pastas pelo chat via request_folder_access.",
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "**Leitura Universal de PDF no Chat e Contexto:** extração automática do texto de PDFs anexados via `unpdf` multiplataforma para **todos os modelos** (Claude, OpenCode, ChatGPT/Codex, Gemini/Antigravity e APIs), incluindo recuperação automática de PDFs enviados recentemente no histórico da conversa.",
          "**Leitura de PDF em Pastas Autorizadas (`fs_read`):** `fs_read` passa a decodificar e retornar texto de arquivos `.pdf` dentro de pastas autorizadas sem rejeição de arquivo binário.",
          "**Aprovação Real de Pastas pelo Chat (`request_folder_access`):** nova ferramenta interativa que exibe cartão de confirmação com caminho e permissão (`read` ou `read_write`), grava em **Pastas Autorizadas**, invalida caches de sessão e libera `fs_list` e `fs_read` imediatamente no mesmo turno.",
        ],
      },
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "**Imagens Multimodais no OpenCode ACP e Claude CLI:** envio nativo de imagens anexadas como blocos `{ type: \"image\" }` no OpenCode ACP (com retry text-only automático para modelos sem visão) e liberação segura somente leitura (`--tools Read` e `--add-dir recursos`) no Claude CLI apenas quando há anexos no turno.",
          "**Caminhos Completos e Visão Limpa de Anexos:** os turnos passam o caminho absoluto dos anexos e restringem referências visuais estritamente a imagens raster (`.png`, `.jpg`, `.jpeg`, `.webp`, `.gif`).",
        ],
      },
      {
        type: "fixed",
        heading: "Correções",
        items: [
          "**Correção de Erro 400 (`Unable to process input image`) no Gemini / Antigravity:** bloqueado o vazamento de arquivos `.pdf` em `selectBalancedVisualAssets`, `agent-reply-visual-intent`, `codeassist-executor` e `antigravity-acp-connection`.",
          "**Aprovação de Pasta no Assistente de Configuração:** corrigida a desconexão onde aprovar via `ask_ui` não persistia a pasta no agente nem habilitava leitura na sessão ativa.",
        ],
      },
    ],
  },
  {
    version: "v1.2.2",
    anchor: "v1-2-2",
    date: "2026-12-02",
    summary:
      "Hotfix de performance do Cofre e novas melhorias de produtividade no Cockpit: cache seguro em memória no Vault AES-256-GCM eliminando travamentos de CPU e timeouts da v1.2.1, prévia nativa inline de arquivos PDF no chat, caixa de digitação expansível, extração direta de Design System com `extract_design`, reuso inteligente de abas, abertura automática de entregáveis publicados no GitHub Pages, recuperação automática de respostas vazias no Antigravity ACP e correção de streaming na janela destacada do navegador.",
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "**Prévia Nativa de PDF no Chat:** visualize arquivos PDF diretamente no painel lateral de prévia via iframe inline com barra rápida para recarregar, abrir em nova aba ou baixar, servidos com `Content-Disposition: inline`.",
          "**Abertura Automática no GitHub Pages:** ao concluir `publish_deliverable` com publicação em GitHub Pages, o navegador integrado abre automaticamente a URL pública do entregável para conferência imediata.",
          "**Extração de Design System (`extract_design`):** nova ação nativa em `criativo_browser` para capturar paleta de cores, variáveis CSS, tipografia e estilo visual de páginas web em uma única chamada estruturada.",
        ],
      },
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "**Caixa de Digitação Expansível no Chat:** barra de mensagem redesenhada com crescimento automático entre `44px` e `260px` conforme múltiplas linhas são digitadas, mantendo os controles organizados na base.",
          "**Reuso Inteligente de Abas no Navegador:** comandos `open` para endereços equivalentes reutilizam a aba já aberta em vez de duplicar abas da mesma página.",
        ],
      },
      {
        type: "fixed",
        heading: "Correções",
        items: [
          "**Eliminação de Travamentos e Timeouts da v1.2.1:** cache limitado em memória no `VaultService`, otimização na validação de upgrades de licença e estabilização de callbacks em `useLicenseAutoSync`, encerrando os bloqueios de CPU, timeouts de 15s e falhas de RPC `initialize`.",
          "**Janela Destacada do Navegador Integrado (`?detachedBrowser=1`):** corrigida a ausência de conexão WebSocket (`ws.connect()`), exibindo os quadros ao vivo imediatamente e ressincronizando as abas após reconexão.",
          "**Recuperação Automática no Antigravity ACP:** quando uma sessão conclui chamadas de ferramentas mas retorna resposta textual vazia, o executor solicita automaticamente uma síntese final.",
        ],
      },
    ],
  },
  {
    version: "v1.2.1",
    anchor: "v1-2-1",
    date: "2026-12-01",
    summary:
      "Licenciamento Dinâmico e Upgrades Automáticos: suporte completo a planos customizados e intermediários, rotação automática de chave e prefixo na migração de planos com aliases transparentes, add-ons cumulativos de servidores extras (+1/+2/+3) e limites personalizados, cota unificada de servidores próprios (locais + VPS), sincronização inteligente (polling a cada 5 minutos, revalidação ao focar a aba, checagem silenciosa ao atingir o limite e propagação entre peers) e downgrade não-destrutivo com pausa/retomada inline.",
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "**Licenciamento Dinâmico e Planos Customizados:** criação de planos intermediários e personalizados com limites sob medida de servidores/marcas e exibição automática de `plan_label` em todo o ecossistema.",
          "**Migração Automática com Rotação de Chave e Aliases:** upgrades e downgrades entre planos passam a atualizar o prefixo da licença automaticamente mantendo as chaves anteriores aceitas de forma transparente em ativação, heartbeat, claims e relay (com opção manual de preservar a chave quando desejado).",
          "**Add-ons Cumulativos de Servidores Extras (+1 / +2 / +3):** liberação rápida de servidores adicionais e limites customizados por licença diretamente no Painel Administrativo ou por regras de webhook com cálculo de reembolso granular.",
          "**Downgrade Não-Destrutivo com Pausar e Retomar Inline:** ao reduzir o limite de um plano, os servidores excedentes são preservados com segurança em disco, sinalizados por banner orientativo no Cockpit e gerenciáveis inline pelo seletor de servidores.",
          "**Sincronização Inteligente e Propagação entre Peers:** atualização automática de licença a cada 5 minutos, revalidação ao retornar o foco para a aba do Cockpit, sync silencioso ao abrir modais bloqueados por cota e propagação automática entre instâncias.",
        ],
      },
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "**Cota Unificada de Servidores Próprios:** contagem unificada de servidores locais e VPS ativos pertencentes à licença (desconsiderando servidores pausados e de equipe) validada contra o certificado Ed25519.",
          "**Transparência em Configurações e Modais:** a aba Configurações -> Licença, o Workspace Rail e os modais de Novo Servidor Local / Conectar VPS exibem o breakdown base + extras, contagem de pausados e avisos claros de migração.",
        ],
      },
      {
        type: "fixed",
        heading: "Correções",
        items: [
          "Eliminada a necessidade de desativar e reativar manualmente a licença no Cockpit após upgrades de plano ou contratação de servidores extras.",
          "Corrigidos bloqueios desatualizados ao abrir os modais de criação de servidor local ou conexão VPS logo após a liberação de nova cota no Painel.",
        ],
      },
    ],
  },
  {
    version: "v1.2.0",
    anchor: "v1-2-0",
    date: "2026-11-30",
    summary:
      "Lançamento oficial dos Fluxos Instagram Pro (fora do BETA): Central 'Minhas Automações' com Pastas, Lixeira, 5 Templates em 1 clique e miniaturas reais dos Posts/Reels da Meta API; Construtor Híbrido Split-Screen com Mockup Interativo de iPhone ao vivo e Canvas Visual em Grafo sem perda de dados; novos gatilhos para Stories, Palavra-chave na DM e Resposta Padrão com cooldown; Follow-Gate, coleta CRM, moderação automática de spam, tracking seguro de CTR (Zero-IP), entregáveis PDF A4 via GitHub Pages Whitelist, paginação real de logs e Relay SSE escalável em tempo real.",
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "**Central 'Minhas Automações' completa (fora do BETA):** interface full-width em Dual-Theme Claro e Escuro com busca, filtros por gatilho e estado (`LIVE`/`PAUSADA`/`RASCUNHO`), alternância Lista/Grade, Pastas, Lixeira com restauração/purga, duplicação, métricas reais (Execuções, Abertura 24h e CTR) e 5 templates prontos em 1 clique.",
          "**Catálogo real de Posts e Reels da Meta API:** carregamento direto de publicações, Reels, legendas, miniaturas e avatar do perfil (compatível com Instagram Login e Facebook Page) via proxy seguro anti-CORS/anti-SSRF e painel de Saúde Meta com botão **Sincronizar Comentários Agora**.",
          "**Construtor Guiado Split-Screen + Preview de iPhone ao vivo:** editor dedicado com seletor visual de publicações, chips de palavras-chave, respostas públicas rotativas, Follow-Gate (*Seguir antes de receber o link*), captura de e-mail/WhatsApp no CRM, modal **Adicionar um link** (até 3 botões) e mockup interativo de iPhone alternando `Publicação`, `Comentários` e `DM`.",
          "**Construtor Visual em Grafo (Canvas Híbrido Lossless):** edição em canvas com pan/zoom, arrastar nós, auto-layout **Organizar (Tidy)**, conexões por botão, inspetor completo de 9 blocos (incluindo ramificação `branch_buttons`), validador pré-ativação dos limites da Meta e botão **Simular (Dry-Run)** direto na barra superior.",
          "**Novos gatilhos de Stories, DM Keyword e Resposta Padrão:** automações para Respostas e Menções em Stories (`story_reply` / `story_mention`), palavras-chave diretas na DM (`dm_keyword`) e Resposta Padrão (`default_reply` na aba Básico) com cooldown anti-spam por contato.",
          "**Moderação automática de comentários e Tracking Seguro CTR:** ocultação automática (`hide=true`, fail-open) de comentários com links, telefones, palavras proibidas ou após responder (inclusive spam sem match de palavra-chave), rastreamento de cliques/CTR via `/api/instagram/t/:token` (Zero-IP, anti-open-redirect) e cancelamento automático de follow-ups quando o seguidor clica ou responde.",
          "**Entregáveis Públicos em PDF A4 via GitHub Pages Whitelist:** gere PDFs A4 nativos e páginas web públicas direto pelo Diretor de Entregáveis com publicação restrita a repositórios autorizados em **Apps -> GitHub**, verificação híbrida de propagação e vínculo em 1 clique nos botões da DM.",
        ],
      },
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "**Conexão Meta simplificada e Relay SSE escalável:** tela redesenhada em 2 modos principais (PC e VPS) com Relay SSE em tempo real (`<1s`), reconexão com backoff exponencial + jitter (10s a 5min), opção de fallback automático para Modo 1 após 60s offline e Modo 3 disponível em *Opções avançadas*.",
          "**Métricas SQL reais e logs paginados no servidor:** contadores de DMs enviadas agora isolam exclusivamente envios reais da Meta (`private_reply` + `dm_24h`), acompanhados de filtros por categoria e paginação server-side (25/50/100/200 itens por página).",
          "**Atualização reativa em tempo real e handoff para Criativos IA:** a central de Fluxos Instagram escuta eventos WebSocket (`comment_dm:updated`) com debounce e o bloco `handoff_agent` aciona o executor real de Criativos dentro da janela oficial de 24h.",
        ],
      },
      {
        type: "fixed",
        heading: "Correções",
        items: [
          "Blindagem anti-duplicação em DMs cobrindo eventos concorrentes (`standby` + `messaging` + poller), deduplicação por `messageId`, mutex por contato, debounce de re-clique, supressão de texto espelho de botão e persistência real de `ig_user_id` após divergência de IGSID entre comentário e Direct.",
          "Corrigidos o bug SQL de polling em `MetaCommentPollingWorker`, a normalização unificada de `conta_id` em regras/configurações/analytics, o pause em `waiting_input` para botões `postback` de `send_message` e o Simulador Dry-Run para todos os 5 tipos de gatilho.",
          "Eliminados disparos indevidos de OAuth no navegador para servidores configurados com PAT/API Key e adicionado auto-bootstrap automático ao publicar no GitHub Pages em repositórios recém-criados.",
        ],
      },
    ],
  },
  {
    version: "v1.1.9",
    anchor: "v1-1-9",
    date: "2026-11-29",
    summary:
      "Modo Claro real completo com alternância circular animada no cabeçalho e janela Desktop nativa sincronizada, logos locais reais para os 266 aplicativos da Loja (incluindo CoinMarketCap, Datadog EU, HubSpot e Mem0), conexão em 1 clique para servidores MCP públicos, síntese de voz real com Fish Audio e validação de API ElevenLabs, suporte OAuth 2.1 CIMD + Relay e Client ID customizável, aba Habilidades redesenhada e unificada em 3 colunas com descoberta sob demanda (list_skills), modelos de Criativos integrados ao Criador de Criativos com exportação JSON, páginas em largura total e tooltips globais arredondados.",
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "**Modo Claro real em todo o aplicativo:** alternador circular animado no cabeçalho (AnimatedThemeToggler) alterna entre os temas Claro, Carbon Dark e Alto Contraste com transição fluida, persistência imediata e sincronização na barra nativa do aplicativo Desktop.",
          "**266 logos reais locais na Loja:** logotipos oficiais armazenados diretamente no aplicativo para carregamento instantâneo e offline, servidos com contraste equilibrado em tema claro e escuro (incluindo suporte MIME dedicado para `.ico`).",
          "**Quatro novos conectores e conexão pública em 1 clique:** adicionados `CoinMarketCap`, `Datadog EU`, `HubSpot` e `Mem0`, além de fluxo direto sem credenciais (`none`) para os 14 servidores HTTP públicos que não exigem login.",
          "**Voz real e validação na Loja:** síntese de voz MP3 operacional com **Fish Audio** e validação real de chave de API para **Fish Audio** e **ElevenLabs** antes de salvar no Cofre.",
          "**OAuth 2.1 CIMD, Relay e callback resiliente:** suporte a Client ID Metadata Document, variáveis configuráveis de relay, campo opcional de Client ID próprio no detalhe do app e isenção controlada da rota de callback preservando validação PKCE de `state`.",
          "**Descoberta sob demanda de habilidades (`list_skills`):** os Criativos agora consultam habilidades instaladas pelo `tool_search` somente quando necessário (`readOnlyHint: true`), mantendo o orçamento enxuto de contexto e respeitando o licenciamento dos pacotes modulares.",
          "**Tooltips arredondados globais e popover de Criativos:** camada global de tooltips no estilo do card de Uso e Cotas, além de popover animado no rodapé das habilidades listando todos os Criativos vinculados.",
        ],
      },
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "**Aba Habilidades unificada e redesenhada em Catálogo:** grade full-width em 3 colunas (4 colunas em telas ultrawide), cartões editoriais em 3 zonas com ícones por categoria, chips de filtro rápido, Pacotes Modulares e modal completo de inspeção do `SKILL.md` (com remoção definitiva da aba duplicada em Integrações).",
          "**Unificação no Criador de Criativos:** modelos prontos, filtros e importação via GitHub agora moram dentro de `+ Novo Criativo -> Formulário Manual` com duplicação em 1 clique e exportação direta de arquivo `.criativo.json`, deixando a Loja focada em **Apps** e **Habilidades**.",
          "**Páginas em largura total e destaque de seleção:** Biblioteca, Fila, Uso, Integrações, Galeria de Métricas, Comentário -> Direct, Configurações e Automações padronizadas em largura completa (`w-full`) com indicador visual nítido nas barras laterais.",
          "**Comandos de sessão em canais e fluxos de conector:** comandos `/compact`, `/compactar` e `/novo` disponíveis no menu `/` também dentro de canais em equipe (distinguindo compactação de nova conversa), **GitHub** priorizando Token Pessoal e aviso explícito de compatibilidade para aplicativos exclusivos do macOS.",
        ],
      },
      {
        type: "fixed",
        heading: "Correções",
        items: [
          "Autenticação corrigida para **Omnisend**, **HighLevel** e **Tessie**, que utilizam fluxo primário por chave de API.",
          "Seletor de aparência nas Configurações agora aplica e salva o tema escolhido em toda a interface e janela Desktop, em vez de afetar apenas o editor de Fluxos.",
          "Contagem de Criativos vinculados e avatares nas habilidades agora ignora assistentes internos ocultos e canonicaliza vínculos por `agente_id` (com fallback seguro por nome), mantendo cartão e popover 100% consistentes.",
          "Ajustado o contraste de avisos do banner de novidades no tema claro com tokens semânticos nativos.",
        ],
      },
    ],
  },
  {
    version: "v1.1.8",
    anchor: "v1-1-8",
    date: "2026-11-29",
    summary:
      "Runtimes autônomos completos para Codex (pacote completo preservando codex-code-mode-host.exe para despacho MCP em modo ação e auto-reparo automático) e Claude Code 100% standalone sem exigir Node ou npm, operação segura em Pasta Autorizada para todas as plataformas (5 primitivas condicionais fs_list, fs_read, fs_mkdir, fs_move e fs_delete com anti-symlink e confirmação humana + paridade nativa no Codex, Claude Code e OpenCode/Antigravity ACP), leitura de vídeos locais e links internos /api/arquivos/raw no read_video com trava anti-SSRF intacta, busca de ferramentas aprimorada no tool_search (Catalogo:, BM25 lexical e sinônimos PT/EN) e miniaturas com frame real dos vídeos MP4 na Biblioteca e Galeria.",
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "**Claude Code 100% standalone sem Node/npm:** instalador direto do pacote oficial por plataforma com validação criptográfica (SHA-512/SHA-1) e detecção direta em `node_modules` quando `.bin` estiver ausente.",
          "**Ferramentas seguras de sistema de arquivos (`fs_list`, `fs_read`, `fs_mkdir`, `fs_move`, `fs_delete`):** expostas condicionalmente apenas para agentes com **Pasta Autorizada** ou acesso ampliado (`0` bytes extras no catálogo padrão), com proteção anti-symlink via `realpathSync`, movimento entre volumes (`EXDEV`) e confirmação humana obrigatória antes de exclusões.",
          "**Paridade nativa de Pastas Autorizadas em todas as CLIs:** Codex (`workspace-write` + `writable_roots` e aprovação granular), Claude Code (`--add-dir` e `--tools`/`--allowedTools` filtrados por leitura ou escrita) e OpenCode/Antigravity ACP (`additionalDirectories` e validação granular em `session/request_permission`).",
          "**`tool_search` inteligente (`Catalogo:` + BM25 + sinônimos PT/EN):** índice compacto diretamente na descrição da busca com pontuação BM25 lexical e expansão bidirecional de termos em português e inglês sem estourar o orçamento de contexto.",
          "**Miniaturas reais para vídeos MP4:** exibição do primeiro frame real dos vídeos na lista lateral da **Biblioteca** e na galeria **Arquivos, ImagePaths & Entregáveis** usando streaming por faixa (`HTTP 206`) com selo discreto de reprodução.",
        ],
      },
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "Pré-instalação e auto-reparo sequencial silencioso em segundo plano no boot para os runtimes **OpenCode**, **Antigravity**, **Codex** e **Claude** sem bloquear a abertura do Cockpit Web nem exibir janelas no Windows.",
          "Compactação automática de subdescrições de ferramentas extensas (`criativo_browser`) no catálogo MCP padrão para liberar folga no orçamento de contexto (`check:context-budget`).",
          "Injeção explícita das **Pastas Autorizadas** e permissões (`somente leitura` vs `leitura e escrita`) também no contexto completo de turno e no executor de rotinas/fila em segundo plano.",
        ],
      },
      {
        type: "fixed",
        heading: "Correções",
        items: [
          "Pacote standalone completo do **Codex CLI** (`codex-package` preservando `codex-code-mode-host.exe`, `rg.exe` e recursos irmãos no Windows) com auto-reparo automático de instalações parciais, mantendo `code_mode_host` ativo em turnos de ação para ferramentas MCP dos modelos GPT e desligado em respostas leves.",
          "Suporte no `read_video` para caminhos locais autorizados, URLs `file://` e rotas internas `/api/arquivos/raw?path=`, mantendo a proteção anti-SSRF intacta para endereços externos e rotas loopback arbitrárias.",
          "Remoção de referências a ferramentas inexistentes (`ler_arquivo`, `listar_arquivos`) do núcleo de instruções do roteador lazy.",
        ],
      },
    ],
  },
  {
    version: "v1.1.7",
    anchor: "v1-1-7",
    date: "2026-11-28",
    summary:
      "Novos agentes Criador de Criativos & Equipes (arquiteto_criativos na tela + Novo Criativo) e Produtor de Cenas IA (produtor_cenas_ia com catálogo de 39 técnicas cinematográficas para Gemini API e Google Flow), correção definitiva do reinício automático do atualizador no Windows, geração direta de vídeos OmniFlash (`steps[].content[].uri`) sem timeout falso, prévia animada de geração de vídeo, diagnóstico explícito de falhas em ferramentas, ativação automática do navegador no Google Flow, fim dos falsos positivos de reCAPTCHA invisível, destravamento da preparação de contexto, isolamento do indicador de execução por conversa, botão Encerrar na Fila, `thoughtSignature` na Gemini API e tela de Atualizações no estilo do site.",
    notices: [
      "Quem estiver em versões até a **v1.1.6** deve baixar e rodar o instalador da **v1.1.7** uma última vez para substituir o lançador antigo de atualização no Windows; a partir dela, o botão **Reiniciar para atualizar** passa a reabrir o aplicativo automaticamente.",
    ],
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "**Criador de Criativos & Equipes (`arquiteto_criativos`):** novo fluxo padrão **Criar com IA** em **+ Novo Criativo** (com aba **Formulário Manual** preservada) para montar desde um Criativo especialista até equipes completas com pasta na sidebar, habilidades, rotinas e canal compartilhado, com trava anti-escalonamento e confirmação humana para exclusões.",
          "**Produtor de Cenas IA (`produtor_cenas_ia`):** novo especialista do Estúdio de Vídeo com catálogo nativo de 39 técnicas cinematográficas (`list_video_techniques`), geração via Gemini API (`generate_video`) e Google Flow (`criativo_browser`), continuidade por último frame e handoff estruturado com roteiristas e `editor_video`.",
          "Tela de Atualizações redesenhada no estilo do Changelog oficial com filtros (**Tudo**, **Novidades**, **Melhorias**, **Correções**), busca rápida e destaque de versão ativa.",
          "Botão **Encerrar** na listagem e no painel lateral de **Sub-tarefas Paralelas & Fila** para descartar tarefas presas ou em erro com atualização imediata no topo.",
          "Card animado de prévia em tempo real durante a geração de vídeos no chat (`generate_video`, Remotion e FFmpeg) com formato (`9:16`, `16:9`, `1:1`) e etapa atual.",
          "Preview renderizado nativo para arquivos `.html` no Painel de Prévia (alternância **Prévia | Código** com recarregamento) e lista compacta expansível para etapas de ferramentas ao vivo.",
        ],
      },
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "Setup de turno protegido por timeouts defensivos de 4s nas consultas de provedores/MCP e prioridade da conta Google/Antigravity conectada para modelos próprios.",
          "Chamadas HTTP do chat sem teto artificial de 180s com `AbortController` individual por conversa, cancelamento de jobs em segundo plano no **Interromper turno** e exibição explícita do erro diretamente abaixo das etapas de ferramenta.",
          "Migração dos fluxos de transcrição de áudio/vídeo (`video_transcribe_words`) e fallbacks internos de `gemini-2.5-*` para `gemini-3.8-flash` e `gemini-3-pro-image`, navegador integrado mais responsivo (~20 FPS) e streaming HTTP `206 Partial Content` (`Range`) para carregar vídeos MP4 instantaneamente no chat.",
          "Diretor & Editor de Vídeo reforçado com direção cinematográfica em 3 atos, continuidade pelo último frame e transições/pan suaves nas composições Remotion.",
        ],
      },
      {
        type: "fixed",
        heading: "Correções",
        items: [
          "Detector anti-CAPTCHA atualizado para ignorar `reCAPTCHA Enterprise` invisível/oculto e pausar apenas quando um desafio visual real aparece na tela.",
          "Auto-updater Windows corrigido via lançador invisível desacoplado (`wscript.exe` / fallback `cmd`) que sobrevive ao fechamento do app, aplica o instalador e reabre automaticamente.",
          "Isolamento do estado de envio por chat (evitando que todos os agentes exibam **Executando...**), interrupção instantânea no botão **Interromper turno** e preservação de `thoughtSignature` em tool calls do `GeminiProvider`.",
          "Parser, polling e imagens de referência do `generate_video` (`gemini-omni-1.2-flash`) corrigidos para extrair `steps[].content[].uri` e enviar imagens no formato multimodal `input[]`, eliminando o falso timeout de 5 minutos e o erro `Unknown parameter 'image_inputs'`.",
          "Ativação automática do navegador integrado (`criativo_browser`) em pedidos de Google Flow, suporte completo a envio de arquivos via `FileChooser` CDP, proteção `keepAliveTimeout` (`120s`) na ponte MCP contra quedas `Transport send error` e tela cheia de vídeos desbloqueada no App Desktop.",
        ],
      },
    ],
  },
  {
    version: "v1.1.6",
    anchor: "v1-1-6",
    date: "2026-11-28",
    summary:
      "Correção de schema aberto no conector MCP tool_call (desbloqueando OmniFlash generate_video, Remotion, FFmpeg e ferramentas lazy no Antigravity) e exposição direta de generate_video para o Diretor & Editor de Vídeo.",
    notices: [
      "A atualização **v1.1.6** elimina a rejeição de parâmetros dinâmicos em chamadas lazy MCP (`additional properties ... not allowed`) e coloca o motor de vídeo OmniFlash disponível diretamente para o agente especialista.",
    ],
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "Exposição direta (eager) da ferramenta generate_video para o Diretor & Editor de Vídeo no servidor MCP criativo_studio, mantendo o catálogo enxuto dentro do teto de 15 ferramentas.",
          "Suporte a arguments_json (objeto serializado em texto) em tool_call e no LazyToolRouter como alternativa segura para provedores e pontes MCP.",
        ],
      },
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "Formatação aberta automática para objetos aninhados sem propriedades declaradas no MCP tools/list (additionalProperties: true sem properties: {}) e fallback { type: \"object\" } no sanitizador Gemini.",
        ],
      },
      {
        type: "fixed",
        heading: "Correções",
        items: [
          "Desbloqueio imediato de generate_video (OmniFlash), exec_remotion_render, exec_ffmpeg_edit, read_image e list_library_folders via tool_call no Antigravity, corrigindo o erro de validação de schema em arguments.",
        ],
      },
    ],
  },
  {
    version: "v1.1.5",
    anchor: "v1-1-5",
    date: "2026-11-28",
    summary:
      "Envio progressivo em tempo real de cada fala intermediária no chat, remoção do limite de caracteres por mensagem com contexto de até 1 milhão de tokens, captura automática de imagens geradas pelo Antigravity para Biblioteca, anexos visuais nativos no Codex e preservação exata de arquivos selecionados.",
    notices: [
      "A atualização **v1.1.5** aproxima a fluidez da conversa em tempo real durante execuções multi-etapa e elimina cortes prematuros de histórico em briefings longos.",
    ],
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "Envio progressivo das falas intermediárias no chat: textos produzidos pelo agente antes ou entre chamadas de ferramentas já aparecem e são salvos no chat antes do término do turno, mantendo o painel de ferramentas em andamento logo abaixo e sem duplicar na resposta final.",
          "Streaming ao vivo (onDelta) conectado ao ChatGPT/Codex App Server com envio nativo de anexos visuais em blocos localImage (e fallback automático).",
          "Captura automática com deduplicação SHA-1 para imagens salvas pelo Antigravity em pastas internas (dados/.light-cwd, agent-sandbox ou antigravity-acp/brain), movendo-as para saidas/artes/ e registrando na Biblioteca.",
        ],
      },
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "Remoção do truncamento artificial por mensagem no modo de ação (historyMaxChars: 0, historyLimit: 20) e orçamentos de janela atualizados para até 1 milhão de tokens, com preservação início + fim (head + tail) em turnos leves.",
          "Exibição detalhada de chamadas via roteador lazy no Codex (tool_call:<ferramenta>) e regra de parada imediata em erros de conta, verificação (HTTP 403), cota (HTTP 429) ou chave ausente.",
        ],
      },
      {
        type: "fixed",
        heading: "Correções",
        items: [
          "Preservação exata dos arquivos escolhidos via attach_files_to_response no CriativoStudioMcpBridge (impedindo a exibição de tentativas descartadas ou duplicadas no chat) e correção da rota fallback /api/arquivos/raw?path=.",
          "Retomadas visuais curtas como 'tente novamente' e 'novamente' deixam de cair em modo leve no Antigravity e mantêm o MCP ativo com bloqueio do subagente nativo image-generator.",
        ],
      },
    ],
  },
  {
    version: "v1.1.4",
    anchor: "v1-1-4",
    date: "2026-11-28",
    summary:
      "Desbloqueio completo do GPT/Codex com auto-aprovação segura para geração visual, OpenCode isolado em sandbox XDG, failover multi-conta Google contra Verification Required (HTTP 403), esforços dinâmicos reais incluindo Extra Alto (-xhigh), colagem de imagens Ctrl+V e correção dos previews multi-servidor.",
    notices: [
      "A atualização **v1.1.4** consolida todas as correções de compatibilidade entre provedores (GPT/Codex, OpenCode, Gemini/Antigravity), estabilidade do pool de contas e melhorias diretas de usabilidade no chat.",
    ],
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "**Esforços Dinâmicos por Modelo (incluindo Extra Alto):** o seletor de modelos passa a puxar e exibir apenas os esforços realmente suportados pelo modelo escolhido (inclusive `-xhigh` / **Extra Alto**), preservando o nível configurado pelo usuário mesmo em turnos leves.",
          "**Colagem de Imagens via Ctrl+V no Chat:** cole capturas de tela ou imagens da área de transferência diretamente na caixa de mensagem com upload instantâneo e miniatura pronta para envio.",
          "**Comando `/compact` no Composer:** disponível diretamente no autocomplete `/` e no envio rápido para compactar/reiniciar o contexto mantendo todo o histórico visual intacto.",
        ],
      },
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "**OpenCode 100% Isolado em Sandbox XDG:** criação de diretório dedicado dentro do workspace (`dados/opencode/`) evitando herança de MCPs globais externos da máquina e negando ferramentas ociosas em turnos leves.",
          "**Antigravity Leve & Prioridade de Geração Nativa:** turnos leves desativam 42 ferramentas internas e priorizam Code Assist REST quando compatível; `generate_image` prioriza a conta conectada antes de acionar API Keys pagas e pula pré-geração duplicada quando o modelo já utiliza MCP nativo.",
          "**Cotas Instantâneas & Previews Multi-Servidor:** janelas de cota hidratam imediatamente a partir do cache ao abrir os anéis laterais e todos os previews da Biblioteca, composer, Workflows e Social Studio roteiam corretamente pelo servidor ativo.",
        ],
      },
      {
        type: "fixed",
        heading: "Correções",
        items: [
          "**Desbloqueio Total GPT/Codex e Criação Visual:** envio de `capabilities: { experimentalApi: true }` em `initialize` (fim do erro `thread/start.dynamicTools`), política `on-request` com annotations MCP seguras e auto-aprovação restrita às ferramentas do estúdio (`generate_image`), mantendo execução arbitrária de shell bloqueada.",
          "**Failover Multi-Conta Google para `HTTP 403 / Verification Required`:** detecção automática de conta com verificação exigida, cooldown temporário de 15 minutos e troca transparente para outra conta saudável no pool.",
          "**Fila FIFO Limpa Após Erros & Fim de Bolhas Vazias:** tarefas iniciadas no chat saem automaticamente de `pendente` quando o turno falha ou é cancelado, e separadores Markdown `---` deixam de criar bolhas vazias abaixo de tabelas.",
        ],
      },
    ],
  },
  {
    version: "v1.1.3",
    anchor: "v1-1-3",
    date: "2026-11-28",
    summary:
      "Motor Universal Multiplataforma para respostas instantaneas e ultra-economicas em todos os provedores, eliminacao definitiva do Windows Terminal no Codex/Claude e correcao integral do auto-update 'Atualizar e reiniciar' no Windows.",
    notices: [
      "A atualizacao **v1.1.3** unifica a reducao de tokens em conversas simples para ChatGPT/Codex, Claude, Gemini/Antigravity, OpenCode, API Direta e Ollama, alem de corrigir a instalacao automatica silenciosa no Windows.",
    ],
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "**Motor Universal Multiplataforma:** novo motor centralizado de politica de turno aplica historico curto, esforco baixo, diretorio isolado e bloqueio de ferramentas/MCPs ociosos em modo leve de forma uniforme para todos os provedores (Codex/ChatGPT, Claude CLI, Antigravity/Gemini, OpenCode, APIs diretas e modelos locais).",
        ],
      },
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "**Turnos Leves Ainda Mais Enxutos e Rapidos:** Codex App Server com instruções base compactas e recursos internos pesados desativados, Claude CLI com isolamento de fontes externas e esforco `low` (com compatibilidade automatica), e remoção de diretrizes extensas desnecessarias em OpenCode, Antigravity e Ollama.",
          "**Auto-Update em Streaming & Cache SHA-256:** download do instalador com barra de progresso real e reaproveitamento instantaneo quando o pacote integro ja estiver validado em disco.",
        ],
      },
      {
        type: "fixed",
        heading: "Correções",
        items: [
          "**Zero Windows Terminal em Turnos Codex/Claude:** desempacotamento direto dos binarios nativos reais (`vendor/<arch>/bin/codex.exe` e `@anthropic-ai/claude-code-<plat>`), evitando que o wrapper JavaScript abra janelas pretas de terminal ou dispare re-downloads no boot.",
          "**Correcao do 'Atualizar e reiniciar' no Windows:** encerramento completo de processos filhos na pasta de instalacao antes do NSIS silencioso (`/S /currentuser --updated`), log dedicado, retry automatico e reabertura confiavel na versao nova.",
          "**Limpeza das Etapas no Chat:** removida a exibicao indevida da etapa interna `[userMessage]` na lista de ferramentas do Codex App Server.",
        ],
      },
    ],
  },
  {
    version: "v1.1.2",
    anchor: "v1-1-2",
    date: "2026-11-28",
    summary:
      "Execucao Enxuta Cross-Platform, Lazy MCP Universal, fim definitivo das janelas pretas CMD no Windows, resiliencia anti-sumico de agentes/provedores na interface e sessoes quentes persistentes para ChatGPT/Codex, Claude, OpenCode e Antigravity.",
    notices: [
      "A atualizacao **v1.1.2** otimiza drasticamente o tempo de resposta e o consumo de tokens em saudações e conversas continuas em todos os provedores suportados.",
    ],
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "**Motor Persistente Codex App Server:** ChatGPT/Codex CLI agora executa em servidor JSON-RPC persistente (`codex app-server --listen stdio://`) com reuso de thread, streaming em tempo real, compactacao nativa (`thread/compact/start`) e fallback automatico para `codex exec`.",
          "**Sessoes Persistentes Multi-Provedor:** Claude CLI (`ENABLE_TOOL_SEARCH=true`, `--strict-mcp-config`, `--disallowedTools` e `--resume` com recuperacao automatica), OpenCode ACP e Antigravity ACP passam a reutilizar sessoes aquecidas por conversa e configuracao ativa.",
          "**Lazy MCP Universal & Handoff 32k:** ferramentas especializadas agora sao descobertas sob demanda via `tool_search` (ja entregando schemas e guias), `tool_describe` e `tool_call`, com compactacao real (`/compact`) limitada a pacote deterministico de 32.000 caracteres.",
        ],
      },
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "**Turnos Leves Ultra-Enxutos:** saudacoes e conversas simples (como `'oi'`) nao injetam dezenas de schemas MCP, arquivos extensos de marca ou regras visuais desnecessarias, derrubando a latencia e evitando geracao involuntaria de imagens.",
        ],
      },
      {
        type: "fixed",
        heading: "Correções",
        items: [
          "**Silencio Total no Windows (Zero CMD Popups):** resolucao direta de binarios nativos `.exe` (sem wrappers intermediarios), migracao automatica de runtimes `npm` legados para standalone e `windowsHide: true` absoluto inclusive em fluxos OAuth e ACP.",
          "**Fim do Sumico de Agentes e Provedores na Interface:** snapshot `stale-while-revalidate` em SQLite com timeout de 4s por sonda, fallback local sem rede quando APIs externas oscilam, protecao de hidratacao no frontend e isolamento Crashpad/Watchdog no daemon Desktop.",
        ],
      },
    ],
  },
  {
    version: "v1.1.1",
    anchor: "v1-1-1",
    date: "2026-11-27",
    summary:
      "Correcao definitiva do loop de inicializacao e splash, execucao 100% silenciosa no Windows sem janelas CMD e chegada dos Fluxos Instagram [BETA] com Automacao Comentario para Direct multi-etapa na janela de 24h.",
    notices: [
      "Os instaladores da versao **v1.1.1** para Windows, macOS e Linux ja estao publicados e prontos para atualizacao automatica ou download direto.",
    ],
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "**Automacao Comentario para Direct [BETA]:** novo espaco dentro de **Automacoes** com sub-sidebar recolhivel (**Fluxos Criativos** | **Fluxos Instagram BETA**), regras por palavra-chave, exclusao negativa, escopo por post, aprovacao humana opcional e Simulador Dry-Run.",
          "**Fluxos Multi-Etapa na Janela de 24h:** envio sequencial de mensagens, delays, coleta para CRM, ramificacao por botoes, cartoes de entregaveis HTTPS, disparo de workflows e handoff para Criativo de IA dentro da janela oficial de 24h com limite de 200 req/h.",
          "**3 Modos de Recepcao e Entregaveis Seguros:** Polling local com recuperacao de 7 dias, Webhook Direto HMAC-SHA256, Relay Zero-Trust no Painel Central (sem armazenar tokens Meta), publicacao publica HTTPS (GitHub Pages ou Showcase sob dominio valido sem expor IP) e ferramentas MCP com rascunhos sempre pausados.",
        ],
      },
      {
        type: "fixed",
        heading: "Correções",
        items: [
          "**Fim do Loop de Boot e Splash:** timeout defensivo nas leituras HTTP iniciais (15s sem bloquear mutacoes longas), sondagens de CLIs e cotas movidas para segundo plano, instancia unica de preloader e auto-recuperacao automatica do Daemon (`ensureRunning`) pelo Watchdog Desktop.",
          "**Windows 100% Silencioso:** eliminacao de janelas de console CMD saltando na abertura ou ao acessar Configuracoes com `windowsHide: true` global e deduplicacao em voo no catalogo OpenCode.",
        ],
      },
    ],
  },
  {
    version: "v1.1.0",
    anchor: "v1-1-0",
    date: "2026-11-27",
    summary:
      "Grande virada Base-10 do CriativoOS com Estabilidade em Escala, Workflows Pro com templates e campos tipados, Cockpit Pro multi-split e multimonitor, voz resiliente e pacote completo Meta Graph API 2026 com Trial Reels, Primeiro Comentario e Inteligencia de Retencao.",
    notices: [
      "Todos os novos recursos e melhorias do ciclo v1.0.1 (Fases 41 a 46) estao consolidados nos instaladores da versao **v1.1.0** para Windows, macOS e Linux.",
    ],
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "**Workflows Pro:** 4 templates prontos de marketing, botao Organizar (Tidy up), saidas estruturadas (`{{campo}}`), condicoes deterministicas sem custo de IA, geracao de midia em lote (Batch 4x) e importacao/exportacao portavel `.workflow.json`.",
          "**Cockpit Pro e Voz Resiliente:** painel lateral multi-split vertical (ate 3 grupos), janela separada do navegador para multi-monitor, graficos empilhados por provedor (`90d` e `1 ano`), VAD anti-silencio, ditado longo ate 10 minutos, cursores colaborativos em workflows e preview `.docx` nativo.",
          "**Meta Graph API 2026 e Retencao:** publicacao como **Trial Reels** (`>= 1.000` seguidores), agendamento de **Primeiro Comentario** com aprovacao humana, **Exclusao Controlada** auditada, coleta de **Skip Rate (3s)** e **Reposts**, alem do motor de **Melhor Horario para Postar** integrado ao Calendario Editorial.",
          "**Escala e Estabilidade:** Auto-Unload inteligente de abas ociosas sob pressao de RAM com reidratacao sob demanda e Pool Multi-Conta configuravel em modo **Spread** ou **Fill first**.",
        ],
      },
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "**Runtime e Banco de Dados:** payload ACP ampliado ate 256 MB, cache SQLite ate 64 MB com limpeza em lote indexada, compactacao preventiva de cache de prompt 1h (`>= 200K` tokens) e sidebar inicial enxuta com filtros `Todas`, `Nao lidas` e `Pastas`.",
        ],
      },
      {
        type: "fixed",
        heading: "Correções",
        items: [
          "**Sincronizacao em Tempo Real e Clean-Room:** atualizacao instantanea de abas suspensas via WebSocket (`browser:tab_unloaded`) e substituicao integral de seletores nativos por controles Carbon Dark acessiveis.",
        ],
      },
    ],
  },
  {
    version: "v1.0.9",
    anchor: "v1-0-9",
    date: "2026-11-27",
    summary:
      "Atualização automática silenciosa com reinício assistido em 1 clique no Windows, macOS e Linux, instalação independente do motor Codex sem exigir Node.js e resolução dinâmica do modelo padrão para novos Criativos.",
    notices: [
      "Clique em **Reiniciar para atualizar** na barra superior do aplicativo para aplicar o pacote já baixado, ou confira novas versões das CLIs na aba **Provedores**.",
    ],
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "**Auto-update silencioso com reinício em 1 clique:** o `AutoUpdateService` baixa o pacote em segundo plano e exibe a ação **Reiniciar para atualizar**, com instalador assistido em Windows, macOS (`.zip`) e Linux (`.AppImage`).",
          "**Codex CLI standalone:** instalação e atualização direta do binário oficial da Codex CLI sem precisar ter Node.js ou `npm` instalados no computador.",
          "**Banner dedicado de atualização de CLIs:** barra superior discreta informando quando há nova versão disponível para os motores conectados, com botão direto para atualizar na tela de Provedores.",
          "**Suporte a imagens em modelos ChatGPT e Codex:** novos modelos multimodais agora reconhecem automaticamente o envio de referências visuais (`suporta_imagem`).",
        ],
      },
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "**Modelo padrão dinâmico para novos Criativos:** ao criar um agente ou iniciar uma rotina, o sistema escolhe automaticamente um modelo ativo da sua conta conectada ou do OpenCode gratuito, evitando referências a modelos antigos descontinuados.",
          "**Limpeza automática do cache de modelos:** após atualizar o runtime de qualquer provedor, o `models_cache.json` é renovado para exibir os modelos recém-liberados.",
        ],
      },
    ],
  },
  {
    version: "v1.0.8",
    anchor: "v1-0-8",
    date: "2026-11-27",
    summary:
      "Motor universal de tarefas em segundo plano com auto-despertar reativo para renderizações de vídeo, pesquisas profundas e fluxos demorados sem travar a conversa principal.",
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "**Motor universal de background jobs:** comandos demorados, renderizações Remotion/FFmpeg e automações externas agora rodam de forma assíncrona em segundo plano (`background-job-service`).",
          "**Auto-despertar reativo entre turnos:** assim que uma tarefa em segundo plano termina, o Criativo responsável desperta automaticamente com o resultado pronto e continua a entrega na mesma thread.",
        ],
      },
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "**Roteamento inteligente de espera:** o chat permanece livre para novas perguntas ou outros Criativos enquanto tarefas pesadas seguem executando em paralelo.",
        ],
      },
    ],
  },
  {
    version: "v1.0.7",
    anchor: "v1-0-7",
    date: "2026-11-26",
    summary:
      "Atualização ponta a ponta com feedback visual animado, streaming em tempo real por blocos e melhorias de confiabilidade na entrega de pacotes multiplataforma.",
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "**Update Beam no banner de atualização:** nova animação de progresso indicando verificação, download e prontidão da nova versão dentro do Cockpit.",
          "**Streaming por blocos e etapas reais no ACP:** cada chamada de ferramenta, leitura e geração aparece como etapa estruturada em tempo real durante o turno do agente.",
        ],
      },
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "**Esteira de releases multiplataforma:** validação automática de instaladores Windows, macOS e Linux antes de publicar cada nova versão.",
        ],
      },
    ],
  },
  {
    version: "v1.0.6",
    anchor: "v1-0-6",
    date: "2026-11-26",
    summary:
      "Turnos longos sem limite rígido de duração, detector inteligente de silêncio real, upload ampliado para 100 MB e ferramentas nativas de edição de vídeo com Remotion e FFmpeg.",
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "**Ferramentas nativas de vídeo (Remotion e FFmpeg):** corte, composição, legendas animadas e renderização 1080x1920 diretamente integradas ao estúdio de Reels.",
          "**Upload de arquivos de até 100 MB:** envie vídeos brutos, áudios longos e pacotes de referências direto no chat ou nos fluxos de produção.",
          "**Watchdog de inatividade real (`turn-stall-watchdog`):** remove o teto fixo de tempo total e pausa automaticamente a contagem enquanto ferramentas MCP, ACP ou renders de vídeo estão ativos.",
        ],
      },
      {
        type: "fixed",
        heading: "Correções",
        items: [
          "**Compensação de hibernação do sistema:** suspensões rápidas do notebook não disparam falsos timeouts ao retomar o computador.",
          "**Isolamento de conexões ACP por agente:** falhas pontuais em um Criativo não interferem nas sessões simultâneas dos demais.",
        ],
      },
    ],
  },
  {
    version: "v1.0.5",
    anchor: "v1-0-5",
    date: "2026-11-26",
    summary:
      "Descoberta automática dos modelos reais da sua conta ChatGPT, atualização programada das CLIs a cada 24 horas e execução discreta no Windows sem janelas de terminal.",
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "**Lista real de modelos ChatGPT via conta conectada:** o seletor exibe exatamente os modelos liberados para o seu plano conectado.",
          "**Atualização automática das CLIs a cada 24h:** mantém os runtimes dos provedores sempre compatíveis sem intervenção manual.",
        ],
      },
      {
        type: "fixed",
        heading: "Correções",
        items: [
          "**Execução silenciosa no Windows:** elimina janelas piscando do `cmd.exe` ao iniciar agentes e checagens em segundo plano.",
          "**Sanitização de tabelas no chat:** garante formatação limpa e previsível mesmo em relatórios extensos de concorrentes e métricas.",
        ],
      },
    ],
  },
  {
    version: "v1.0.4",
    anchor: "v1-0-4",
    date: "2026-11-25",
    summary:
      "Auto-instalação local e detecção multiplataforma blindada para a Antigravity CLI, com fallback resiliente de download em Windows, macOS e Linux.",
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "**Auto-instalador multiplataforma da Antigravity CLI:** detecta binários existentes no sistema ou baixa localmente com fallback automático em caso de instabilidade de rede.",
        ],
      },
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "**Painel de contas conectadas por provedor:** exibição mais clara de status, cotas e reconexão rápida na seção de Provedores.",
        ],
      },
    ],
  },
  {
    version: "v1.0.3",
    anchor: "v1-0-3",
    date: "2026-11-22",
    summary:
      "Consolidação completa da identidade CriativoOS e do vocabulário de Criativos em toda a interface, skills de conteúdo e documentação operacional.",
    groups: [
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "**Vocabulário unificado CriativoOS:** todas as telas, menus, skills base, especialistas bônus e diretórios de vídeo refletem a nomenclatura oficial de Criativos e Marcas.",
          "**Guardrail automático de consistência:** checagem automatizada integrada ao ciclo de build e testes para preservar integridade de marca e isolamento de dados.",
        ],
      },
    ],
  },
  {
    version: "v1.0.2",
    anchor: "v1-0-2",
    date: "2026-11-22",
    summary:
      "Padronização definitiva dos diretórios de dados e nomes de executáveis oficiais do CriativoOS em Windows, macOS e Linux.",
    notices: [
      "Ao atualizar a partir da `v1.0.1`, confirme se o diretório de trabalho das suas marcas está apontado para a pasta padrão **CriativoOS**.",
    ],
    groups: [
      {
        type: "changed",
        heading: "Melhorias",
        items: [
          "**Caminhos nativos unificados:** dados locais passam a residir em `CriativoOS` no AppData/Config do sistema, com executável `CriativoOS` padronizado entre plataformas.",
        ],
      },
    ],
  },
  {
    version: "v1.0.1",
    anchor: "v1-0-1",
    date: "2026-11-22",
    summary:
      "Grande evolução arquitetural e visual do CriativoOS: novo Design System Obsidian, Volt e Cobalt, busca global Ctrl+K, calendário editorial, Safe Zones 4:5 e 9:16, segurança reforçada e recursos avançados para agências.",
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "**Calendário Editorial, Galeria Meta e Editor Visual 4:5 e 9:16:** visualize pautas do mês, acompanhe métricas de posts publicados e valide enquadramento com Safe Zones de Feed e Reels/Stories.",
          "**Busca Global (`Ctrl+K`) e Descoberta Lazy de Ferramentas:** navegue instantaneamente entre Criativos, conversas e configurações enquanto os modelos carregam apenas as ferramentas necessárias por turno.",
          "**Auto-compactação de contexto e transferência entre provedores:** sessões longas resumem decisões automaticamente e permitem trocar de IA sem perder o fio da campanha.",
          "**Navegador Inteligente Avançado:** detecção automática de bloqueios/CAPTCHA com pausa para intervenção humana, políticas de navegação e gravação opcional de sessão.",
          "**Colaboração e Escala de Agência:** controle de acesso por papéis (Team API/RBAC), migrador completo de instância local para VPS 24h, feed `.ics` de rotinas, mensageria multicanal e cofre estruturado de logins com autofill aprovado.",
          "**Operador de Computador (CUA) e Deep Links (`criativo://`):** automação visual no desktop com botão de parada imediata (kill-switch), temas externos em JSON e monitor de recursos do host.",
        ],
      },
      {
        type: "security",
        heading: "Segurança",
        items: [
          "**Hardening do aplicativo Desktop e Cofre:** Política de Segurança de Conteúdo (CSP), validação estrita de canais IPC, proteção da chave mestra no keychain do sistema operacional e catálogo de erros amigáveis `CRV-*`.",
        ],
      },
    ],
  },
  {
    version: "v1.0.0",
    anchor: "v1-0-0",
    date: "2026-11-18",
    summary:
      "Lançamento público inaugural do CriativoOS para Windows, macOS, Linux e servidor 24h em VPS/Docker, reunindo os 15 Criativos especializados, navegador inteligente, rotinas visuais e aprovação pelo WhatsApp.",
    groups: [
      {
        type: "added",
        heading: "Novidades",
        items: [
          "**Equipe completa de 15 Criativos autônomos:** especialistas de estratégia, copy, design de carrossel, posts, anúncios, stories, consistência de rosto real, roteiros, edição de vídeo Reels, métricas e entrega.",
          "**Cockpit local e Nuvem 24h:** instale no seu computador ou rode 24 horas por dia em servidor VPS Linux/Docker com atualização integrada via banner no aplicativo.",
          "**Navegador Inteligente e +253 aplicativos conectados:** automação web com perfis persistentes, proxy por marca, tabelas compartilhadas isoladas, memória persistente FTS5 e workflows visuais em grafo.",
          "**WhatsApp integrado e 10 IAs gratuitas incluídas:** envie comandos e aprove criações direto no WhatsApp com suporte multi-número e rotação multi-conta entre provedores.",
        ],
      },
    ],
  },
];
