# QuizEle ⚡

Aplicação de quiz interativo sobre **Engenharia Elétrica**, desenvolvida em **React**, com perguntas de múltipla escolha e seleção aleatória a cada partida.

O projeto apresenta uma interface simples e responsiva, onde o usuário responde 5 perguntas técnicas aleatórias e recebe sua pontuação no final.

---

## 🚀 Demonstração

![Quiz Preview](https://github.com/vitor-souza-ime/quizele/assets/preview.png)  
*(Exemplo ilustrativo da interface do quiz)*

---

## 📂 Estrutura do Repositório

```

quizele/
├── main.js      # Código principal do quiz
├── package.json # Dependências do projeto
└── README.md    # Este arquivo

````

---

## 📋 Funcionalidades

- Seleção **aleatória** de 5 perguntas por partida.
- Perguntas e respostas sobre **conceitos básicos e intermediários** de Engenharia Elétrica.
- Interface amigável com **feedback visual**.
- Sistema de pontuação no final do quiz.
- Opção para **jogar novamente** ou **voltar à tela inicial**.

---

## 🛠️ Tecnologias Utilizadas

- [React](https://react.dev/)
- JavaScript (ES6+)
- CSS inline para estilização
- HTML5

---

## 📦 Instalação e Execução

### 1️⃣ Clone o repositório
```bash
git clone https://github.com/vitor-souza-ime/quizele.git
cd quizele
````

### 2️⃣ Instale as dependências

```bash
npm install
```

### 3️⃣ Execute a aplicação

```bash
npm start
```

O projeto será aberto no navegador em:

```
http://localhost:3000
```

---

## 📄 Uso

1. Clique em **"Jogar"** na tela inicial.
2. Responda as perguntas clicando na alternativa desejada.
3. Ao final, veja seu resultado e escolha entre **jogar novamente** ou **voltar para a tela inicial**.

---

## 🖼️ Exemplo de Pergunta

```
Pergunta: Qual a unidade de resistência elétrica?
A) Ohm
B) Volt
C) Ampere
D) Watt
E) Henry
```

---

## 📌 Personalização

* Você pode **editar ou adicionar novas perguntas** no array `QUESTIONS` dentro do arquivo `main.js`.
* Pode alterar a quantidade de perguntas sorteadas modificando o valor `5` na função:

```js
getRandomQuestions(QUESTIONS, 5);
```

---

## 📜 Licença

Este projeto é distribuído sob a licença MIT.
Sinta-se livre para usar, modificar e compartilhar.

---
