function verificarLogin() {
  const usuario = document.getElementById("usuario").value.trim();
  const senha = document.getElementById("senha").value.trim();
  const resultado = document.getElementById("resultado-login");
  // Definir usuário e senha corretos
  const usuarioCorreto = "Elisa Mostafa";
  const senhaCorreta = "123456";
  if (usuario === usuarioCorreto && senha === senhaCorreta) {
    resultado.textContent = "Login bem-sucedido! Redirecionando...";
    resultado.style.color = "green";
    // Redirecionar para outra página
    setTimeout(() => {
      window.location.href = "Pagina.html"; // Página de destino
    }, 2000);
  } else {
    resultado.textContent = "Erro: Usuário ou senha incorretos.";
    resultado.style.color = "red";
  }
 }