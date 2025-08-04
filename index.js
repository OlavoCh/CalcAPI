const express = require('express');
const bodyParse = require('body-parser');
const cors = require('cors');
const calcRoute = require('./routes/calc');
const multRoute = require('./routes/mult');
const divRoute = require('./routes/div');
const subRoute = require('./routes/sub');

const app = express();
const port = 300;

app.use(cors());
app.use(bodyParse.json());
app.use('/mult', multRoute);
app.use('/calc', calcRoute);
app.use('/div', divRoute);
app.use('/sub', subRoute);

app.listen(port, () => {
    console.log(`Api rodando em: ${port}`);
});