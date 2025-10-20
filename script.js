document.getElementById("leadForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const contact = document.getElementById("contact").value;
  const device = document.getElementById("device").value;

  // Cria mensagem na tela
  const msgBox = document.createElement("div");
  msgBox.textContent = "⏳ Você está sendo direcionado para nosso atendimento...";
  msgBox.style.position = "fixed";
  msgBox.style.top = "50%";
  msgBox.style.left = "50%";
  msgBox.style.transform = "translate(-50%, -50%)";
  msgBox.style.background = "rgba(0, 0, 0, 0.85)";
  msgBox.style.color = "#fff";
  msgBox.style.padding = "20px 30px";
  msgBox.style.borderRadius = "10px";
  msgBox.style.fontSize = "1.2rem";
  msgBox.style.zIndex = "9999";
  msgBox.style.textAlign = "center";
  document.body.appendChild(msgBox);

  try {
    await fetch("http://localhost:3000/api/form", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, contact, device }),
    });
  } catch (error) {
    console.error("Erro ao salvar lead:", error);
  }

  // Monta a mensagem e direciona após 2 segundos
  const message = encodeURIComponent(
    `Olá! Sou ${name}. Gostaria de informações sobre o teste grátis para assistir no ${device}.`
  );
  setTimeout(() => {
    window.location.href = `https://wa.me/5571986009184?text=${message}`;
    msgBox.remove();
  }, 2000);
});
