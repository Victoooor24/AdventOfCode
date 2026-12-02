const texto = ` Tu lista de numeros`;

const arrayNum = texto.trim().split("\n").map(Number);

let mapNumeros = new Map();

for (const numero of arrayNum) {
    if (mapNumeros.has(numero)) {
        mapNumeros.set(numero, mapNumeros.get(numero) + 1);
    } else {
        mapNumeros.set(numero, 1);
    }
}

const pares = Array.from(mapNumeros);

function top3(pares, mayor) {

    const copia = Array.from(pares);
    if (mayor) {
        copia.sort((a, b) => b[1] - a[1]);
    } else {
        copia.sort((a, b) => a[1] - b[1]);
    }
    return copia.slice(0, 3);
}

console.log(top3(pares, true));
console.log(top3(pares, false));