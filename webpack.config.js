import path from "node:path";
import HtmlWebpackPlugin from "html-webpack-plugin";

export default {
  // Modo de desenvolvimento: código legível e erros apontando para o arquivo original.
  // O script "deploy" troca para production pela linha de comando.
  mode: "development",

  // Ponto de partida: o webpack segue os imports a partir daqui.
  entry: "./src/index.js",

  // Onde o pacote final é escrito.
  output: {
    filename: "main.js",
    path: path.resolve(import.meta.dirname, "dist"), // caminho absoluto até /dist
    clean: true, // apaga o dist antigo antes de cada build
  },

  // Mapa entre o main.js e os seus arquivos, para o F12 mostrar a linha certa.
  devtool: "eval-source-map",

  devServer: {
    // O dev server já observa os JS e CSS importados; o template precisa ser avisado.
    watchFiles: ["./src/template.html"],
  },

  plugins: [
    // Gera dist/index.html a partir do template e insere o <script> sozinho.
    new HtmlWebpackPlugin({ template: "./src/template.html" }),
  ],

  module: {
    rules: [
      // Arquivos .css: o css-loader lê, o style-loader injeta (a ordem é da direita para a esquerda).
      { test: /\.css$/i, use: ["style-loader", "css-loader"] },
      // Imagens: copiadas para o dist, e o import devolve o caminho final.
      { test: /\.(png|svg|jpg|jpeg|gif)$/i, type: "asset/resource" },
    ],
  },
};
