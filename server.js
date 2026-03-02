const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PASSWORD = "1234"; // şifreyi buradan değiştir

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "login.html"));
});

app.post("/login", (req, res) => {
  if (req.body.password === PASSWORD) {
    fs.appendFileSync("log.txt", new Date() + " giriş yaptı\n");
    res.sendFile(path.join(__dirname, "public", "site.html"));
  } else {
    res.send("Yanlış şifre");
  }
});

app.listen(3000, () => console.log("Sunucu çalışıyor"));