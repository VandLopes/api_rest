import express from "express";
import colecaoUF from "./dados.js";

const app = express();

const buscarUfsPorNome = (nomeUF) => {
  return colecaoUF.filter((uf) =>
    uf.nome.toLowerCase().includes(nomeUF.toLowerCase())
  );
};

app.get("/ufs", (req, res) => {
  const nomeUF = req.query.busca;
  const resultado = nomeUF ? buscarUfsPorNome(nomeUF) : colecaoUF;

  if (resultado.length > 0) {
    res.json(resultado);
  } else {
    res.status(404).send({ "Erro ": "Nenhuma UF encontrada" });
  }
});

app.get("/ufs/:iduf", (req, res) => {
  const idUF = parseInt(req.params.iduf);

  if (isNaN(idUF)) {
    return res.status(400).send({ erro: "Requisição inválida" });
  }

  const uf = colecaoUF.find((u) => u.id === idUF);

  if (!uf) {
    return res.status(404).send({ erro: "UF não encontrada" });
  }

  res.json(uf);
});

app.listen(8080, () => {
  console.log("Servidor iniciado na porta 8080");
});
