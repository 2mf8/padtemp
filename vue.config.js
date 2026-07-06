const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    host:'0.0.0.0',
    port: 8080,
    proxy: {
      '/cfop': {
        target: "https://2mf8.cn:8300/cfop",
        changeOrigin: true,
        pathRewrite: {
          '^/cfop': '',
        }
      }
    }
  },
  publicPath: "/cfop/",
  outputDir: 'cfop',
  assetsDir: 'static'
})
