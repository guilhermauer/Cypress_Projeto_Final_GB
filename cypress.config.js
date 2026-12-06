const { defineConfig } = require("cypress");
const { createServer } = require("http-server");
const path = require("path");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://127.0.0.1:8080",
    async setupNodeEvents(on, config) {
      const server = createServer({
        root: path.join(__dirname, "app"),
        cache: -1,
        showDir: "false",
      }).server;

      await new Promise((resolve, reject) => {
        server.once("error", reject);
        server.listen(8080, "127.0.0.1", () => {
          server.removeListener("error", reject);
          resolve();
        });
      });

      server.unref();

      if (!config.isInteractive) {
        on("after:run", () => new Promise((resolve, reject) => {
          server.close((error) => error ? reject(error) : resolve());
        }));
      }

      return config;
    },
  },
});
