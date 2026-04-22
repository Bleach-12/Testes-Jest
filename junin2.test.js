const calcularSalarioSemanal = require('./peba')

test("150 por dia, salário semanal de 750: ", () =>{
    expect(calcularSalarioSemanal(150)).toBe(750);
})