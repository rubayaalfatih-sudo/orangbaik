document.addEventListener('DOMContentLoaded', () => {
  const questionCard = document.getElementById('question-card');
  const resultCard = document.getElementById('result-card');
  const yesBtn = document.getElementById('yes-btn');
  const noBtn = document.getElementById('no-btn');

  // Event saat tombol 'Yes' ditekan
  yesBtn.addEventListener('click', () => {
    questionCard.style.display = 'none';
    resultCard.style.display = 'block';
  });

  // Fungsi untuk memindahkan tombol 'No'
  const moveNoButton = () => {
    // Tambahkan class 'is-running' saat pertama kali berinteraksi
    if (!noBtn.classList.contains('is-running')) {
      noBtn.classList.add('is-running');
    }

    // Tentukan area aman di dalam layar
    const maxWidth = window.innerWidth - noBtn.offsetWidth;
    const maxHeight = window.innerHeight - noBtn.offsetHeight;

    // Buat posisi acak
    const randomX = Math.floor(Math.random() * maxWidth);
    const randomY = Math.floor(Math.random() * maxHeight);

    // Terapkan posisi baru
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
  };

  // Jalankan fungsi saat kursor mendekat atau saat diklik (untuk mobile)
  noBtn.addEventListener('mouseover', moveNoButton);
  noBtn.addEventListener('click', moveNoButton);
});