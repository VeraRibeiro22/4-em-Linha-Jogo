import React, { useState } from "react";
import "./peca.css";

function Peca({
  linha,
  coluna,
  tabuleiro,
  coresJogadores,
  celulasEspeciais,
  posicoesVencedoras,
}) {
  const jogador = tabuleiro[linha][coluna];

  //verifica se  e peca especial
  let pecaEspecial = false;
  for (let i = 0; i < celulasEspeciais.length; i++) {
    const c = celulasEspeciais[i];
    if (c.linha === linha && c.coluna === coluna) {
      pecaEspecial = true;
      break; // Encontrou peça especial
    }
  }

  //verifica se e peca vencedora
  let pecaVencedora = false;
  for (let i = 0; i < posicoesVencedoras.length; i++) {
    const [l, c] = posicoesVencedoras[i];
    if (l === linha && c === coluna) {
      pecaVencedora = true;
      break; // É uma peça vencedora
    }
  }

  const classEspecial = pecaEspecial ? " pecaEspecial " : "";
  const classVencedora = pecaVencedora ? " pecaVencedora " : "";

  return (
    <div
      className={`peca ${classEspecial}  ${classVencedora} ${coresJogadores[jogador]}`}
    />
  );
}
export default Peca;
