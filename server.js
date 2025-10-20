// server.js
import express from "express";
import fs from "fs";
import cors from "cors";

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(".")); // serve seus arquivos HTML/CSS/JS

// Rota para receber o formulário
app.post("/api/form", (req, res) => {
  const { name, contact, device } = req.body;

  if (!name || !contact || !device) {
    return res.status(400).json({ error: "Campos obrigatórios ausentes" });
  }

  const newLead = {
    name,
    contact,
    device,
    date: new Date().toLocaleString(),
  };

  // Lê o arquivo existente ou cria um novo
  let leads = [];
  if (fs.existsSync("leads.json")) {
    const data = fs.readFileSync("leads.json");
    leads = JSON.parse(data);
  }

  leads.push(newLead);
  fs.writeFileSync("leads.json", JSON.stringify(leads, null, 2));

  console.log("✅ Novo lead recebido:", newLead);
  res.json({ success: true, message: "Lead salvo com sucesso!" });
});

// Inicia o servidor
app.listen(PORT, () =>
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`)
);
