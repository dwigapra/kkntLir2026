
        // 1. Inisialisasi AOS (Animation On Scroll)
// FIX Mobile: jangan pakai mirror (biar tidak "hilang" saat klik/toggle), dan gunakan once:true di layar kecil
function refreshAOS() {
    if (window.AOS && typeof AOS.refreshHard === 'function') {
        // Delay kecil agar layout selesai berubah (menu/accordion)
        setTimeout(() => AOS.refreshHard(), 60);
    }
}

function initAOS() {
    const isMobile = window.matchMedia('(max-width: 768px)').matches;

    AOS.init({
        duration: 800,                  // Durasi animasi dalam milidetik
        once: isMobile ? true : false,   // Mobile: animate sekali lalu tetap tampil
        mirror: isMobile ? false : true, // Mobile: jangan animate-out (penyebab elemen "menghilang")
        offset: isMobile ? 60 : 100,     // Trigger sedikit lebih dekat di mobile
        disableMutationObserver: false   // Tetap monitor perubahan DOM
    });

    // Saat <details> dibuka/tutup, tinggi halaman berubah -> refresh AOS biar tidak glitch
    document.querySelectorAll('.kegiatan-group').forEach(d => {
        d.addEventListener('toggle', refreshAOS);
    });
}

// Jalankan setelah DOM siap (lebih stabil di mobile)
document.addEventListener('DOMContentLoaded', initAOS);

// 2. CAROUSEL LOGIC (HERO)
        const slides = document.querySelectorAll('.slide');
        let currentSlide = 0;

        function nextSlide() {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }
        setInterval(nextSlide, 5000);

        // 3. NAVBAR SCROLL EFFECT
        window.addEventListener('scroll', function() {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // 4. JAM REALTIME
        function updateTime() {
            const now = new Date();
            const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: 'Asia/Jakarta', hour12: false };
            document.getElementById('clock').innerHTML = `${now.toLocaleDateString('id-ID', dateOptions)} | ${now.toLocaleTimeString('id-ID', timeOptions)} WIB`;
        }
        setInterval(updateTime, 1000);
        updateTime();

        // 5. MOBILE MENU INTERACTION
        const navLinks = document.querySelector('.nav-links');
        
        function toggleMenu() {
            navLinks.classList.toggle('active');
            refreshAOS();
        }

        function closeMenu() {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                refreshAOS();
            }
        }

        // 6. FUNGSI SEARCH TOGGLE
        function toggleSearch() {
            const searchInput = document.getElementById('searchInput');
            searchInput.classList.toggle('active');
            if (searchInput.classList.contains('active')) {
                searchInput.focus();
            }
        }

        // 7. LOGIKA TYPING EFFECT (TEXT KETIKAN)
        const typingElement = document.querySelector('.typing-text');
        const words = ["Kampung Hijau", "Bebas Sampah", "Kawasan Zero Waste", "Nusantara Berdampak"];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeEffect() {
            const currentWord = words[wordIndex];
            
            if (isDeleting) {
                // Menghapus: kurangi index dulu, baru potong string
                charIndex--;
                typingElement.textContent = currentWord.substring(0, charIndex);
            } else {
                // Mengetik: tambah index dulu, baru potong string
                charIndex++;
                typingElement.textContent = currentWord.substring(0, charIndex);
            }

            // Kecepatan Mengetik (Dipercepat agar lebih dinamis)
            let typeSpeed = isDeleting ? 50 : 100; // Mengetik 100ms, Hapus 50ms

            if (!isDeleting && charIndex === currentWord.length) {
                // Selesai ngetik satu kata (kata lengkap), tunggu sebentar
                typeSpeed = 1500; // Jeda baca 1.5 detik (sebelumnya 2 detik)
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                // Selesai menghapus (teks habis), ganti kata
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typeSpeed = 300; // Jeda sebelum mengetik kata baru
            }

            setTimeout(typeEffect, typeSpeed);
        }

        // Mulai animasi typing saat halaman siap
        document.addEventListener('DOMContentLoaded', typeEffect);

        


        // 8. KEGIATAN (Grouped/Album)
        // Update badge jumlah album secara otomatis berdasarkan jumlah .album-card di tiap group
        function updateKegiatanBadges() {
            document.querySelectorAll('.kegiatan-group').forEach(group => {
                const badge = group.querySelector('.group-badge');
                if (!badge) return;

                const count = group.querySelectorAll('.album-card').length;

                // Pertahankan icon yang sudah ada (kalau ada)
                const icon = badge.querySelector('i');
                const iconHTML = icon ? icon.outerHTML + ' ' : '';

                badge.innerHTML = `${iconHTML}${count} Album`;
            });
        }

        document.addEventListener('DOMContentLoaded', () => {
            updateKegiatanBadges();
            refreshAOS();
        });




