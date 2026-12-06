# Desafio Genética — Enfermagem

Jogo educativo feito com HTML, CSS e JavaScript puro.

## Como abrir no VS Code
1. Extraia o arquivo ZIP.
2. Abra a pasta `desafio-genetica-enfermagem` no VS Code.
3. Abra `index.html` no navegador. Você também pode instalar a extensão **Live Server**, clicar com o botão direito em `index.html` e escolher **Open with Live Server**.

## Arquivos
- `index.html`: estrutura das telas.
- `style.css`: visual e responsividade.
- `script.js`: perguntas, pontuação, dicas, revisão e lógica do jogo.

## Como personalizar
No início de `script.js`, procure `const bank`. Cada módulo contém questões com:
- `type`: título do desafio;
- `q`: enunciado;
- `a`: alternativas;
- `c`: índice da alternativa correta (começa em zero);
- `h`: dica;
- `e`: explicação da resposta.

Para adicionar questão, copie um objeto de questão dentro do módulo desejado e altere os campos. Use sempre conteúdo revisado com o material da disciplina e orientação do professor.

## Observação acadêmica
O conteúdo é introdutório e didático. As questões genéticas usam modelos simplificados quando indicado; casos clínicos não substituem protocolos, avaliação profissional ou aconselhamento genético.


## Versão PWA (instalável no Android e computador)

O projeto agora inclui:
- `manifest.webmanifest`: nome, ícones e aparência do aplicativo instalado.
- `service-worker.js`: guarda os arquivos principais para abrir o jogo offline depois do primeiro acesso.
- `icons/`: ícones de instalação em 192 px e 512 px.

### Importante: como instalar
O PWA precisa ser servido por **HTTPS** (ou por `localhost` durante testes). Não basta abrir `index.html` diretamente com duplo clique.

### Publicar gratuitamente com GitHub Pages
1. Crie uma conta no GitHub, se ainda não tiver.
2. Crie um repositório, por exemplo `desafio-genetica`.
3. Envie todos os arquivos e a pasta `icons` para a raiz do repositório.
4. No GitHub, abra **Settings → Pages**.
5. Em **Build and deployment**, escolha **Deploy from a branch**, selecione `main` e `/ (root)`, e salve.
6. Aguarde a publicação e abra o endereço HTTPS gerado.

### Instalar no Android
1. Abra o endereço publicado no Chrome.
2. Toque no menu ⋮.
3. Escolha **Instalar app** ou **Adicionar à tela inicial**.
4. Confirme. O ícone do Desafio Genética aparecerá junto aos aplicativos.

### Instalar no computador
No Chrome ou Edge, abra o mesmo endereço HTTPS e use o ícone de instalação na barra de endereço ou o menu do navegador → **Instalar Desafio Genética**.

### Atualizar depois de editar
Altere os arquivos no VS Code e publique as mudanças. Se o navegador mantiver uma versão antiga, feche e reabra o app ou atualize a página. Ao lançar uma atualização maior, altere a versão `desafio-genetica-v1` em `service-worker.js` para `v2`, por exemplo, para renovar o cache.

### Limites do modo offline
O primeiro acesso precisa de internet para baixar e guardar os arquivos. Depois disso, as telas, perguntas e recursos incluídos no projeto podem funcionar offline. Fontes externas do Google podem não carregar sem internet.
