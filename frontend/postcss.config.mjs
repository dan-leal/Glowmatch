/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;

// O arquivo postcss.config.mjs é usado para configurar o PostCSS, que é uma ferramenta que processa o seu CSS e adiciona funcionalidades extras, como:

// Autoprefixar propriedades CSS para diferentes navegadores.

// O Tailwind CSS depende do PostCSS para processar as classes utilitárias e gerar o CSS final que será aplicado nas suas páginas.
