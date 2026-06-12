const API_URL = 'https://brasilapi.com.br/api/banks/v1';

export async function buscarBancoPorCodigo(codigo) {
  const url = `${API_URL}/${codigo}`;
  const resposta = await fetch(url);

  if (!resposta.ok) {
    throw new Error('Banco nao encontrado.');
  }

  return await resposta.json();
}

export { API_URL };
