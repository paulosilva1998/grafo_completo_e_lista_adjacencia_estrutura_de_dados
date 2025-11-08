/**
 * @param {number[][]} matriz 
 * @returns {boolean} 
 */

function ehGrafoCompleto(matriz) {
  const n = matriz.length;

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (i === j) {
        
        if (matriz[i][j] !== 0) {
          return false;
        }
      } else {
        
        if (matriz[i][j] !== 1) {
          return false;
        }
      }
    }
  }

  return true;
}

const matrizCompleta = [
  [0, 1, 1],
  [1, 0, 1],
  [1, 1, 0]
];

const matrizIncompleta = [
  [0, 1, 0],
  [1, 0, 1],
  [0, 1, 0]
];


const matrizComLoop = [
  [1, 1, 1], 
  [1, 0, 1],
  [1, 1, 0]
];

console.log("A matriz Completa é um grafo completo?", ehGrafoCompleto(matrizCompleta)); 
console.log("A matriz Incompleta é um grafo completo?", ehGrafoCompleto(matrizIncompleta)); 
console.log("A matriz Com Loop é um grafo completo?", ehGrafoCompleto(matrizComLoop)); 