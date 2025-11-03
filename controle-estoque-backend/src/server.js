const express = require('express');
const cors = require('cors');
const fornecedoresRoutes = require('./routes/fornecedorRoutes'):
const produtoRoutes = require('./routes/produtoRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('API do Controle de Estoque está rodando!');
});

app.listen(3000, () => console.log('Servidor rodando na porta 3000'));

