@AGENTS.md

# Josi Ferreira Imóveis — guia do projeto

Site institucional premium para a corretora de imóveis Josi Ferreira, atuando
em Ipatinga/MG e Prado/BA. Objetivo principal: gerar contatos qualificados via
WhatsApp.

Este projeto foi duplicado do site da Mônica Cota (`monica-cota-imoveis`),
mantendo a mesma estrutura e stack, com identidade visual e dados próprios
para a Josi.

## Stack

- Next.js 16 (App Router, Turbopack), TypeScript, Tailwind CSS v4.
- Tailwind v4 é configurado via CSS (`@theme` em `src/app/globals.css`), não há `tailwind.config.js`.
- Framer Motion para animações (fade-up/fade-in ao entrar na viewport via `Reveal`).
- Embla Carousel para o slider de depoimentos e a galeria de fotos do imóvel.
- `lucide-react` para ícones outline. **Atenção:** esta versão (1.x) removeu ícones
  de marca (ex: `Instagram`). Use o SVG customizado em
  `src/components/ui/icons/InstagramIcon.tsx` para esses casos.

## Identidade visual

Paleta inspirada em um post do Instagram [@josiferreiracorretora](https://www.instagram.com/josiferreiracorretora/)
enviado pela cliente (tons terrosos/neutros quentes): grafite trocado por um
marrom café `#4A362A`, champagne por um greige quente `#E7DFD1`, dourado por
um caramelo/terracota `#A9754B`. Títulos em Cormorant Garamond (`font-serif`),
corpo em Manrope (`font-sans`). Tokens de cor/fonte definidos em
`src/app/globals.css` (`--color-graphite`, `--color-gold`, etc. — nomes de
variável mantidos iguais aos do projeto original para minimizar diffs, mas os
valores hex já são os da Josi). Como o Instagram bloqueia scraping sem login,
a paleta não foi extraída automaticamente — se a cliente enviar novos
prints/referências, reavaliar essas cores.

## Dados reais vs. placeholder

- Dados reais (não inventar/alterar sem confirmar com o usuário): nome, CRECI
  MG 53087 / BA 34236, telefone/WhatsApp (31) 9 9958-7788 e Instagram —
  centralizados em `src/lib/site.ts`.
- **Placeholders a substituir antes de publicar:** fotos de imóveis
  (atualmente hotlinkadas do Unsplash), imóveis em `src/data/properties.ts` e
  depoimentos em `src/data/testimonials.ts` são fictícios para demonstrar o
  layout — apenas as cidades (Ipatinga/Prado) foram ajustadas para bater com
  a região de atuação real. `site.url` em `src/lib/site.ts` é um domínio
  placeholder — atualizar quando o domínio real for definido
  (`metadataBase` depende dele para OG/canonical funcionarem certo).
- Fotos da Josi (`public/imagens/foto-1.png` e `foto-2.png`) já foram
  substituídas com fotos reais enviadas pela cliente (cópias originais em
  `fotos/` na raiz do projeto).
- `src/components/home/Stats.tsx`: o template original da Mônica tinha "15+
  anos de experiência" e "300+ clientes atendidos" fabricados como exemplo.
  Como não há esses números reais da Josi, foram trocados por métricas não
  inventadas (estados de atuação, tipos de imóvel, CRECI). Se a cliente
  informar anos de experiência ou nº de clientes reais, atualizar lá.

## Estrutura

- `/` — Home (Hero, Números, Diferenciais, Imóveis em destaque, Sobre, Como
  funciona, Depoimentos, CTA final).
- `/imoveis` — listagem com filtros client-side (tipo, cidade, bairro, preço).
- `/imoveis/[slug]` — detalhe do imóvel (`generateStaticParams` a partir de
  `properties`), com botão fixo "Falar sobre este imóvel" (barra inferior no
  mobile, sidebar sticky no desktop) com mensagem pré-preenchida.
- O header (`src/components/ui/Header.tsx`) só começa transparente nas rotas
  com hero escuro (`/` e `/imoveis`, ver `darkHeroRoutes`); em qualquer outra
  rota ele é sólido desde o topo. Se criar uma nova página sem hero escuro,
  não é preciso mexer em nada — o padrão já é sólido. Se criar uma página com
  hero escuro no topo, adicione a rota em `darkHeroRoutes`.

## Gotchas específicos deste projeto/versão do Next.js

- `params` em `page.tsx`/`generateMetadata` é `Promise` — sempre `await`.
- `next.config.ts`: em `images.remotePatterns`, **não** definir `search: ""`
  a menos que a URL realmente não tenha query string — isso bloqueia qualquer
  imagem com `?...` (ex: parâmetros de transformação do Unsplash) e o erro
  resultante ("hostname not configured") não deixa claro que a causa é o
  `search`.
- Ambiente Windows com Turbopack: se o `next dev` falhar com erros de cache
  corrompido (`Failed to open SST file`, `Unable to open static sorted file`),
  mate todo processo `node` preso em portas 3000-3002 e apague `.next` antes
  de subir de novo — o cache persistente do Turbopack quebra fácil nesta
  pasta (provavelmente por estar num diretório sincronizado).

## Rodando localmente

```bash
npm run dev     # http://localhost:3000
npm run build
npm run lint
```
