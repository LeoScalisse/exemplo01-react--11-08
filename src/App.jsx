import React from 'react'

const App = () => {
  // Declarando variáveis - em cima do return é JS

  let nome = "fiap";
  // console.log(typeof nome);


  function soma(valor1, valor2) {
    return valor1 + valor2;
  }

  const mutiplicar = (valor3,valor4) => {return valor3 * valor4}

  function potencia(base, expoente){
    return base ** expoente;
  }



  return (
    // Fragments - Html dentro do fragments
    <>
    <h1>Seja bem-vindo {nome}</h1>
    <br/>
    <p> A soma dos valores é: {soma(40,6)}</p>
    <br/>
    <p>A multiplicação dos valores é: {mutiplicar(5,4)}</p>
    <br/>
    <p>A potencia do número 5 elevado a 4 é: {potencia(5,4)}</p>
    </>
  )
}

export default App
