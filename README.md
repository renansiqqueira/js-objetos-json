# Relatório de Manipulação de Dados em JavaScript

## Sobre o projeto

Este projeto é um exercício prático com o objetivo de consolidar os conhecimentos adquiridos no curso "JavaScript: conhecendo objetos" na Alura.

Ele simula o processamento de uma lista de dados (como se fosse uma resposta de API) pra gerar um relatório formatado em JSON.

## Habilidades Demonstradas

O projeto utiliza e demonstra o domínio das seguintes funcionalidades e métodos do JavaScript:

* **Estruturas de Dados:** Arrays e Objetos Literais.
* **JSON:** Conversão de Objeto para String JSON (`JSON.stringify`).
* **Métodos de Array de Alta Ordem (High-Order Array Methods):**
    * `Array.prototype.filter()`: Para selecionar elementos baseados em uma condição.
    * `Array.prototype.map()`: Para transformar cada elemento do array em um novo formato.
    * `Array.prototype.sort()`: Para ordenar o resultado final com base em critérios.
* **Lógica de Programação:** Encadeamento de métodos para processamento sequencial de dados.

## Como Executar

O código é simples e pode ser executado em qualquer ambiente Node.js ou diretamente no console de um navegador.

1.  Clone o repositório para sua máquina local.
    ```bash
    git clone [https://github.com/renansiqqueira/js-objetos-json.git]
    ```
2.  Navegue até a pasta do projeto.
3.  Execute o arquivo principal (`gerar-relatorios.js`) usando o Node.js:
    ```bash
    node gerar-relatorios.js
    ```

## Exemplo do Resultado

O script lê uma lista de livros e gera um relatório contendo apenas o `título` e o `autor` dos livros lançados a partir de 1940, ordenados alfabeticamente.

```json
[
  {
    "titulo": "1984",
    "autor": "George Orwell"
  },
  {
    "titulo": "Duna",
    "autor": "Frank Herbert"
  }
]

