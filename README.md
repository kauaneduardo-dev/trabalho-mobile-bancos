# Trabalho Mobile - Consulta de Bancos

Aplicativo feito em React Native com Expo para consultar dados de bancos pela BrasilAPI.

## O que o app faz

- Recebe o codigo de compensacao de um banco.
- Busca os dados na rota da BrasilAPI.
- Mostra nome, nome completo, codigo e ISPB.
- Mostra erro em vermelho quando o banco nao e encontrado.

## Arquitetura

A chamada da API fica separada da tela no arquivo:

```txt
src/repositories/BankRepository.js
```

Isso deixa a interface em `App.js` e o acesso aos dados no Repository.

## Como rodar

```bash
npm install
npm start
```

Ou, no Windows, abra:

```txt
start-expo-sdk54.bat
```

Depois escaneie o QR Code pelo Expo Go.

## Testes simples

- Digite `1` ou `001` para buscar Banco do Brasil.
- Digite `999999` para testar a mensagem de erro.
