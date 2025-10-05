# Como Criar um Projeto Tauri com Next.js

Para criar um projeto Tauri com Next.js como frontend, siga estes passos. Observe que Tauri é otimizado para bundlers como Vite, mas Next.js pode ser usado com algumas configurações adicionais (como desabilitar SSR para o build de produção). Certifique-se de ter Node.js (versão 18+) e Rust instalados no seu sistema.

## Passos para criar o projeto:

1. **Instale o Tauri CLI globalmente** (se ainda não tiver):
   ```
   npm install -g @tauri-apps/cli
   ```

2. **Crie um novo projeto Next.js**:
   Abra um terminal e execute:
   ```
   npx create-next-app@latest meu-app-tauri --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
   ```
   - Isso cria uma pasta `meu-app-tauri` com um projeto Next.js básico.
   - Substitua `meu-app-tauri` pelo nome desejado.

3. **Entre na pasta do projeto**:
   ```
   cd meu-app-tauri
   ```

4. **Inicialize o Tauri no projeto**:
   ```
   npx tauri init
   ```
   - Durante a configuração interativa:
     - **Identifier**: Use algo como `com.meuapp.dev`.
     - **App name**: Nome do seu app.
     - **Window title**: Título da janela.
     - **Frontend framework**: Selecione "React" (Next.js é baseado em React, então isso funciona como base).
     - **Bundler**: Escolha "Vite" (padrão, mas você adaptará para Next.js).
     - Confirme as outras opções padrão.

5. **Configure o Next.js para Tauri**:
   - Edite o `package.json` para ajustar os scripts de build. Adicione ou modifique:
     ```json
     "scripts": {
       "build": "next build",
       "export": "next export",
       "tauri": "tauri dev",
       "tauri:build": "tauri build"
     }
     ```
   - No `next.config.js` (crie se não existir), adicione configurações para desabilitar SSR e otimizar para Tauri:
     ```javascript
     /** @type {import('next').NextConfig} */
     const nextConfig = {
       output: 'export',  // Para build estático
       trailingSlash: true,
       images: {
         unoptimized: true,  // Desabilita otimização de imagens para build estático
       },
     };
     
     module.exports = nextConfig;
     ```
   - No `src-tauri/tauri.conf.json`, ajuste o `build.distDir` para apontar para o output do Next.js:
     ```json
     "build": {
       "distDir": "../out"  // Ou "../build" dependendo da versão do Next.js
     }
     ```

6. **Instale dependências e teste**:
   - Instale as dependências do Tauri (Rust):
     ```
     cd src-tauri && cargo build
     ```
   - Volte para a raiz e instale dependências Node:
     ```
     npm install
     ```
   - Execute em modo dev:
     ```
     npm run tauri
     ```
     Isso deve abrir o app Tauri com o frontend Next.js.

## Notas importantes:
- Next.js com Tauri funciona melhor em modo SPA (Single Page Application), então evite recursos que dependam de SSR no build final.
- Se encontrar problemas com o bundler, considere usar Vite ao invés de Next.js para projetos Tauri, pois é mais nativo.
- Para mais detalhes, consulte a documentação oficial do Tauri: [https://tauri.app/v1/guides/getting-started/setup/next-js/](https://tauri.app/v1/guides/getting-started/setup/next-js/).