const instrucciones = `Tu cadena de letras`;

const colores = "roygbv";

let posicionRobot = 0;
let distanciaTotal = 0;

for (const letra of instrucciones) {
    let posicionDestino = colores.indexOf(letra);
    console.log(posicionDestino);
    let distancia = posicionDestino - posicionRobot;
    if (distancia <= 0) {
        distancia += 6;
    }
    distanciaTotal += distancia;
    posicionRobot = posicionDestino;
}
// console.log(distanciaTotal);