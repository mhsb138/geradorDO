document.addEventListener('DOMContentLoaded', () => {
    const btnGerar = document.getElementById('btn-gerar');
    const btnCopiar = document.getElementById('btn-copiar');

    btnGerar.addEventListener('click', gerarDO);
    btnCopiar.addEventListener('click', copiar);
});

// Função para gerar número aleatório entre min e max (inclusive)
function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function gerarDO() {
    const tipo = document.getElementById('tipo').value;
    let corpoNum = 0;
    let corpoString = "";
    let dv = 0;

    if (tipo === '2') {
        // --- 2ª GERAÇÃO ---
        // Faixa: 12075501 a 13599999
        // Método: Divisão simples por 11
        
        corpoNum = getRandomInt(12075501, 13599999);
        corpoString = corpoNum.toString();

        let resto = corpoNum % 11;
        
        // Regra: Se resto 0 ou 10, DV é 0. Senão, DV é o resto.
        if (resto === 0 || resto === 10) {
            dv = 0;
        } else {
            dv = resto;
        }

    } else {
        // --- 3ª GERAÇÃO ---
        // Faixa: Acima de 13600002 (até 99999999 para testes)
        // Método: Módulo 11 Ponderado (Pesos 9 a 2)
        
        corpoNum = getRandomInt(13600002, 99999999);
        corpoString = corpoNum.toString();

        // Pesos específicos da DO: 9, 8, 7, 6, 5, 4, 3, 2
        const pesos = [9, 8, 7, 6, 5, 4, 3, 2];
        let soma = 0;

        for (let i = 0; i < 8; i++) {
            let digito = parseInt(corpoString.charAt(i));
            soma += digito * pesos[i];
        }

        let resto = soma % 11;
        let calculo = 11 - resto;

        // Regra: Se resultado for 10 ou 11, DV é 0.
        if (calculo === 10 || calculo === 11) {
            dv = 0;
        } else {
            dv = calculo;
        }
    }

    // Formatação para exibição
    const doFormatada = corpoString + "-" + dv;
    const doCompleta = corpoString + dv;
    
    const divResultado = document.getElementById('resultado');
    divResultado.innerText = doFormatada;
    divResultado.dataset.val = doCompleta;
    
    document.getElementById('detalhes').innerText = `Geração: ${tipo}ª | Base: ${corpoString} | DV: ${dv}`;
}

function copiar() {
    const divResultado = document.getElementById('resultado');
    const texto = divResultado.dataset.val;
    const btn = document.getElementById('btn-copiar');
    
    if(!texto || texto === '----------') return;
    
    navigator.clipboard.writeText(texto).then(() => {
        const originalText = btn.innerText;
        btn.innerText = "Copiado!";
        setTimeout(() => btn.innerText = originalText, 1500);
    });
}