// Barra de progreso simulada
let progreso = 0;
const barra = document.getElementById("progreso");

const intervalo = setInterval(() => {
  if (progreso >= 100) {
    clearInterval(intervalo);
  } else {
    progreso += 1;
    barra.style.width = progreso + "%";
  }
}, 100);

// Interacción con el foco epiléptico
document.querySelector('.foco').addEventListener('click', () => {
  alert("Foco epiléptico detectado: zona con baja elasticidad.");
  document.querySelector('.foco').style.backgroundColor = 'purple';

});

document.querySelectorAll('.sensor').forEach(sensor => {
  sensor.addEventListener('mouseenter', () => {
    const info = sensor.getAttribute('data-info');
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.innerText = info;
    tooltip.style.position = 'absolute';
    tooltip.style.top = sensor.offsetTop - 30 + 'px';
    tooltip.style.left = sensor.offsetLeft + 20 + 'px';
    tooltip.style.backgroundColor = '#fff';
    tooltip.style.color = '#000';
    tooltip.style.padding = '5px';
    tooltip.style.borderRadius = '5px';
    tooltip.style.fontSize = '12px';
    tooltip.style.boxShadow = '0 0 5px rgba(0,0,0,0.3)';
    tooltip.id = 'tooltip';
    document.getElementById('simulador').appendChild(tooltip);
  });

  sensor.addEventListener('mouseleave', () => {
    const tooltip = document.getElementById('tooltip');
    if (tooltip) tooltip.remove();
  });
});