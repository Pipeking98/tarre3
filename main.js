console.log("soy el mejor del mundo")
const obtenerValores = () => {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);
  return { num1, num2 };
};

const mostrarResultado = (res) => {
  document.getElementById("resultado").textContent = "Resultado: " + res;
};

const sumar = () => {
  const { num1, num2 } = obtenerValores();
  mostrarResultado(num1 + num2);
};

const restar = () => {
  const { num1, num2 } = obtenerValores();
  mostrarResultado(num1 - num2);
};

const multiplicar = () => {
  const { num1, num2 } = obtenerValores();
  mostrarResultado(num1 * num2);
};

const dividir = () => {
  const { num1, num2 } = obtenerValores();

  if (num2 === 0) {
    mostrarResultado("No se puede dividir entre 0");
  } else {
    mostrarResultado(num1 / num2);
  }
};