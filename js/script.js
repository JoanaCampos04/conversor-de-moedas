const inputValor = document.querySelector('#moedaConverter');
const botaoConverter = document.querySelector('#botaoEnviar');
const resultado = document.querySelector('#valorConvertido');
const dolar = document.querySelector('#escolhaDolar');
const real = document.querySelector('#escolhaReal');
const moeda = document.querySelector('.moeda');
const moedaConvertida = document.querySelector('.moedaConvertida');
const simboloMoeda = document.querySelector('#simboloMoeda');

botaoConverter.addEventListener('click', () => {
    const valorDigitado = inputValor.value;
    const verificarMoeda = dolar.checked;

    let valorConvertido = 0;

    if (verificarMoeda) {
        valorConvertido = valorDigitado * 5.20;
    } else {
        valorConvertido = valorDigitado / 5.20;
    }

    resultado.innerText = valorConvertido.toFixed(2);
})

dolar.addEventListener('change', () => {
    moeda.innerText = 'Dólares';
    moedaConvertida.innerText = 'Reais';
    simboloMoeda.innerText = 'R$';
    resultado.innerText = '0,00';
    inputValor.value = '';
});

real.addEventListener('change', () => {
    moeda.innerText = 'Reais';
    moedaConvertida.innerText = 'Dólares';
    simboloMoeda.innerText = 'US$';
    resultado.innerText = '0,00';
    inputValor.value = '';
});