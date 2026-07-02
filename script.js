// --- ส่วนควบคุมรหัสผ่าน ---
function checkPassword() {
  let pass = document.getElementById("password").value;
  if (pass === "1437") {
    document.getElementById("login-screen").classList.add("hidden");
    document.getElementById("main-screen").classList.remove("hidden");
    startAnimation();
  } else {
    alert("รหัสผิดนะ ลองใหม่สิ!");
  }
}

// --- ส่วนควบคุมเพลง ---
function toggleMusic() {
  let music = document.getElementById("bg-music");
  music.paused ? music.play() : music.pause();
}

// --- ระบบข้อความและหัวใจ ---
const messages = ["เป็น", "แฟน", "กัน", "นะ", "ไอ้ต้าว"];
let i = 0;

function startAnimation() {
  // รันข้อความ
  const msgElement = document.getElementById("message");
  setInterval(() => {
    msgElement.innerText = messages[i];
    i = (i + 1) % messages.length;
  }, 1000);

  // รันหัวใจทุก 500ms
  setInterval(createHeart, 500);
}

function createHeart() {
  const container = document.getElementById('heart-container');
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.innerHTML = '❤️';
  heart.style.left = Math.random() * 95 + '%';
  container.appendChild(heart);
  
  // ลบหัวใจทิ้งเมื่อ animation จบเพื่อไม่ให้เครื่องค้าง
  setTimeout(() => {
    heart.remove();
  }, 4000);
}
