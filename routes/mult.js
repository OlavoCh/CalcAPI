const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
    const { num1, num2 } = req.body;

    if (typeof num1 !== 'number' || typeof num2 !== 'number') {
        console.log("Dados inválidos recebidos");
        return res.status(400).json({ erro: 'num1 e num2 devem ser números' });
    }
    

    const result = num1 * num2;
    console.log(`Multiplicacao feita: ${num1} x ${num2} = ${result}`);

    res.send(result.toString());


})

module.exports = router;