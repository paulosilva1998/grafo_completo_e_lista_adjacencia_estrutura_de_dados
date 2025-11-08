/**
 * @param {number} numVertices 
 * @param {number[][]} arestas 
 * @returns {object} 
 */

function construirListaAdjacencia(numVertices, arestas) {
  const listaAdjacencia = {};

  for (let i = 0; i < numVertices; i++) {
    listaAdjacencia[i] = [];
  }

  for (const aresta of arestas) {
    const [u, v] = aresta;

    if (!listaAdjacencia[u].includes(v)) {
      listaAdjacencia[u].push(v);
    }
    if (!listaAdjacencia[v].includes(u)) {
      listaAdjacencia[v].push(u);
    }
  }

  return listaAdjacencia;
}

const numVertices = 5;
const arestas = [
  [0, 1],
  [0, 4],
  [1, 2],
  [1, 3],
  [1, 4],
  [2, 3],
  [3, 4]
];

const minhaLista = construirListaAdjacencia(numVertices, arestas);
console.log(minhaLista);