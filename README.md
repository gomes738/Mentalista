# 🧠 O Mentalista

Um jogo de adivinhação interativo baseado em lógica e eliminação, com uma interface futurista inspirada em terminais *cyberpunk*. O desafio é pensar em uma palavra de 4 letras e deixar que o sistema a decodifique através de um processo de alinhamento de dados em 4 rodadas.

---

## 🚀 Como Funciona o Jogo

O "Mentalista" não adivinha por sorte, mas sim por um algoritmo de **transposição de matrizes**.

1.  **A Escolha:** Você pensa em uma palavra de 4 letras (por exemplo: "CASA").
2.  **As Rodadas:** O jogo consiste em 4 rodadas. Em cada rodada, você deve localizar onde está a letra da sua palavra na grade exibida.
    * **Rodada 1:** Localize a 1ª letra.
    * **Rodada 2:** Localize a 2ª letra.
    * **Rodada 3:** Localize a 3ª letra.
    * **Rodada 4:** Localize a 4ª letra.
3.  **A Seleção:** Você clica no número da coluna onde a letra desejada se encontra.
4.  **A Decodificação:** A cada escolha, o sistema "reembaralha" as letras de uma forma específica. Ao final da 4ª rodada, o algoritmo consegue isolar as letras exatas que você escolheu.

---

## 🛠️ Tecnologias Utilizadas

Este projeto foi construído utilizando:

* **HTML5:** Estrutura semântica.
* **CSS3 (Tailwind CSS):** Estilização moderna, responsiva e efeitos de neon/blur.
* **JavaScript (Vanilla):** Lógica do jogo, manipulação de matrizes e controle de estado da interface.

---

## 📁 Estrutura de Arquivos

* `index.html`: O esqueleto do jogo e os containers das telas.
* `style.css`: Personalizações de estilo, variáveis de cores e animações de fundo.
* `script.js`: Toda a lógica matemática e interação com o usuário.

---

## 🎮 Como Rodar o Projeto Localmente

1.  Faça o download ou clone este repositório:
    ```bash
    git clone [https://github.com/seu-usuario/nome-do-seu-repositorio.git](https://github.com/seu-usuario/nome-do-seu-repositorio.git)
    ```
2.  Navegue até a pasta do projeto.
3.  Abra o arquivo `index.html` em qualquer navegador moderno.
