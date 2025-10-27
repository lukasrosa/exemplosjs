
const swap = (vetor, i, j) => {
  const tmp = vetor[i];
  vetor[i] = vetor[j];
  vetor[j] = tmp;
};

const shuffle = (vetor, qtdTrocas = 100) => {
  const n = vetor.length;
  for (let k = 0; k < qtdTrocas; k++) {
    const i = Math.floor(Math.random() * n);
    const j = Math.floor(Math.random() * n);
    swap(vetor, i, j);
  }
  return vetor;
};

const bubble_sort = (vetor) => {
  const n = vetor.length;
  const a = vetor.slice();
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
      if (a[j] > a[j + 1]) {
        swap(a, j, j + 1);
      }
    }
  }
  return a;
};

const selection_sort = (vetor) => {
  const n = vetor.length;
  const a = vetor.slice();
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (a[j] < a[minIdx]) minIdx = j;
    }
    if (minIdx !== i) swap(a, i, minIdx);
  }
  return a;
};

const quick_sort = (vetor, ini = 0, fim = vetor.length - 1) => {
  const a = vetor;
  const _qs = (arr, l, r) => {
    if (l < r) {
      const p = particionamento(arr, l, r);
      _qs(arr, l, p - 1);
      _qs(arr, p + 1, r);
    }
  };
  _qs(a, ini, fim);
  return a;
};

const particionamento = (vetor, ini, fim) => {
  const a = vetor;
  const pivot = a[fim];
  let i = ini;
  for (let j = ini; j < fim; j++) {
    if (a[j] < pivot) {
      swap(a, i, j);
      i++;
    }
  }
  swap(a, i, fim);
  return i;
};