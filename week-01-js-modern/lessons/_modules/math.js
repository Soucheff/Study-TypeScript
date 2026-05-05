// Módulo: utilitários matemáticos. Note os `export`.

export function somar(a, b) {
  return a + b;
}

export function media(numeros) {
  if (numeros.length === 0) return 0;
  return numeros.reduce((acc, n) => acc + n, 0) / numeros.length;
}

// Constantes também podem ser exportadas:
export const PI = 3.14159;

// `default export` (apenas UM por arquivo). Costuma carregar a "ideia principal".
export default function multiplicar(a, b) {
  return a * b;
}
