export default {
  build: { cssMinify: false },
  server: {
    proxy: { '/api': 'http://127.0.0.1:8080' }
  }
};
