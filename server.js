const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PASSWORD = "1234"; // Şifreyi buradan değiştir

// Render için port ayarı (ÖNEMLİ)
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));


// Ana sayfa (login)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "login.html"));
});


// Login işlemi
app.post("/login", (req, res) => {
  const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress;
  const userAgent = req.headers["user-agent"];
  const time = new Date().toLocaleString();

  if (req.body.password === PASSWORD) {

    const logText = `
--------------------------
Tarih: ${time}
IP: ${ip}
Cihaz: ${userAgent}
--------------------------
`;

    console.log(logText); // Render Logs'ta görünür
    fs.appendFileSync("log.txt", logText);

    res.sendFile(path.join(__dirname, "public", "site.html"));

  } else {
    res.send("Yanlış şifre");
  }
});


// Logları tarayıcıdan görmek için
app.get("/log", (req, res) => {
  if (fs.existsSync("log.txt")) {
    res.sendFile(path.join(__dirname, "log.txt"));
  } else {
    res.send("Henüz log yok.");
  }
});


app.listen(PORT, () => {
  console.log("Sunucu çalışıyor Port: " + PORT);
});