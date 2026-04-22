const calcularTotalDevs = require('./peba')

test("10 CLT, 5 estagiários e 8 PJ, total de 23 devs: ", () =>{
    expect(calcularTotalDevs(10,5,8)).toBe(23);
})