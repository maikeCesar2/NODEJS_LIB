export function contaPalavras(texto) {
    const paragrafos = extraiParagrafos(texto);
    const contagem = paragrafos.flatMap((paragrafo) => {
        if (!paragrafo) return [];
        return verificarPalavrasDuplicadas(paragrafo);
    })
    return contagem;
}

function extraiParagrafos(texto) {
    return texto.toLowerCase().split('\n');
}

function limpaPalavras(palavra) {
  //A função "replace" serve aqui para limpar do texto detalhes daquilo que estamos pedindo antes da string vazia  
  return palavra.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, ''); //Foi utilizado tambem para suprimir os caracteres uma chamada expressão regular que abrange todos os caracteres.
}

function verificarPalavrasDuplicadas(texto) {
    //Criando um array com cada palavra, diferanciando com espaço.
    const listaPalavras = texto.split(' '); 
    const resultado = {}; //O objeto que guarda as palvaras.
    //objeto[propriedade] = valor;
    listaPalavras.forEach(palavra => {
        if (palavra.length >= 3) {
        const palavraLimpa = limpaPalavras(palavra);
        resultado[palavraLimpa] = (resultado[palavraLimpa] || 0) + 1;    
        }
    });
    return resultado;
}