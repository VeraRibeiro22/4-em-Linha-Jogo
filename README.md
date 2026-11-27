# 🔴🔵 4 em Linha — Trabalho Prático de LS

Jogo clássico **4 em Linha** desenvolvido em **React** no âmbito da unidade curricular de **Linguagens Script (LS)**.

## 📌 Funcionalidades

- **Modos de Jogo:**
  - **1 Jogador vs Bot:** partida contra jogador automático (`botJogando`).
  - **2 Jogadores:** partida local entre dois jogadores com definição de *nicknames*.
- **Início Aleatório:** sorteio automático do jogador inicial e das cores das peças (`lightpink` e `lightblue`).
- **Células Especiais:** geração aleatória de 5 células especiais no tabuleiro a cada nova partida.
- **Deteção de Vitória:** verificação automática de alinhamentos vencedores com destaque das posições vencedoras e mensagem final.
- **Painéis Interativos:** painel de controlo da partida, painel de jogadores e tabuleiro com peças individuais.

## 📁 Estrutura do Projeto

```text
├── Relatório LS.pdf       # Relatório técnico do trabalho prático
├── public/                # Ficheiros públicos e index.html
└── src/
    ├── assets/styles/     # Folhas de estilo globais (App.css, index.css)
    ├── components/
    │   ├── control-panel/ # Painel de controlo e configuração do jogo
    │   ├── footer/        # Rodapé da aplicação
    │   ├── header/        # Cabeçalho da aplicação
    │   ├── peca/          # Componente individual de cada peça
    │   ├── playerPanel/   # Painel com estado e turno dos jogadores
    │   └── tabuleiro/     # Grelha principal do tabuleiro 4 em Linha
    ├── constants/         # Constantes do tabuleiro (ROWS, COLS)
    ├── helpers/           # Funções auxiliares
    ├── App.js             # Lógica principal e gestão de estado do jogo
    └── index.js           # Ponto de entrada da aplicação React
```

## 🚀 Como Executar

1. Instalar as dependências:
   ```bash
   npm install
   ```
2. Iniciar o servidor de desenvolvimento:
   ```bash
   npm start
   ```
3. Abrir [http://localhost:3000](http://localhost:3000) no browser.
