const express = require('express');
const app = express();
const PORT = 3000; 

app.get('/', (req, res) => {
  res.send('¡Hello World! My app is launching in EC2 with Docker.');
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});