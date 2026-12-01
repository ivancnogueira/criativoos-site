# Guia de Coprodutoras - CriativoOS Site (Multi-Variante)

Este repositorio gera o site oficial (`criativoos.com.br`) e as paginas de vendas exclusivas das coprodutoras (**Silvana** e **Dieni**) a partir de **uma unica base de codigo**.

Nos builds de coprodutora (`silvana` e `dieni`):
- Apenas a pagina de vendas entra no bundle final (`dist/`).
- Rotas privadas (`/meu-roteiro`, `/kit-whatsapp`, `/apresentacao-*`, `/suporte/admin`) e imagens da pasta `public/apresentacao/` sao excluidas automaticamente do `dist/`.
- Acessos a `/obrigado`, `/changelog` ou `/suporte` no dominio da coprodutora redirecionam automaticamente para `https://criativoos.com.br/...`.
- O HTML gerado ja sai com `<title>`, `og:title`, `og:description`, `og:image`, `canonical`, `robots` (`noindex, follow`) e Pixels (Meta Pixel, GTM, GA4, Clarity) da coprodutora gravados estaticamente para funcionar em previas do WhatsApp, Instagram e Facebook.

---

## 1. Onde colocar as artes de cada coprodutora

Basta salvar os arquivos nas pastas correspondentes (formatos aceitos: `.webp`, `.jpg`, `.jpeg`, `.png` ou `.avif`). O Vite detecta automaticamente durante o build e no `npm run dev`, sem precisar editar codigo. Enquanto algum arquivo nao for enviado, a pagina usa a arte oficial como fallback seguro.

```text
public/images/partners/silvana/   (ou public/images/partners/dieni/)
├── og.jpg                        <- Capa 1200x630 para previa de link (WhatsApp/Instagram/Facebook)
├── formatos/
│   ├── carrossel.webp            <- Formato 1: Carrossel Narrativo (tambem usado no Cockpit e WhatsApp)
│   ├── feed.webp                 <- Formato 2: Post com Seu Rosto (tambem usado no WhatsApp)
│   ├── stories.webp              <- Formato 3: Stories (tambem usado no Cockpit)
│   ├── anuncio.webp              <- Formato 4: Criativos de Anuncios
│   └── editorial.webp            <- Formato 5: Reels & Calendario (tambem usado no Cockpit)
└── galeria/
    ├── 01.webp                   <- Qualquer quantidade de artes para a faixa continua (marquee)
    ├── 02.webp
    └── ...
```

*(Opcional)* Se quiser usar imagens diferentes especificamente no simulador do Cockpit ou do WhatsApp, basta salvar `cockpit-chat.webp`, `cockpit-reels.webp`, `cockpit-editorial.webp`, `whatsapp-1.webp` e `whatsapp-2.webp` na pasta da coprodutora (ou configurar caminhos explicitos no JSON dela).

---

## 2. Onde configurar checkout, OG, selo `by:` e pixels

Cada coprodutora tem seu arquivo de perfil:
- Silvana: `src/config/variants/silvana.json`
- Dieni: `src/config/variants/dieni.json`

Voce pode preencher os links de checkout, dominio canonico, texto OG, selo `by:` (incluindo `profileUrl` opcional para o Instagram/site dela) e IDs de Pixel diretamente no JSON **ou** sobrescrever pelas variaveis de ambiente no painel da hospedagem:

```env
VITE_SITE_VARIANT=silvana
VITE_SITE_DOMAIN=https://criativoos.dominiodasilvana.com.br
VITE_CHECKOUT_INDIVIDUAL=https://...
VITE_CHECKOUT_AGENCIA10=https://...
VITE_CHECKOUT_ILIMITADO=https://...
VITE_META_PIXEL_ID=123456789012345
VITE_GTM_ID=GTM-XXXXXXX
```

---

## 3. Como personalizar a Home de cada coprodutora

Cada uma possui seu proprio arquivo de composicao de pagina, reutilizando as 18 secoes compartilhadas:
- Silvana: `src/pages/partners/SilvanaHomePage.tsx`
- Dieni: `src/pages/partners/DieniHomePage.tsx`

Voce pode adicionar uma secao exclusiva (ex.: bloco de boas-vindas ou bonus da Silvana), remover ou reordenar qualquer bloco em um desses arquivos sem impactar a Home oficial nem a outra coprodutora.

---

## 4. Como testar localmente e gerar builds

### Previa local rapida (sem trocar de servidor)
Rode `npm run dev` e abra:
- Oficial: `http://localhost:5175/`
- Silvana: `http://localhost:5175/?variant=silvana`
- Dieni: `http://localhost:5175/?variant=dieni`

Ou suba direto travado na variante (incluindo o HTML/OG/Pixel transformados):
- `npm run dev:silvana`
- `npm run dev:dieni`

### Gerar build de producao por variante
- Oficial: `npm run build` (ou `npm run build:official`)
- Silvana: `npm run build:silvana`
- Dieni: `npm run build:dieni`

---

## 5. Como publicar na Hostinger Web Apps (ou hospedagens proprias)

### Opcao A: 3 Web Apps na sua Hostinger usando o mesmo repositorio GitHub
1. Em **hPanel -> Websites -> Adicionar site -> Web App**, importe o mesmo repositorio `criativoos-site`.
2. Selecione o preset **Vite** (`npm run build`, pasta `dist`).
3. Em **Variaveis de ambiente**, defina `VITE_SITE_VARIANT=silvana` (e `VITE_SITE_DOMAIN`, checkouts e pixel dela, se preferir via painel).
4. Clique em **Conectar dominio** e informe o dominio ou subdominio dela (ex.: `criativoos.dominiodasilvana.com.br`).
5. No painel DNS da coprodutora (Registro.br, Cloudflare, Hostinger dela, etc.), ela cria apenas **1 registro DNS do tipo `A`** apontando o prefixo do subdominio (`criativoos`) para o IPv4 da sua hospedagem Hostinger.
6. Repita o processo para `VITE_SITE_VARIANT=dieni`.

A partir dai, todo `git push` na branch `main` atualiza automaticamente os 3 sites.

### Opcao B: Cada coprodutora na propria hospedagem
- **Hospedagem estatica / cPanel / Hostinger tradicional:** rode `npm run build:silvana` (ou via GitHub Actions) e envie o conteudo de `dist/` (incluindo `.htaccess`) para o `public_html` dela.
- **Hostinger Web Apps / Vercel / Cloudflare Pages na conta dela:** conecte o repositorio (ou publique o `dist/` via GitHub Actions) com `VITE_SITE_VARIANT=silvana` e `VITE_SITE_DOMAIN`.
