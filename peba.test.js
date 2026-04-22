const calcularPontos = require('./peba')

test ("10v e 5e, 35 pontos: ", () =>{
    expect(calcularPontos(10,5)).toBe(35);
})