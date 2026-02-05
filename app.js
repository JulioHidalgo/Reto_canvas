// Clase Rectangulo
class Rectangulo {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.ancho = 50;
    this.alto = 25;
    this.color = "black";
  }
}

// Clase Canvas
class Canvas {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext("2d");
  }

  dibujar(rectangulo) {
    this.ctx.fillStyle = rectangulo.color;
    this.ctx.fillRect(
      rectangulo.x,
      rectangulo.y,
      rectangulo.ancho,
      rectangulo.alto
    );
  }

  generarRectanguloAleatorio() {
    const x = Math.random() * (this.canvas.width - 50);
    const y = Math.random() * (this.canvas.height - 25);
    return new Rectangulo(x, y);
  }
}

// Instancia del Canvas
const canvas = new Canvas("lienzo");

// Evento del botón
document.getElementById("btnDibujar").addEventListener("click", () => {
  const rectangulo = canvas.generarRectanguloAleatorio();
  canvas.dibujar(rectangulo);
});
