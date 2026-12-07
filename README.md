# Bruno Eletricista

Site em português para serviços elétricos residenciais e comerciais, desenvolvido com Next.js e React.

## Executar localmente

```sh
npm install
npm run dev
```

Abra `http://localhost:3000`. Para a versão de produção:

```sh
npm run build
npm run start
```

## Alterar telefone, Instagram, cidade, região e horários

Edite somente `config/contato.ts`. Os campos estão em português:

- `telefone`: número com DDD, sem o código do país; pode usar parênteses, espaços e hífen.
- `ddi`: código do país, sem sinal de mais.
- `instagram`: nome do perfil, com ou sem `@`. O nome exibido e todos os links são atualizados automaticamente; não informe a URL completa.
- `cidade`: cidade principal de atendimento.
- `regiao`: complemento da área atendida, sem o “e” inicial. Deixe vazio (`""`) para mostrar só a cidade.
- `horarios`: texto com os dias e horários de atendimento.

Esses valores atualizam o topo, a apresentação, os contatos, o rodapé, as dúvidas frequentes, os metadados e todos os links de ligação e WhatsApp, incluindo o formulário e os botões dos serviços. Os endereços dos links são calculados automaticamente; não edite os componentes para trocar o número.

Com `npm run dev`, salve o arquivo para ver a atualização. Para atualizar o site publicado, gere e publique uma nova versão (`npm run build`).

## Conteúdo e identidade visual

- Os dados editáveis de atendimento ficam em `config/contato.ts`; `lib/site.ts` monta os textos e links usados pelos componentes.
- O formulário prepara uma mensagem e abre o WhatsApp; o visitante revisa e envia a mensagem por lá.
- A logo original foi preservada em `public/images/logo.png`.
- A paleta usa amarelo `#ffc400`, azul-escuro `#101e2c` e branco, seguindo a referência visual fornecida.
- O retrato em `public/images/electrician.webp` é uma imagem ilustrativa, não uma fotografia do Bruno. Pode ser substituído posteriormente por uma foto real com fundo transparente.

O retrato foi criado com Imagegen nativo e convertido para WebP com transparência. Prompt utilizado: “Retrato comercial fotorrealista de um eletricista sorridente, genérico, enquadrado do capacete até as coxas, com capacete amarelo, camisa cinza, macacão azul-marinho e alicate isolado, iluminação suave, fundo transparente e sem texto ou marcas.”

## Animações

As entradas e os efeitos visuais ficam no bloco de movimento ao final de `app/globals.css`. O componente `components/motion-effects.tsx` revela os elementos com `data-reveal` uma única vez ao entrar na tela; `data-reveal-delay="1"` e `"2"` criam intervalos curtos entre cartões.

Os efeitos de abertura terminam em poucos segundos. A preferência de movimento reduzido do dispositivo é respeitada, e o conteúdo continua disponível sem JavaScript. Navegação por teclado e por âncoras revela o conteúdo imediatamente.

## Verificação

```sh
npx tsc --noEmit --incremental false
npm run build
```

O projeto mantém a configuração original que dispensa a checagem de tipos durante o build; por isso a verificação TypeScript deve ser executada separadamente.
