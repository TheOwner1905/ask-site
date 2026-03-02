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

    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    const tarih = new Date().toLocaleString("tr-TR");

    fs.appendFileSync("log.txt", `IP: ${ip} - ${tarih}\n`);

    res.sendFile(path.join(__dirname, "public", "site.html"));
  } else {
    res.send("Yanlış şifre");
  }
});

// TEST İÇİN /log SAYFASI
app.get("/log", (req, res) => {
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  const tarih = new Date().toLocaleString("tr-TR");

  fs.appendFileSync("log.txt", `IP: ${ip} - ${tarih}\n`);
  res.send("Log kaydedildi 👍");
});

// Render için PORT
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Sunucu çalışıyor"));