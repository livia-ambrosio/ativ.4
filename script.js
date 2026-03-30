function calcular() {
    const preco = parseFloat(document.getElementById('preco').value);
    const taxaPorcentagem = parseFloat(document.getElementById('taxa').value);
    const desconto = parseFloat(document.getElementById('desconto').value) || 0;

    const valorTaxa = preco * (taxaPorcentagem / 100);
    
    // Nova lógica: (preço - desconto) - valorTaxa
    const lucroBruto = (preco - desconto) - valorTaxa;

    // Arredondamento para CIMA conforme a regra de negócio
    const lucroArredondado = Math.ceil(lucroBruto);

    const outLucro = document.getElementById('out-lucro');
    
    document.getElementById('out-taxa').innerText = "R$ " + valorTaxa.toFixed(2);
    outLucro.innerText = "R$ " + lucroArredondado.toFixed(2);

    // Regra de Estilização: se lucro < 50 vermelho, senão verde
    if (lucroArredondado < 50) {
        outLucro.style.color = "red";
    } else {
        outLucro.style.color = "green";
    }

    document.getElementById('resultado').classList.remove('hidden');
}