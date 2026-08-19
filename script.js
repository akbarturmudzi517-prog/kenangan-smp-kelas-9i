// Data 15 Foto dan 4 Video Kenangan
const memoryData = [
    // --- 4 VIDEO ---
    {
        id: 1,
        type: 'video',
        title: 'Kenangan 9i',
        date: '2 June 2026',
        desc: 'Momen kebersamaan',
        src: 'assets/video 1.mp4',
        poster: 'assets/poster.jpg',
        likes: 42
    },
    {
        id: 2,
        type: 'video',
        title: 'Havana hills',
        date: '4 June 2026',
        desc: 'Keseruan kelas kita saat di havana hills',
        src: 'assets/video 2.mp4',
        poster: 'assets/poster.jpg',
        likes: 38
    },
    {
        id: 3,
        type: 'video',
        title: 'Keseruan Saat di bus',
        date: '4 June 2026',
        desc: 'momen di bus',
        src: 'assets/video 3.mp4',
        poster: 'assets/poster.jpg',
        likes: 55
    },
    {
        id: 4,
        type: 'video',
        title: 'teluk penyu',
        date: '20 June 2026',
        desc: 'foto bareng di teluk penyu',
        src: 'assets/video 4.mp4',
        poster: 'assets/poster.jpg',
        likes: 60
    },

    // --- 15 FOTO ---
    {
        id: 5,
        type: 'foto',
        title: 'Foto ',
        date: '2 June 2026',
        desc: 'foto ',
        src: 'assets/img1.jpg',
        likes: 29
    },
    {
        id: 6,
        type: 'foto',
        title: 'Foto',
        date: '2 June 2026',
        desc: 'foto',
        src: 'assets/img2.jpg',
        likes: 18
    },
    {
        id: 7,
        type: 'foto',
        title: 'Foto',
        date: '2 June 2026',
        desc: 'foto',
        src: 'assets/img3.jpg',
        likes: 25
    },
    {
        id: 8,
        type: 'foto',
        title: 'Foto',
        date: '2 June 2026',
        desc: 'foto',
        src: 'assets/img4.jpg',
        likes: 31
    },
    {
        id: 9,
        type: 'foto',
        title: 'Foto',
        date: '2 June 2026',
        desc: 'foto',
        src: 'assets/img5.jpg',
        likes: 20
    },
    {
        id: 10,
        type: 'foto',
        title: 'Foto',
        date: '2 June 2026',
        desc: 'foto',
        src: 'assets/img6.jpg',
        likes: 45
    },
    {
        id: 11,
        type: 'foto',
        title: 'Foto',
        date: '2 June 2026',
        desc: 'foto',
        src: 'assets/img7.jpg',
        likes: 50
    },
    {
        id: 12,
        type: 'foto',
        title: 'Foto',
        date: '2 June 2026',
        desc: 'foto',
        src: 'assets/img8.jpg',
        likes: 22
    },
    {
        id: 13,
        type: 'foto',
        title: 'Foto',
        date: '2 June 2026',
        desc: 'foto',
        src: 'assets/img9.jpg',
        likes: 27
    },
    {
        id: 14,
        type: 'foto',
        title: 'Foto',
        date: '2 June 2026',
        desc: 'foto',
        src: 'assets/img10.jpg',
        likes: 19
    },
    {
        id: 15,
        type: 'foto',
        title: 'Foto',
        date: '2 June 2026',
        desc: 'foto',
        src: 'assets/g1.jpg',
        likes: 41
    },
    {
        id: 16,
        type: 'foto',
        title: 'Foto',
        date: '2 June 2026',
        desc: 'foto',
        src: 'assets/g2.jpg',
        likes: 24
    },
    {
        id: 17,
        type: 'foto',
        title: 'Foto',
        date: '2 June 2026',
        desc: 'foto',
        src: 'assets/g3.jpg',
        likes: 63
    },
    {
        id: 18,
        type: 'foto',
        title: 'Foto',
        date: '2 June 2026',
        desc: 'foto',
        src: 'assets/g4.jpg',
        likes: 48
    },
    {
        id: 19,
        type: 'foto',
        title: 'Foto',
        date: '2 June 2026',
        desc: 'foto',
        src: 'assets/img14.jpg',
        likes: 75
    }
];

// Render Semua Media Saat Halaman Dimuat
document.addEventListener('DOMContentLoaded', () => {
    renderGallery(memoryData);
});

// Fungsi Memuat Kartu Kenangan ke Grid
function renderGallery(data) {
    const grid = document.getElementById('galleryGrid');
    grid.innerHTML = '';

    if(data.length === 0) {
        grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">
            <i class="fa-regular fa-folder-open" style="font-size: 3rem; margin-bottom: 10px;"></i>
            <p>Tidak ada kenangan yang ditemukan...</p>
        </div>`;
        return;
    }

    data.forEach(item => {
        const card = document.createElement('div');
        card.className = `card filter-item ${item.type}`;

        let mediaHTML = '';
        if(item.type === 'video') {
            mediaHTML = `
                <div class="card-media" onclick="openModal(${item.id})">
                    <span class="media-badge"><i class="fa-solid fa-play"></i> Video</span>
                    <img src="${item.poster}" alt="${item.title}">
                    <div class="video-play-overlay">
                        <i class="fa-circle-play fa-solid"></i>
                    </div>
                </div>
            `;
        } else {
            mediaHTML = `
                <div class="card-media" onclick="openModal(${item.id})">
                    <span class="media-badge"><i class="fa-regular fa-image"></i> Foto</span>
                    <img src="${item.src}" alt="${item.title}" loading="lazy">
                </div>
            `;
        }

        card.innerHTML = `
            ${mediaHTML}
            <div class="card-body">
                <span class="card-date">${item.date}</span>
                <h3 class="card-title">${item.title}</h3>
                <p class="card-desc">${item.desc}</p>
                <div class="card-footer">
                    <button class="btn-like" onclick="toggleLike(this, ${item.id})">
                        <i class="fa-regular fa-heart"></i>
                        <span>${item.likes} Suka</span>
                    </button>
                    <span style="font-size: 0.8rem; color: var(--text-muted);"><i class="fa-regular fa-eye"></i> Lihat</span>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });
}

// Fungsi Filter Kategori (Semua / Foto / Video)
function filterGallery(category) {
    const buttons = document.querySelectorAll('.btn-filter');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    if(category === 'all') {
        renderGallery(memoryData);
    } else {
        const filtered = memoryData.filter(item => item.type === category);
        renderGallery(filtered);
    }
}

// Fungsi Pencarian
function searchGallery() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filtered = memoryData.filter(item => 
        item.title.toLowerCase().includes(query) || 
        item.desc.toLowerCase().includes(query)
    );
    renderGallery(filtered);
}

// Fungsi Tombol Like
function toggleLike(btn, id) {
    const item = memoryData.find(m => m.id === id);
    const icon = btn.querySelector('i');
    const countSpan = btn.querySelector('span');

    if(btn.classList.contains('liked')) {
        btn.classList.remove('liked');
        icon.className = 'fa-regular fa-heart';
        item.likes -= 1;
    } else {
        btn.classList.add('liked');
        icon.className = 'fa-solid fa-heart';
        item.likes += 1;
    }
    countSpan.textContent = `${item.likes} Suka`;
}

// Fungsi Buka Popup Modal Lightbox
function openModal(id) {
    const item = memoryData.find(m => m.id === id);
    const modal = document.getElementById('lightboxModal');
    const modalMedia = document.getElementById('modalMedia');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');

    modalTitle.textContent = item.title;
    modalDesc.textContent = `${item.date} — ${item.desc}`;

    if(item.type === 'video') {
        modalMedia.innerHTML = `
            <video controls autoplay style="width: 100%; max-height: 60vh;">
                <source src="${item.src}" type="video/mp4">
                Browser Anda tidak mendukung pemutaran video.
            </video>
        `;
    } else {
        modalMedia.innerHTML = `<img src="${item.src}" alt="${item.title}">`;
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Fungsi Tutup Popup Modal
function closeModal() {
    const modal = document.getElementById('lightboxModal');
    const modalMedia = document.getElementById('modalMedia');
    
    modal.classList.remove('active');
    modalMedia.innerHTML = '';
    document.body.style.overflow = 'auto';
}

// Tutup modal jika klik luar area
window.onclick = function(event) {
    const modal = document.getElementById('lightboxModal');
    if (event.target === modal) {
        closeModal();
    }
}
