const pesan = [
  "Olipiaaa, semoga harimu selalu penuh senyum 🌸",
  "Terima kasih sudah jadi orang yang berarti 🤍",
  "Jangan lupa jaga diri dan tetap semangat ya ✨",
  "Hari ini mungkin berat, tapi kamu tidak sendiri 💕"
];

let index = 0;

function ubahPesan() {
  document.getElementById("pesan").innerText = pesan[index];
  index = (index + 1) % pesan.length;
}

// buat hati melayang
function buatHati() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerText = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 15 + "px";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}

// munculin hati tiap 400ms
setInterval(buatHati, 400);