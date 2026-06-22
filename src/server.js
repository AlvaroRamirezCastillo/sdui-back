const { app } = require('./app');

const port = Number.parseInt(process.env.PORT || '3000', 10);

app.listen(port, () => {
  console.log(`Servidor SDUI disponible en http://localhost:${port}`);
});
