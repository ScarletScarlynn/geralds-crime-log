const canvas = document.getElementById('geraldCanvas');
const ctx = canvas.getContext('2d');

function drawGerald() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // body
  ctx.fillStyle = '#d97745';
  ctx.beginPath();
  ctx.ellipse(200, 220, 60, 70, 0, 0, Math.PI * 2);
  ctx.fill();

  // head
  ctx.beginPath();
  ctx.ellipse(200, 140, 55, 50, 0, 0, Math.PI * 2);
  ctx.fill();

  // ears
  ctx.beginPath();
  ctx.moveTo(160, 100);
  ctx.lineTo(140, 60);
  ctx.lineTo(185, 95);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(240, 100);
  ctx.lineTo(260, 60);
  ctx.lineTo(215, 95);
  ctx.fill();

  // white muzzle
  ctx.fillStyle = '#f8e8d0';
  ctx.beginPath();
  ctx.ellipse(200, 155, 30, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  // eyes deadpan
  ctx.fillStyle = '#2c2c2c';
  ctx.beginPath();
  ctx.arc(182, 135, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(218, 135, 5, 0, Math.PI * 2);
  ctx.fill();

  // half-lidded eyelids
  ctx.strokeStyle = '#2c2c2c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(176, 132);
  ctx.lineTo(188, 132);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(212, 132);
  ctx.lineTo(224, 132);
  ctx.stroke();

  // nose
  ctx.fillStyle = '#3a2c1f';
  ctx.beginPath();
  ctx.arc(200, 148, 4, 0, Math.PI * 2);
  ctx.fill();

  // mouth straight line
  ctx.strokeStyle = '#3a2c1f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(195, 158);
  ctx.lineTo(205, 158);
  ctx.stroke();

  // whiskers
  ctx.beginPath();
  ctx.moveTo(168, 150);
  ctx.lineTo(140, 145);
  ctx.moveTo(168, 157);
  ctx.lineTo(140, 160);
  ctx.moveTo(232, 150);
  ctx.lineTo(260, 145);
  ctx.moveTo(232, 157);
  ctx.lineTo(260, 160);
  ctx.stroke();

  // case file
  ctx.fillStyle = '#d9c9a3';
  ctx.fillRect(150, 200, 60, 45);
  ctx.strokeStyle = '#3a2c1f';
  ctx.lineWidth = 2;
  ctx.strokeRect(150, 200, 60, 45);
  ctx.beginPath();
  ctx.moveTo(160, 215);
  ctx.lineTo(200, 215);
  ctx.moveTo(160, 225);
  ctx.lineTo(200, 225);
  ctx.stroke();

  // arm/paw holding file
  ctx.fillStyle = '#d97745';
  ctx.beginPath();
  ctx.ellipse(155, 210, 12, 15, -0.3, 0, Math.PI * 2);
  ctx.fill();
}

drawGerald();

document.getElementById('crimeForm').addEventListener('submit', (e) => {
  e.preventDefault();
  // crime logging will be wired next
});

const resetBtn = document.getElementById('resetLogBtn');
const caseList = document.getElementById('caseList');
const emptyState = document.getElementById('emptyState');

resetBtn.addEventListener('click', () => {
  caseList.innerHTML = '';
  emptyState.hidden = false;
});