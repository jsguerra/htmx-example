const createApp = require('./src/app');
const config = require('./src/config/config');

const app = createApp();

app.listen(config.port, () => {
  console.log(`Server running at http://localhost:${config.port}`);
});
