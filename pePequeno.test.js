const calcularValeTroca = require('./peba')

test("50 reais cada par e 4 pares trocados, 200 reais de vale-troca: ", () =>{
    expect(calcularValeTroca(50,4)).toBe(200);
})