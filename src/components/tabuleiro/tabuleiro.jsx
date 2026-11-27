import React, { useState } from "react";
import "./tabuleiro.css";
import { ICOLS, IROWS } from "../../constants";
import Peca from "../peca/peca";

function Tabuleiro({
  iniciar,
  celulasEspeciais,
  jogadorAtual,
  coresJogadores,
  tabuleiro,
  mensagemVencedor,
  jogoFinalizado,
  posicoesVencedoras,
  iniciarJogo,
  inserePeca,
}) {
  const [colunaAtiva, setColunaAtiva] = useState(null); // variavel de estado

  const classCorMensagem =
    mensagemVencedor === "Empate" ? " empate" : coresJogadores[jogadorAtual]; //define  cor da mensagem

  function geraTabuleiro() {
    return (
      <>
        {ICOLS.map((coluna) => ( //gera as colunas
          <div 
            className="colunas"
            key={coluna}
            onMouseOver={() => setColunaAtiva(coluna)}
            onMouseOut={() => setColunaAtiva(null)}
            onClick={() => inserePeca(coluna)} // insere a peca
          >
            {IROWS.map((linha) => ( // gera as linhas 
              <Peca
                key={`${linha}-${coluna}`}
                linha={linha}
                coluna={coluna}
                tabuleiro={tabuleiro}
                coresJogadores={coresJogadores}
                celulasEspeciais={celulasEspeciais}
                posicoesVencedoras={posicoesVencedoras}
              />
            ))}
          </div>
        ))}
      </>
    );
  }

  function geraPecasEscondidas() {
    if (jogoFinalizado) return null; // se ja acabou, retorna null

    return ICOLS.map((i) => ( // gera as peças escondidas em cada coluna
      <div
        key={i}
        className={`pecaEscondida 
            ${
              colunaAtiva === i ? ` ativa ${coresJogadores[jogadorAtual]}` : ""
            }`}
      />
    ));
  }

  return ( 
    iniciar && ( 
      <div className="tabuleiroTotal">
        {jogoFinalizado && ( //se o jogo acabar, mostra a mensagem de vencedor 
          <div className="fimJogo">
            <div className={`mensagemVencedor ${classCorMensagem}`}> 
              {mensagemVencedor}
            </div>
            <button onClick={iniciarJogo}> Jogar novamente </button>   
          </div> 
        )} 
        <div className="pecasEscondidas">{geraPecasEscondidas()}</div>
        <div className="tabuleiro">{geraTabuleiro()}</div>
      </div> 
    )
  );
}

export default Tabuleiro;
