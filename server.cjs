const express = require("express");
const path = require("node:path");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.disable("x-powered-by");

app.get(["/", "/index.html"], (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/projects.js", (req, res) => {
  res.sendFile(path.join(__dirname, "projects.js"));
});

app.get("/scene.js", (req, res) => {
  res.sendFile(path.join(__dirname, "scene.js"));
});

app.get("/tex.js", (req, res) => {
  res.sendFile(path.join(__dirname, "tex.js"));
});

app.use(
  "/img",
  express.static(path.join(__dirname, "img"), {
    index: false,
    dotfiles: "deny"
  })
);

app.get("/healthz", (req, res) => {
  res.status(200).json({
    status: "ok",
    uptime: process.uptime()
  });
});

app.use((req, res) => {
  res.status(404).send("Page not found");
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Joel Portfolio running on port ${PORT}`);
});