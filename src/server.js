const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");

dotenv.config();

const app = express();

// conectar no banco
connectDB();

// middleware para JSON
app.use(express.json());

// rota inicial
app.get("/", (req, res) => {
  res.send("API rodando!");
});

// rotas de usuário
app.use("/users", userRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});