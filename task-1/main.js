const drawBtn = document.getElementById("submit");
const colorPicker = document.getElementById("color");
const canvas = document.querySelector("canvas");

const ctx = canvas.getContext("2d");

function drawRandomCircles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const color = colorPicker.value;
  const numberOfCircles = 150;

  for (let i = 0; i < numberOfCircles; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;

    ctx.beginPath();
    ctx.arc(x, y, 7, 0, Math.PI * 2);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

drawBtn.addEventListener("click", drawRandomCircles);
