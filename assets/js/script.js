// ==============================
// Menampilkan Semua Menu
// ==============================

const menuContainer = document.getElementById("menuContainer");

function tampilkanMenu() {

    let html = "";

    menuMakanan.forEach(menu => {

        html += `

        <div class="card">

            <img src="${menu.gambar}" alt="${menu.nama}">

            <div class="card-body">

                <h3>${menu.nama}</h3>

                <p class="price">
                    Rp ${menu.harga.toLocaleString("id-ID")}
                </p>

                <button onclick="tambahKeKeranjang(${menu.id})">

                    Tambah ke Keranjang

                </button>

            </div>

        </div>

        `;

    });

    menuContainer.innerHTML = html;

}

// ==============================
// Jalankan Saat Website Dibuka
// ==============================

window.onload = function () {

    tampilkanMenu();

    muatKeranjang();

};