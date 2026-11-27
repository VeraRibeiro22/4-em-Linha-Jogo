import "./assets/styles/App.css";
import { useEffect, useState } from "react";
import Header from "./components/header/header.component";
import Footer from "./components/footer/footer.component";
import Tabuleiro from "./components/tabuleiro/tabuleiro";
import ControlPanel from "./components/control-panel/control-panel.component";
import PlayerPanel from "./components/playerPanel/playerPanel";
import { COLS, ROWS } from "./constants";

const inicializarTabuleiro = () => { // mete o tabuleiro a null
  const tabuleiro = [];
  for (let i = 0; i < ROWS; i++) {
    const linha = [];
    for (let j = 0; j < COLS; j++) {
      linha.push(null); 
    }
    tabuleiro.push(linha);
  }
  return tabuleiro;
};

function App() { // variaveis de estado
  const [tabuleiro, setTabuleiro] = useState(inicializarTabuleiro());
  const [iniciar, setIniciar] = useState(false);
  const [numJogadores, setNumJogadores] = useState(null);
  const [nickname1, setNickname1] = useState("");
  const [nickname2, setNickname2] = useState("");
  const [introduzaNome, setIntroduzaNome] = useState("");
  const [celulasEspeciais, setCelulasEspeciais] = useState([]);
  const [celulaEspecial, setCelulaEspecial] = useState(false);
  const [jogadorAtual, setJogadorAtual] = useState(null);
  const [coresJogadores, setCoresJogadores] = useState([]);
  const [mensagemVencedor, setMensagemVencedor] = useState("");
  const [jogoFinalizado, setJogoFinalizado] = useState(false);
  const [posicoesVencedoras, setPosicoesVencedoras] = useState([]);
  const [indiceBot, setIndiceBot] = useState(null);
  const [botJogando, setBotJogando] = useState(false);

  function mudaJogador() { 
    setJogadorAtual((prevJogador) => (prevJogador === 0 ? 1 : 0));
  }

  const geraCelulasEspeciais = (rows, cols) => {
    const especiais = [];
    const total = 5;
    while (especiais.length < total) { //vai executar enquanto nao houver 5 celulas especiais
      const linha = Math.floor(Math.random() * rows); //escolhe aleatoriamente a linha
      const coluna = Math.floor(Math.random() * cols); //escolhe aleatoriamente a coluna
      const posicao = { linha, coluna }; //posicao aleatoria 

      let existe = false;
      for (let i = 0; i < especiais.length; i++) {
        if (
          especiais[i].linha === posicao.linha &&
          especiais[i].coluna === posicao.coluna
        ) {
          existe = true;  // verifica se a celula aleatoria escolhida já existe (já é uma celula especial)
          break;
        }
      }
      if (!existe) {
        especiais.push(posicao); // se nao existir adiciona ao array de especiais
      }
    }
    return especiais;
  };
  function iniciarJogo() {
    const jogadorInicial = Math.random() < 0.5 ? 0 : 1; 
    const cor1 = Math.random() < 0.5 ? "lightpink" : "lightblue";
    const cor2 = cor1 === "lightpink" ? "lightblue" : "lightpink";

    setCoresJogadores([cor1, cor2]);
    setTabuleiro(inicializarTabuleiro());
    setCelulasEspeciais(geraCelulasEspeciais(ROWS, COLS));
    setMensagemVencedor("");
    setJogoFinalizado(false);
    setPosicoesVencedoras([]);
    setJogadorAtual(jogadorInicial);
    setIniciar(true);
  }
  const selecionarUmJogador = () => {
    setNumJogadores(1);
    setNickname1("");
    setNickname2("Bot");
    setIntroduzaNome(""); 
  };

  const selecionarDoisJogadores = () => {
    setNumJogadores(2);
    setNickname1("");
    setNickname2("");
    setIntroduzaNome("");
  };

  function voltarMenu() { //se carregamos no botao voltar, volta para o menu
    setIniciar(false);
  }
  function verificaVencedor(tabuleiro, jogador) {
    for (let linha = 0; linha < ROWS; linha++) {
      for (let col = 0; col < COLS; col++) {
        if (tabuleiro[linha][col] === jogador) {
          if (
            col + 3 < COLS && // horizontal
            tabuleiro[linha][col + 1] === jogador &&
            tabuleiro[linha][col + 2] === jogador &&
            tabuleiro[linha][col + 3] === jogador
          ) {
            return [
              [linha, col],
              [linha, col + 1],
              [linha, col + 2],
              [linha, col + 3],
            ];
          }
          if (
            linha + 3 < ROWS && // vertical
            tabuleiro[linha + 1][col] === jogador &&
            tabuleiro[linha + 2][col] === jogador &&
            tabuleiro[linha + 3][col] === jogador
          ) {
            return [
              [linha, col],
              [linha + 1, col],
              [linha + 2, col],
              [linha + 3, col],
            ];
          }
          if (
            linha + 3 < ROWS &&
            col + 3 < COLS && // diagonal para baixo direita
            tabuleiro[linha + 1][col + 1] === jogador &&
            tabuleiro[linha + 2][col + 2] === jogador &&
            tabuleiro[linha + 3][col + 3] === jogador
          ) {
            return [
              [linha, col],
              [linha + 1, col + 1],
              [linha + 2, col + 2],
              [linha + 3, col + 3],
            ];
          }
          if (
            linha - 3 >= 0 &&
            col + 3 < COLS && // diagonal para cima direita
            tabuleiro[linha - 1][col + 1] === jogador &&
            tabuleiro[linha - 2][col + 2] === jogador &&
            tabuleiro[linha - 3][col + 3] === jogador
          ) {
            return [
              [linha, col],
              [linha - 1, col + 1],
              [linha - 2, col + 2],
              [linha - 3, col + 3],
            ];
          }
        }
      }
    }
    return null;
  }

  useEffect(() => {
    if (nickname2 === "Bot") {
      setIndiceBot(1);
    } else {
      setIndiceBot(0);
    }
  }, [nickname2]);

  useEffect(() => {
    function jogadaBot() {
      const jogadorBot = indiceBot;
      const jogadorHumano = jogadorBot === 0 ? 1 : 0;

      const novoTabuleiro = tabuleiro.map((row) => [...row]); // copiar o tabuleiro

      function jogadaEstrategica(jogador) {
        for (let col = 0; col < COLS; col++) {
          for (let linha = ROWS - 1; linha >= 0; linha--) {
            if (novoTabuleiro[linha][col] === null) {
              novoTabuleiro[linha][col] = jogador; //simula uma jogada 
              const resultado = verificaVencedor(novoTabuleiro, jogador); // Para verificar se a jogada simulada seria uma vitoria
              novoTabuleiro[linha][col] = null; // desfaz jogada simulada
              if (resultado) { 
                return col; // retorna a coluna que permite ganhar ou bloquear
              }
              break;
            }
          }
        }
        return null;
      }

      let colunaParaJogar = jogadaEstrategica(jogadorBot); // tenta ganhar
      if (colunaParaJogar === null) { 
        //se nao pode ganhar, tenta bloquear
        colunaParaJogar = jogadaEstrategica(jogadorHumano);
      }
      //joga aleatoriamente se nao puder bloquear nem ganhar
      if (colunaParaJogar === null) {
        const colunasDisponiveis = [];
        for (let col = 0; col < COLS; col++) {
          if (tabuleiro[0][col] === null) {
            colunasDisponiveis.push(col);
          }
        }
        if (colunasDisponiveis.length > 0) {
          colunaParaJogar =
            colunasDisponiveis[
              Math.floor(Math.random() * colunasDisponiveis.length)
            ];
        }
      }

      if (colunaParaJogar !== null) {
        inserePeca(colunaParaJogar);
        setBotJogando(false);
      }
    }
    if (
      iniciar &&
      !jogoFinalizado &&
      numJogadores === 1 &&
      jogadorAtual === indiceBot
    ) {
      setBotJogando(true);
      const timeoutBot = setTimeout(() => {
        jogadaBot();
      }, 2000); // tempo para o bot
      return () => clearTimeout(timeoutBot);
    }
  }, [
    jogadorAtual,
    iniciar,
    jogoFinalizado,
    numJogadores,
    indiceBot,
    tabuleiro,
  ]);

  function inserePeca(coluna) {
    if (jogoFinalizado || botJogando) return;

    const novoTabuleiro = tabuleiro.map((linha) => [...linha]); // copia do tabuleiro
    let jogarNovamente = false;

    for (let linha = ROWS - 1; linha >= 0; linha--) {
      if (novoTabuleiro[linha][coluna] === null) {
        novoTabuleiro[linha][coluna] = jogadorAtual;
        setTabuleiro(novoTabuleiro); // atualiza o estado do tabuleiro

        let celulaEspecial = false; // Inicia como "não encontrada"
        // Percorre o array
        for (let i = 0; i < celulasEspeciais.length; i++) {
          const celula = celulasEspeciais[i];
          if (celula.linha === linha && celula.coluna === coluna) {
            celulaEspecial = true; // Encontrou!
            break; // Sai
          }
        }
        setCelulaEspecial(celulaEspecial);

        const resultado = verificaVencedor(novoTabuleiro, jogadorAtual);

        if (resultado) {
          setJogoFinalizado(true);
          const nomeVencedor = jogadorAtual === 0 ? nickname1 : nickname2;
          setMensagemVencedor(`${nomeVencedor} venceu!`);
          setPosicoesVencedoras(resultado);
          return;
        } else {
          if (!celulaEspecial) {
            mudaJogador(); // troca jogador
          } else {
            jogarNovamente = true;
          }
        }
        break;
      }
    }

    let tabuleiroCheio = true; // Assume que está cheio até provar o contrário
    for (let i = 0; i < novoTabuleiro.length; i++) {
      for (let j = 0; j < novoTabuleiro[i].length; j++) {
        if (novoTabuleiro[i][j] === null) {
          tabuleiroCheio = false; // Se encontrar um null, marca como não cheio
          break;
        }
      }
      if (!tabuleiroCheio) break; // Sai  se já souber que não está cheio
    }

    if (tabuleiroCheio) {
      setJogoFinalizado(true);
      setMensagemVencedor("Empate");
    }
  }

  return (
    <div id="container">
      <Header />
      <main>
        <ControlPanel
          iniciar={iniciar}
          iniciarJogo={iniciarJogo}
          voltarMenu={voltarMenu}
          selecionarUmJogador={selecionarUmJogador}
          selecionarDoisJogadores={selecionarDoisJogadores}
          numJogadores={numJogadores}
          nickname1={nickname1}
          setNickname1={setNickname1}
          nickname2={nickname2}
          setNickname2={setNickname2}
          introduzaNome={introduzaNome}
          setIntroduzaNome={setIntroduzaNome}
        />
        <Tabuleiro
          iniciar={iniciar}
          celulasEspeciais={celulasEspeciais}
          jogadorAtual={jogadorAtual}
          coresJogadores={coresJogadores}
          tabuleiro={tabuleiro}
          mensagemVencedor={mensagemVencedor}
          jogoFinalizado={jogoFinalizado}
          posicoesVencedoras={posicoesVencedoras}
          iniciarJogo={iniciarJogo}
          inserePeca={inserePeca}
        />
        <PlayerPanel
          iniciar={iniciar}
          nickname1={nickname1}
          nickname2={nickname2}
          coresJogadores={coresJogadores}
          jogadorAtual={jogadorAtual}
          jogoFinalizado={jogoFinalizado}
          setJogadorAtual={setJogadorAtual}
          celulaEspecial={celulaEspecial}
          setCelulaEspecial={setCelulaEspecial}
        />
      </main>
      <Footer />
    </div>
  );
}
export default App;
