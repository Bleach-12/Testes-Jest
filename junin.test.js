const calcularSalarioPorDia = require('./peba')

test("Salário 3000 e 20 dias trabalhados, 150 por dia: ", () =>{
    expect(calcularSalarioPorDia(3000,20)).toBe(150);
})