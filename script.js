// Data menu dan testimoni
const menuData = [
    // Kopi (7 rasa)
    // Coffee
    { id: 1, nama: "Espresso", jenis: "coffee", harga: 18000, gambar: "https://images.pexels.com/photos/2396220/pexels-photo-2396220.jpeg" },
    { id: 2, nama: "Cappuccino", jenis: "coffee", harga: 22000, gambar: "https://images.unsplash.com/photo-1473923377535-0002805f57e8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y2FwdWNjaW5vfGVufDB8fDB8fHww" },
    { id: 3, nama: "Latte", jenis: "coffee", harga: 25000, gambar: "https://images.unsplash.com/photo-1593443320739-77f74939d0da?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGF0dGV8ZW58MHx8MHx8fDA%3D" },
    { id: 4, nama: "Mocha", jenis: "coffee", harga: 28000, gambar: "https://images.unsplash.com/photo-1596078841242-12f73dc697c6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bW9jaGF8ZW58MHx8MHx8fDA%3D" },
    { id: 5, nama: "Americano", jenis: "coffee", harga: 20000, gambar: "https://plus.unsplash.com/premium_photo-1723559972702-2659e41dbb5b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YW1lcmljYW5vJTIwY29mZmVlfGVufDB8fDB8fHww" },
   
    // Snack
    { id: 6, nama: "Kentang Goreng", jenis: "snack", harga: 12000, gambar: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8RnJpZWQlMjBQb3RhdG9lc3xlbnwwfHwwfHx8MA%3D%3D" },
    { id: 7, nama: "Nugget", jenis: "snack", harga: 15000, gambar: "https://images.unsplash.com/photo-1627662168223-7df99068099a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bnVnZ2V0fGVufDB8fDB8fHww" },
    { id: 8, nama: "Sosis Bakar", jenis: "snack", harga: 18000, gambar: "https://images.unsplash.com/photo-1691480241974-92481cef09ff?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHNhdXNhZ2V8ZW58MHx8MHx8fDA%3D" },
    { id: 9, nama: "Tahu Goreng", jenis: "snack", harga: 10000, gambar: "https://images.unsplash.com/photo-1680173073730-852e0ec93bec?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dGFodSUyMGdvcmVuZ3xlbnwwfHwwfHx8MA%3D%3Dhttps://picsum.photos/400/300?random=113" },
    { id: 10, nama: "Pisang Goreng", jenis: "snack", harga: 15000, gambar: "https://images.unsplash.com/photo-1762941904142-9d91ca413e66?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZnJpZWQlMjBiYW5hbmF8ZW58MHx8MHx8fDA%3Dhttps://images.pexels.com/photos/8118337/pexels-photo-8118337.jpeghttps://picsum.photos/400/300?random=114" },
    { id: 11, nama: "Brownies", jenis: "snack", harga: 15000, gambar: "https://images.unsplash.com/photo-1606313564573-104197cf8f91?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YnJvd25pZXN8ZW58MHx8MHx8fDA%3Dhttps://picsum.photos/400/300?random=115" },
    { id: 12, nama: "Muffin", jenis: "snack", harga: 18000, gambar: "https://images.unsplash.com/photo-1587022058028-c084ee8dc31f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG11ZmZpbnxlbnwwfHwwfHx8MA%3D%3D" },
    { id: 13, nama: "Roti Bakar", jenis: "snack", harga: 12000, gambar: "https://images.unsplash.com/photo-1532452960476-f234eee8bd71?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cm90aSUyMGJha2FyfGVufDB8fDB8fHwwhttps://picsum.photos/400/300?random=117" },

    // Non-Kopi
    { id: 14, nama: "Smoothie", jenis: "non-coffee", harga: 25000, gambar: "https://images.unsplash.com/photo-1570696516188-ade861b84a49?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHNtb290aGllfGVufDB8fDB8fHww" },
    { id: 15, nama: "Iced Chocolate", jenis: "non-coffee", harga: 20000, gambar: "https://images.unsplash.com/photo-1586917049301-c804fb01f961?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8SWNlZCUyMENob2NvbGF0ZXxlbnwwfHwwfHx8MA%3D%3D" },
    { id: 16, nama: "Teh", jenis: "non-coffee", harga: 12000, gambar: "https://plus.unsplash.com/premium_photo-1730833398433-688b27186830?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dGVofGVufDB8fDB8fHww" },
    { id: 17, nama: "Milk Tea", jenis: "non-coffee", harga: 20000, gambar: "https://images.unsplash.com/photo-1634299406775-90f32b656536?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWlsayUyMHRlYXxlbnwwfHwwfHx8MA%3D%3D" },
    { id: 18, nama: "Jus Buah", jenis: "non-coffee", harga: 22000, gambar: "https://plus.unsplash.com/premium_photo-1663091544172-794c537af00c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZnJ1aXQlMjBqdWljZXxlbnwwfHwwfHx8MA%3D%3D" },
    { id: 19, nama: "Teh Buah", jenis: "non-coffee", harga: 15000, gambar: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8ZnJ1aXQlMjB0ZWF8ZW58MHx8MHx8fDA%3D" },
    { id: 20, nama: "Matcha latte", jenis: "non-coffee", harga: 22000, gambar: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWF0Y2hhJTIwbGF0dGV8ZW58MHx8MHx8fDA%3D" },
    { id: 21, nama: "Mocktail", jenis: "non-coffee", harga: 25000, gambar: "https://images.unsplash.com/photo-1619604394865-437a9fd6853c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1vY2t0YWlsfGVufDB8fDB8fHww" },
    { id: 22, nama: "Lemon Tea", jenis: "non-coffee", harga: 18000, gambar: "https://plus.unsplash.com/premium_photo-1664392087859-815b337c3324?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bGVtb24lMjB0ZWF8ZW58MHx8MHx8fDA%3D" },

    // Makanan Berat
    { id: 23, nama: "Nasi Goreng Spesial", jenis: "main-course", harga: 30000, gambar: "https://plus.unsplash.com/premium_photo-1694141252774-c937d97641da?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bmFzaSUyMGdvcmVuZ3xlbnwwfHwwfHx8MA%3D%3D" },
    { id: 24, nama: "Burger Special", jenis: "main-course", harga: 28000, gambar: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YnVyZ2VyfGVufDB8fDB8fHww" },
];

// Data testimonial dengan rating
const testimonialsData = [
    { nama: "Afifah", pesan: "Pelayanan nya ramah dan ganteng-ganteng.", rating: 5 },
    { nama: "Maulina", pesan: "Yang buat website nya ganteng abiess.", rating: 5 },
    { nama: "Farid", pesan: "Snacknya enak, tidak terlalu manis, dan segar. Suka banget!", rating: 5 },
    { nama: "Bintang", pesan: "Pelayanannya ramah, suasana tenang, dan wifi stabil. Langganan!", rating: 4 },
    { nama: "Irjuli", pesan: "Ini kafe favorit saya. Setiap kali lewat, pasti mampir.", rating: 5 },
    { nama: "Noval", pesan: "Desain interior dan aroma kopinya bikin betah berjam-jam.", rating: 5 },
];

// --- State untuk menyimpan pesanan ---
let currentOrder = [];

// --- Fungsi untuk Menampilkan Halaman ---
function showPage(pageId) {
    const currentPage = document.querySelector('.page.active');
    const targetPage = document.getElementById(pageId);

    if (!currentPage) {
        document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
        targetPage.classList.add('active');
        document.querySelectorAll('nav a').forEach(link => link.classList.remove('active'));
        document.querySelector(`nav a[href="#${pageId}"]`).classList.add('active');
        targetPage.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
    }

    if (currentPage === targetPage) {
        return;
    }

    // Tambahkan class untuk animasi keluar
    currentPage.classList.add('changing-out');

    const fadeOutDuration = 300;

    setTimeout(() => {
        currentPage.classList.remove('active', 'changing-out');
        targetPage.classList.add('active');

        document.querySelectorAll('nav a').forEach(link => link.classList.remove('active'));
        document.querySelector(`nav a[href="#${pageId}"]`).classList.add('active');
        targetPage.scrollIntoView({ behavior: 'smooth', block: 'start' });

        // Setelah halaman baru aktif, panggil fungsi untuk memeriksa scroll reveal
        checkScrollReveal();

    }, fadeOutDuration);
}

// --- Fungsi untuk Menampilkan Menu ---
function displayMenu(items) {
    const grid = document.getElementById('menuGrid');
    grid.innerHTML = '';
    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'menu-item';
        card.innerHTML = `
            <img src="${item.gambar}" alt="${item.nama}">
            <h3>${item.nama}</h3>
            <p class="price">Rp ${item.harga.toLocaleString('id-ID')}</p>
            <button class="add-to-order-btn" data-id="${item.id}">Tambah ke Pesanan</button>
        `;
        grid.appendChild(card);
    });

    // Tambahkan event listener untuk tombol "Tambah ke Pesanan"
    document.querySelectorAll('.add-to-order-btn').forEach(button => {
        button.addEventListener('click', function() {
            const itemId = parseInt(this.getAttribute('data-id'));
            const menuItem = menuData.find(item => item.id === itemId);
            if (menuItem) {
                addToOrder(menuItem);
            }
        });
    });

    // Panggil fungsi untuk memeriksa scroll reveal setelah menambahkan item
    checkScrollReveal();
}

// --- Fungsi untuk Menambah Item ke Pesanan ---
function addToOrder(item) {
    // Cek apakah item sudah ada di keranjang
    const existingItem = currentOrder.find(orderItem => orderItem.id === item.id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        currentOrder.push({...item, quantity: 1});
    }
    updateOrderDisplay();
    // Tampilkan notifikasi sementara bahwa item telah ditambahkan
    showNotification(`"${item.nama}" ditambahkan ke pesanan.`);
}

// --- Fungsi untuk Menampilkan Notifikasi ---
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--accent-primary);
        color: var(--text-hero);
        padding: 10px 20px;
        border-radius: var(--radius-small);
        box-shadow: var(--shadow-card);
        z-index: 1000;
        animation: fadeInOut 3s ease-in-out forwards;
    `;
    document.body.appendChild(notification);

    setTimeout(() => {
        document.body.removeChild(notification);
    }, 3000);
}

// Tambahkan animasi fadeInOut ke dalam style
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInOut {
        0% { opacity: 0; transform: translateX(100%); }
        10% { opacity: 1; transform: translateX(0); }
        90% { opacity: 1; transform: translateX(0); }
        100% { opacity: 0; transform: translateX(100%); }
    }
`;
document.head.appendChild(style);

// --- Fungsi untuk Memperbarui Tampilan Pesanan ---
function updateOrderDisplay() {
    const display = document.getElementById('orderListDisplay');
    if (currentOrder.length === 0) {
        display.innerHTML = '<p>Tidak ada item yang dipilih.</p>';
        return;
    }

    let orderHTML = '<ul class="order-list">';
    currentOrder.forEach((item, index) => {
        orderHTML += `
            <li class="order-item">
                <span>${item.nama} x${item.quantity} - Rp ${(item.harga * item.quantity).toLocaleString('id-ID')}</span>
                <button class="remove-item-btn" data-index="${index}">X</button>
            </li>
        `;
    });
    orderHTML += '</ul>';

    display.innerHTML = orderHTML;

    // Tambahkan event listener untuk tombol hapus
    document.querySelectorAll('.remove-item-btn').forEach(button => {
        button.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            currentOrder.splice(index, 1);
            updateOrderDisplay();
        });
    });
}

// --- Fungsi untuk Menghitung Total Harga Pesanan ---
function calculateOrderTotal() {
    return currentOrder.reduce((total, item) => total + (item.harga * item.quantity), 0);
}

// --- Fungsi untuk Menampilkan Testimoni ---
function displayTestimonials(items) {
    const grid = document.getElementById('testimonialsGrid');
    grid.innerHTML = '';
    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'testimonial-card';
        // Buat bintang berdasarkan rating
        let stars = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= item.rating) {
                stars += '<span style="color: #FFD700;">★</span>';
            } else {
                stars += '<span style="color: #aaa;">☆</span>';
            }
        }
        card.innerHTML = `
            <div class="rating">${stars}</div>
            <p class="testimonial-text">"${item.pesan}"</p>
            <p class="testimonial-author">- ${item.nama}</p>
        `;
        grid.appendChild(card);
    });
    // Panggil fungsi untuk memeriksa scroll reveal setelah menambahkan item
    checkScrollReveal();
}

// --- Animasi Scroll Reveal ---
let observerOptions = {
    root: null, // Gunakan viewport sebagai root
    rootMargin: '0px',
    threshold: 0.1 // Mulai animasi saat 10% elemen terlihat
};

let observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal'); // Tambahkan class 'reveal' saat terlihat
            observer.unobserve(entry.target); // Hentikan observasi setelah muncul
        }
    });
}, observerOptions);

function checkScrollReveal() {
    // Amati semua elemen yang bisa direveal
    document.querySelectorAll('.menu-item, .testimonial-card, h2, .menu-filters, .reservation-form, .contact-form, .load-more-btn, .welcome-content').forEach(el => {
        // Jika elemen sudah direveal, jangan observe lagi
        if (!el.classList.contains('reveal')) {
            observer.observe(el);
        }
    });
}

// --- Inisialisasi dan Event Listeners ---
document.addEventListener('DOMContentLoaded', function() {
    // Tampilkan halaman utama
    showPage('home');
    displayMenu(menuData);
    displayTestimonials(testimonialsData.slice(0, 3));

    // Panggil sekali untuk elemen yang sudah ada saat halaman dimuat
    checkScrollReveal();

    // Navigasi
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('href').substring(1);
            showPage(pageId);
            if (pageId === 'menu') {
                displayMenu(menuData);
            } else if (pageId === 'home') {
                // Jika kembali ke home, tampilkan testimonial di sana
                displayTestimonials(testimonialsData.slice(0, 3));
            }
        });
    });

    // Filter menu
    document.querySelectorAll('.filter-btn').forEach(button => {
        button.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            const filter = this.getAttribute('data-filter');
            let filtered;
            if (filter === 'all') {
                filtered = menuData;
            } else {
                filtered = menuData.filter(item => item.jenis === filter);
            }
            displayMenu(filtered);
        });
    });

        // Form reservasi
    const reservationForm = document.getElementById('reservationForm');
    const reservationResult = document.getElementById('reservationResult');
    const reservationDetails = document.getElementById('reservationDetails');

    reservationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const date = document.getElementById('date').value; // Format ISO
        const time = document.getElementById('time').value; // Format HH:MM
        const people = document.getElementById('people').value;
        const phone = document.getElementById('phone').value;
        const orderTotal = calculateOrderTotal();

        // Format daftar pesanan untuk dikirim
        let orderListText = 'Tidak ada pesanan.';
        if (currentOrder.length > 0) {
            orderListText = currentOrder.map(item => `${item.nama} x${item.quantity}`).join(', ');
        }

        // Kirim data ke PHP
        fetch('process_reservation.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: name,
                date: date,
                time: time,
                people: people,
                phone: phone,
                orderList: orderListText, // Kirim sebagai string
                orderTotal: orderTotal
            })
        })
        .then(response => response.json())
        .then(data => {
            if (data.status === 'success') {
                reservationDetails.innerHTML = `
                    <strong>Nama:</strong> ${name}<br>
                    <strong>Tanggal:</strong> ${new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}<br>
                    <strong>Waktu:</strong> ${time}<br>
                    <strong>Jumlah Orang:</strong> ${people}<br>
                    <strong>Nomor Telepon:</strong> ${phone}<br>
                    <strong>Pesanan:</strong> ${orderListText}<br>
                    <strong>Total Pesanan:</strong> Rp ${orderTotal.toLocaleString('id-ID')}<br>
                    <p style="color: #4CAF50;">${data.message}</p>
                `;
                reservationResult.classList.remove('show');
                void reservationResult.offsetWidth;
                reservationResult.style.display = 'block';
                reservationResult.classList.add('show');
                reservationResult.scrollIntoView({ behavior: 'smooth' });
                this.reset();
                currentOrder = []; // Kosongkan pesanan setelah submit
                updateOrderDisplay();
            } else {
                alert('Error: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Terjadi kesalahan saat mengirim data.');
        });
    });
    
       // Form kontak
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('contactName').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        if (!name || !email || !message) {
            alert('Silakan isi semua field!');
            return;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Format email tidak valid!');
            return;
        }

        // Kirim data ke PHP
        fetch('process_contact.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: name,
                email: email,
                message: message
            })
        })
        .then(response => response.json())
        .then(data => {
            if (data.status === 'success') {
                alert(data.message);
                this.reset();
            } else {
                alert('Error: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Terjadi kesalahan saat mengirim data.');
        });
    });

    // Load more testimoni
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    let shownCount = 3;
    loadMoreBtn.addEventListener('click', function() {
        shownCount += 3;
        const nextTestimonials = testimonialsData.slice(0, shownCount);
        displayTestimonials(nextTestimonials);
        if (shownCount >= testimonialsData.length) {
            loadMoreBtn.style.display = 'none';
        }
        // Panggil fungsi untuk memeriksa scroll reveal untuk card baru
        checkScrollReveal();
    });
    if (testimonialsData.length <= 3) {
        loadMoreBtn.style.display = 'none';
    }
});