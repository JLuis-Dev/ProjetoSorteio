const numSorteio1 = document.querySelector('#num1');
const numSorteio2 = document.querySelector('#num2');
const btnSorteio = document.querySelector('#btn');
const resultado = document.querySelector('#resultado');


btnSorteio.addEventListener('click', () => {
    if (numSorteio1.value === '' || numSorteio2.value === '') {
        alert('Por favor, preencha ambos os campos de número.');
        return;
    }

    if (parseInt(numSorteio1.value) >= parseInt(numSorteio2.value)) {
        alert('O primeiro número deve ser menor que o segundo número.');
        return;
    }

    if (resultado.style.display === 'none') {
        resultado.style.display = 'block';
    } else {
        resultado.style.display = 'none';
    }
    resultado.innerHTML = Math.floor(Math.random() * (parseInt(numSorteio2.value) - parseInt(numSorteio1.value))) + parseInt(numSorteio1.value);
    
});