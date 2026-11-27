import React, { useState, useEffect } from "react";
import "./control-panel.css";
function ControlPanel({
  iniciar,
  iniciarJogo,
  voltarMenu,
  selecionarUmJogador,
  selecionarDoisJogadores,
  numJogadores,
  nickname1,
  setNickname1,
  nickname2,
  setNickname2,
  introduzaNome,
  setIntroduzaNome,
}) {
  const handleIniciarJogo = () => {
    if (
      (numJogadores === 1 && !nickname1) ||
      (numJogadores === 2 && (!nickname1 || !nickname2))
    ) {
      setIntroduzaNome(
        numJogadores === 1
          ? "Introduza o nome do jogador"
          : "Introduza os nomes dos jogadores"
      );
      return;
    }
    setIntroduzaNome("");
    iniciarJogo();
  };
  if (iniciar) {
    return (
      <div className="botaoVoltar">
        <button className="voltar" onClick={voltarMenu}>
          Voltar
        </button>
      </div>
    );
  } else {
    return (
      <section id="panel-control">
        <h1 className="titulo"> Selecione o número de jogadores</h1>
        <div className="nJogadores">
          <button onClick={selecionarUmJogador}> 1 JOGADOR </button>
          <button onClick={selecionarDoisJogadores}> 2 JOGADORES </button>
        </div>

        <div id="inputs">
          {numJogadores === 1 && (
            <div className="jogadores">
              <label htmlFor="nickname1">Nickname do Jogador 1:</label>
              <input
                type="text"
                id="nickname1"
                placeholder="Digite o nickname"
                value={nickname1}
                onChange={(e) => setNickname1(e.target.value)}
              />
            </div>
          )}

          {numJogadores === 2 && (
            <div className="jogadores">
              <label htmlFor="nickname1">Nickname do Jogador 1:</label>
              <input
                type="text"
                id="nickname1"
                placeholder="Digite o nickname"
                value={nickname1}
                onChange={(e) => setNickname1(e.target.value)}
              />

              <label htmlFor="nickname2">Nickname do Jogador 2:</label>
              <input
                type="text"
                id="nickname2"
                placeholder="Digite o nickname"
                value={nickname2}
                onChange={(e) => setNickname2(e.target.value)}
              />
            </div>
          )}

          {introduzaNome && (
            <div className="introduzaNome">{introduzaNome}</div>
          )}
        </div>

        {numJogadores && (
          <button className="botaoIniciar" onClick={handleIniciarJogo}>
            Iniciar Jogo!
          </button>
        )}
      </section>
    );
  }
}

export default ControlPanel;
