// fungsi pindah halaman
function showPage(pageNumber) {
  const pages = document.querySelectorAll('.page');

  pages.forEach(page => {
    page.classList.remove('active');
  });

  document.getElementById('page' + pageNumber)
    .classList.add('active');
}

// fungsi setelah isi nama
function goToGreeting() {
  const name = document.getElementById('nameInput').value;

  if (name === "") {
    alert("Don't forget your name 😅");
    return;
  }

  document.getElementById('greetingText').innerText =
    "Hello " + name + " 💗";

  showPage(2);
}

function sendMessage() {
  const msg = document.getElementById('messageInput').value;

  if (msg.trim() === '') {
    alert('No message yet.😅');
    return;
  }

  // ANIMASI HATI
  for (let i = 0; i < 8; i++) {
    const heart = document.createElement('span');
    heart.innerText = '💗';
    heart.style.left = Math.random() * 100 + 'vw';
    document.getElementById('hearts').appendChild(heart);

    setTimeout(() => heart.remove(), 2000);
  }

  // KIRIM KE EMAIL
  emailjs.send(
    'service_aqsaik4',
    'template_1n3iqlo',
    {
      message: msg
    }
  ).then(() => {
    document.getElementById('resultMessage').innerText =
      'Your message has been sent. Thank you!💌';
    document.getElementById('messageInput').value = '';
  }).catch(() => {
    alert('Email not sent😭');
  });
}

const music = document.getElementById("bgMusic");

function startMusic() {
  music.volume = 0.5;
  music.play();
  document.addEventListener("click", () => {
    music.play();
  });
}
