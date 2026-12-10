# Blockchain: A Engenharia da Confiança Digital

Apresentação DevFest Luanda 2026 — Otoniel Emanuel. Migração da versão Vanilla para React + Vite + TypeScript, mantendo as 18 cenas, SVGs, CSS e notas dos dez capítulos do roteiro.

## Executar (Node.js 22 LTS recomendado)

1. Extrair o ZIP e abrir a pasta `blockchain-devfest-react` no VS Code.
2. Executar no terminal:

```bash
pnpm install
pnpm dev
```

Abrir `http://localhost:5173` (ou o endereço indicado pelo Vite). Na primeira instalação é necessário acesso ao registo npm. Não é necessário backend.

```bash
pnpm test       # testes criptográficos com Node.js
pnpm typecheck  # verificação TypeScript
pnpm build      # verificação TypeScript e build para dist/
pnpm preview    # servir o build localmente
```

Para o dia da palestra, executar `pnpm preview` com as dependências já instaladas. O projecto não solicita fontes, imagens ou APIs externas durante a execução. Não abrir directamente `dist/index.html` por file://: usar o servidor local. Para contingência sem servidor, abrir `offline/apresentacao-vanilla.html`, que é a versão anterior autocontida, não a versão React.

## Arquitectura

- `src/App.tsx`: motor de apresentação, índice, notas, escala, atalhos e ecrã inteiro.
- `src/scenes/`: 18 componentes independentes. A cena é desmontada ao mudar de slide ou repor a demonstração; os temporizadores são cancelados.
- `src/components/`: molduras, marcas e blocos reutilizáveis.
- `src/lib/`: SHA-256, modelo de cadeia e ECDSA de contingência. Web Crypto é usado para assinatura quando disponível; o fallback é apenas didáctico, não para produção.
- `src/data/`: roteiro e tempos sugeridos.
- `src/styles/`: CSS original dividido por responsabilidade, incluindo animações.
- `public/assets/`: imagens e SVGs locais.
- `tests/`: testes dos algoritmos independentes do React.
- `offline/`: apresentação anterior de reserva.

As interacções são declarativas: React renderiza JSX a partir do estado da cena; não há injecção de templates HTML nem manipulação directa de `innerHTML`. Utilizam-se componentes de classe com estado local para as cenas interactivas nesta etapa; não foi introduzido Zustand. As animações existentes permanecem em CSS. Motion e Tailwind ainda não foram adicionados — devem entrar quando forem necessárias novas animações e alterações de direcção visual, sem modificar desnecessariamente a fidelidade actual.

## Atalhos

Setas esquerda/direita ou PageUp/PageDown: navegar. F: ecrã inteiro. N: notas. R: repor cena. Esc: sair. Ao editar um campo, Esc retira o foco para que os atalhos voltem a funcionar.

## Validação e limitações

- Os módulos TS/TSX foram transpilados com TypeScript 5.8.3.
- As 18 cenas foram exercitadas em Chromium com um runtime React 16 local de compatibilidade, usando recursos incorporados e um adaptador de Fragment apenas no teste. Testaram-se revelação, cadeia, anatomia, hash, adulteração, assinatura, redes, generais, tipos de blockchain, mineração, corrida, incentivos, diploma, critérios, conclusão, reset, notas e navegação. Sem erros JavaScript nesses testes.
- Os testes criptográficos independentes passaram em Node 22.
- O registo npm e a navegação HTTP local estão bloqueados no ambiente de criação; não foi possível executar `pnpm install`, a verificação de tipos com as dependências React 19 reais nem o build Vite. O ZIP contém o código-fonte, não node_modules ou dist. Validar os comandos acima no computador de apresentação.
- A migração mantém a aparência existente; não é ainda o redesenho visual definitivo.
