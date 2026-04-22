const calcularLaranjasVendidas = require('./peba')

test("100 laranjas no início e 35 no final, vendeu 65: ", () =>{
    expect(calcularLaranjasVendidas(100,35)).toBe(65);
})