# Missão Patinhas

Protótipo estático com oito telas independentes. Abra `index.html` para entrar pela página inicial.

## Estrutura

- `shared/app.js`: componentes, renderização e interações compartilhadas.
- `shared/styles.css`: tokens visuais, estilos comuns e regras responsivas.
- `shared/database.ts`: tipos e acesso ao banco temporário do navegador.
- Cada pasta de tela contém seu HTML, CSS, JavaScript, TypeScript e `database.json` de exemplo.

Os dados de uso são salvos no `localStorage` do navegador, separados por tela. Os arquivos JSON fornecem os dados iniciais para abrir o protótipo sem servidor.