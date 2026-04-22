const calcularFaltaPagar = require('./peba')

test("Custos de 5000 e recebido de 1800, faltam 3200: ", () =>{
    expect(calcularFaltaPagar(5000,1800)).toBe(3200);
})