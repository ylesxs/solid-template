import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { loadEnvFile } from "node:process";
import { defineConfig } from "@rspack/cli";
import { rspack } from "@rspack/core";

const envFile = resolve(import.meta.dirname, ".env");

if (existsSync(envFile)) {
  loadEnvFile(envFile);
}

const publicEnv = {
  defaultLocale: process.env.APP_DEFAULT_LOCALE?.trim() || "zh-CN",
  title: process.env.APP_TITLE?.trim() || null,
};

export default defineConfig({
  context: import.meta.dirname,
  entry: "./src/main.tsx",
  target: ["web", "es2022"],
  // Keep the first request for an async chunk from triggering a dev page reload.
  lazyCompilation: false,
  output: {
    path: resolve(import.meta.dirname, "dist"),
    publicPath: "/",
    filename: "assets/js/[name].js",
    chunkFilename: "assets/js/[id].js",
    cssFilename: "assets/css/[name].css",
    cssChunkFilename: "assets/css/[id].css",
    assetModuleFilename: "assets/media/[hash][ext][query]",
    clean: true,
  },
  resolve: {
    extensions: [".tsx", ".ts", "..."],
  },
  module: {
    rules: [
      {
        test: /[\\/]node_modules[\\/]@solidjs[\\/]web[\\/]dist[\\/]web(?:\.dev)?\.js$/,
        // Solid's hydration runtime loads server-provided URLs in the browser.
        parser: { importDynamic: false },
      },
      {
        test: /\.tsx?$/,
        include: resolve(import.meta.dirname, "src"),
        use: {
          loader: "babel-loader",
          options: {
            presets: ["@babel/preset-typescript"],
            plugins: ["@solidjs/babel-plugin"],
          },
        },
      },
      {
        test: /\.css$/,
        type: "css",
        use: ["@tailwindcss/webpack"],
      },
    ],
  },
  plugins: [
    new rspack.HtmlRspackPlugin({ template: "./index.html" }),
    new rspack.DefinePlugin({ __APP_ENV__: JSON.stringify(publicEnv) }),
  ],
  devServer: {
    host: "127.0.0.1",
    port: 3000,
    hot: false,
    historyApiFallback: true,
  },
});
