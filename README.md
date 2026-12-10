# Quiz na Nuvem

Jogo de perguntas e respostas para o fim da apresentação do Grupo 5 (Escola na Nuvem).
São 15 perguntas de múltipla escolha sobre os 13 serviços da AWS mostrados nos slides.

## Como abrir na hora da apresentação

Dê dois cliques em `Quiz na Nuvem.html`, na pasta acima desta. É um arquivo único: não precisa
de servidor nem de internet. Aperte `F11` para tela cheia.

## Como jogar

- `A`, `B`, `C`, `D` (ou `1` a `4`) escolhem a alternativa; `Enter` confirma e avança.
- Três ajudas, uma vez cada: **Eliminar duas**, **Votação da turma** e **Ajuda da turma**
  (cronômetro de 20 s para a sala debater).
- **Votação da turma**: a turma vota pelo chat, falando ou levantando a mão, e quem apresenta
  registra cada voto com `A`, `B`, `C`, `D` (`Shift` + letra tira um voto). O placar aparece ao
  vivo; `Enter` encerra e a porcentagem fica em cada alternativa. Na mesma pergunta dá para reabrir.
- **Modo turma**: errar não encerra o jogo. **Modo desafio**: errou, acabou.
- Cada pergunta vale mais que a anterior; acertando as 15, a soma dá 1 milhão de pontos.

## Como mexer no código

```powershell
npm install
npm run dev
```

O endereço aparece no terminal (normalmente http://localhost:5173).

- As perguntas, as explicações e os pontos ficam em `src/data/questions.js`.
- A lógica do jogo fica em `src/game/reducer.js`; as telas, em `src/components/`.

Para gerar de novo o arquivo único depois de alterar algo:

```powershell
npm run build
Copy-Item dist\index.html "..\Quiz na Nuvem.html"
```

Os ícones dos serviços vêm do pacote oficial AWS Architecture Icons
(https://aws.amazon.com/architecture/icons/).
