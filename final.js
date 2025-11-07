const campo = document.getElementById('campoTexto');
const botao = document.getElementById('btnAdicionar');
const container = document.getElementById('container');


botao.addEventListener('click', function() {
  const valorDigitado = campo.value;
  if (valorDigitado.trim() === '') {
    alert('Por favor, digite algo antes de adicionar.');
    return;
  }
  const novoParagrafo = document.createElement('p');
  novoParagrafo.textContent = valorDigitado;
  container.appendChild(novoParagrafo);
  botao.style.backgroundColor = '#28a745';
  campo.value = '';
});

