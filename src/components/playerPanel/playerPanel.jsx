import { useState, useEffect } from "react";
import "./playerPanel.css";

function PlayerPanel({
  nickname1,
  nickname2,
  iniciar,
  coresJogadores,
  jogadorAtual,
  jogoFinalizado,
  setJogadorAtual,
  celulaEspecial,
  setCelulaEspecial,
}) {
  const jogadorAtualNome = jogadorAtual === 0 ? nickname1 : nickname2;
  const corFrase = coresJogadores
    ? coresJogadores[jogadorAtual]
    : "transparent";
  const [tempo1, setTempo1] = useState(10);
  const [tempo2, setTempo2] = useState(10);

  useEffect(() => {
    if (!iniciar || jogoFinalizado) return;
    if (jogadorAtual === 0) setTempo1(10);
    else setTempo2(10);

    if (celulaEspecial) {
      if (jogadorAtual === 0) setTempo1(10);
      else setTempo2(10);
      setCelulaEspecial(false);
      return;
    }

    const intervalo = setInterval(() => {
      if (jogadorAtual === 0) {
        setTempo1((t) => {
          if (t > 1) return t - 1;
          if (t === 1) {
            setJogadorAtual(1);
            return 0;
          }
          return 0;
        });
      } else {
        setTempo2((t) => {
          if (t > 1) return t - 1;
          if (t === 1) {
            setJogadorAtual(0);
            return 0;
          }
          return 0;
        });
      }
    }, 1000);
    return () => clearInterval(intervalo);
  }, [
    jogadorAtual,
    iniciar,
    jogoFinalizado,
    celulaEspecial,
    setCelulaEspecial,
    setJogadorAtual,
  ]);

  if (iniciar) {
    return (
      <div className="playersBox">
        <div
          className={`playerEsquerda 
                      ${jogadorAtual === 0 ? " jogadorAtual" : " outroJogador"} 
                     `}
        >
          <p className="nomeJogador1">{nickname1}</p>
          <p className="tempoJogador1">
            {jogadorAtual === 0 && !jogoFinalizado ? `Tempo: ${tempo1}s` : ""}
          </p>
        </div>

        <div className="estadoJogo" style={{ color: corFrase }}>
          {/* Exibe o nome do jogador atual ou a mensagem de vencedor/empate */}
          {iniciar && !jogoFinalizado ? (
            <>É a vez de: {jogadorAtualNome} !</>
          ) : (
            <></>
          )}
        </div>
        <div
          className={`playerDireita ${
            jogadorAtual === 1 ? " jogadorAtual" : " outroJogador"
          } `}
        >
          <p className="nomeJogador2">{nickname2}</p>
          <p className="tempoJogador2">
            {jogadorAtual === 1 && !jogoFinalizado ? `Tempo: ${tempo2}s` : ""}
          </p>
        </div>
      </div>
    );
  }
}
export default PlayerPanel;
