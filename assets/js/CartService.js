// ==============================
// Cart Service
// ==============================

let cart = [];

// Menambahkan menu ke keranjang
function tambahKeKeranjang(id) {

    const menu = menuMakanan.find(item => item.id === id);

    if (!menu) {
        alert("Menu tidak ditemukan!");
        return;
    }

    cart.push(menu);

    simpanKeranjang();

    tampilkanKeranjang();
}

// Menghapus menu dari keranjang
function hapusDariKeranjang(index) {

    cart.splice(index, 1);

    simpanKeranjang();

    tampilkanKeranjang();
}

// Menghitung total harga
function hitungTotal() {

    let total = 0;

    cart.forEach(item => {
        total += item.harga;
    });

    return total;
}

// Menampilkan isi keranjang
function tampilkanKeranjang() {

    const cartItems = document.getElementById("cartItems");

    const totalHarga = document.getElementById("totalHarga");

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Keranjang masih kosong.</p>";

        totalHarga.innerHTML = "Total : Rp0";

        return;
    }

    let html = "";

    cart.forEach((item, index) => {

        html += `
            <div class="cart-item">

                <strong>${item.nama}</strong>

                <p>Rp ${item.harga.toLocaleString("id-ID")}</p>

                <button onclick="hapusDariKeranjang(${index})">
                    Hapus
                </button>

                <hr>

            </div>
        `;

    });

    cartItems.innerHTML = html;

    totalHarga.innerHTML =
        "Total : Rp " + hitungTotal().toLocaleString("id-ID");
}

// Simpan ke Local Storage
function simpanKeranjang() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}

// Ambil dari Local Storage
function muatKeranjang() {

    const data = localStorage.getItem("cart");

    if (data) {

        cart = JSON.parse(data);

    }

    tampilkanKeranjang();

}

// Pengembangan fitur keranjang belanja