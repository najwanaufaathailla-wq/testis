// ==========================================
// 1. PENGATURAN TANGGAL & VOLUME
// ==========================================


// PENTING: Ganti tahunnya sesuai kebutuhan (Format: YYYY-MM-DD)
// Contoh Valentine tahun ini: "2024-02-14T00:00:00"
const targetDate = new Date("2025-02-14T00:00:00").getTime();


const lockScreen = document.getElementById('lockScreen');
const mainContent = document.getElementById('mainContent');
const countdownEl = document.getElementById('countdown');
const giftBox = document.getElementById('giftBox');
const lockTitle = document.getElementById('lockTitle');
const lockSubtitle = document.getElementById('lockSubtitle');
const bgMusic = document.getElementById('bgMusic');


// Set Volume Awal (30%)
bgMusic.volume = 0.3;


// ==========================================
// 2. TIMER HITUNG MUNDUR
// ==========================================
const timerInterval = setInterval(() => {
const now = new Date().getTime();
const distance = targetDate - now;


if (isNaN(distance)) { clearInterval(timerInterval); countdownEl.innerHTML = "Error Format Tanggal!"; return; }

if (distance < 0) {
    // WAKTU HABIS (HARI H)
    clearInterval(timerInterval); 
    countdownEl.style.display = "none";
    lockTitle.innerText = "Woi poltekkes"; 
    lockSubtitle.innerText = "Buka sok";
    giftBox.classList.remove('hidden');
} else {
    // HITUNG MUNDUR
    const d = Math.floor(distance / (1000 * 60 * 60 * 24));
    const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((distance % (1000 * 60)) / 1000);
    countdownEl.innerHTML = `${d}d ${h}h ${m}m ${s}s`;
}

}, 1000);


// ==========================================
// 3. FUNGSI BUKA KADO
// ==========================================
function openGift() {
// Coba play musik saat kado dibuka
bgMusic.play().then(() => {
// Musik berhasil play
}).catch(e => {
console.log("Browser memblokir autoplay, user harus interaksi dulu");
});


loopFireworks(); // Mulai kembang api
giftBox.style.transform = "scale(0)"; 
giftBox.style.transition = "transform 0.5s";

setTimeout(() => {
    lockScreen.style.opacity = "0";
    setTimeout(() => {
        lockScreen.style.display = "none"; 
        mainContent.style.display = "block";
        setTimeout(() => mainContent.classList.add("show-content"), 50);
    }, 1500);
}, 500);

}


// ==========================================
// 4. FUNGSI BUKA AMPLOP (AIR MAIL)
// ==========================================
function openEnvelope() {
const envelope = document.querySelector('.letter-container');
envelope.classList.toggle('open');
}


// ==========================================
// 5. MUSIK CONTROL (PLAY/PAUSE & VOLUME)
// ==========================================
function toggleMusic() {
const icon = document.getElementById('musicIcon');
if (bgMusic.paused) {
bgMusic.play();
icon.className = "fas fa-pause";
document.getElementById('musicBtn').classList.add('spinning');
} else {
bgMusic.pause();
icon.className = "fas fa-play";
document.getElementById('musicBtn').classList.remove('spinning');
}
}


function changeVolume(amount) {
bgMusic.volume = amount;
}


// Scroll Reveal Animation
const observer = new IntersectionObserver((entries) => {
entries.forEach(entry => { if(entry.isIntersecting) entry.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));


// ==========================================
// 6. KEMBANG API (DOFF/KALEM)
// ==========================================
const canvas = document.getElementById('fireworksCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth; canvas.height = window.innerHeight;
let particles = [];


function createParticle(x, y) {
const particleCount = 40;
for (let i = 0; i < particleCount; i++) {
particles.push({
x: x, y: y, colors: ['#ff4757', '#2ed573', '#eccc68', '#1e90ff', '#ffffff', '#ff6b6b'],
color: null, speed: Math.random() * 5 + 2, angle: Math.random() * Math.PI * 2,
life: 100, alpha: 0.7
});
particles[particles.length - 1].color = particles[particles.length - 1].colors[Math.floor(Math.random() * 6)];
}
}


function loopFireworks() {
requestAnimationFrame(loopFireworks);
ctx.globalCompositeOperation = 'destination-out';
ctx.fillStyle = 'rgba(0, 0, 0, 0.2)'; ctx.fillRect(0, 0, canvas.width, canvas.height);
ctx.globalCompositeOperation = 'source-over';
for (let i = 0; i < particles.length; i++) {
const p = particles[i];
p.life -= 1; p.x += Math.cos(p.angle) * p.speed; p.y += Math.sin(p.angle) * p.speed;
p.alpha -= 0.015;
ctx.fillStyle = p.color; ctx.globalAlpha = Math.max(0, p.alpha);
ctx.beginPath(); ctx.arc(p.x, p.y, 3, 0, Math.PI * 2); ctx.fill();
if (p.life <= 0 || p.alpha <= 0) { particles.splice(i, 1); i--; }
}
// Random fireworks muncul
if (Math.random() < 0.05) { createParticle(Math.random() * canvas.width, Math.random() * canvas.height); }
}
window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; });
