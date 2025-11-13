function login(event) {
  event.preventDefault();
  const usuario = document.getElementById('usuario').value;
  const senha = document.getElementById('senha').value;

  if (usuario === 'carol' && senha === '123') {
    window.location.href = 'produtos1.html';
  } else {
    alert('Usuário ou senha incorretos!');
  }
}
