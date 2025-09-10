let orders = [];
let produkDipilih = '';

// Tampilkan form pemesanan dan isi nama produk yang dipilih
function tampilkanForm(namaProduk) {
  produkDipilih = namaProduk;
  document.getElementById('namaProduk').value = namaProduk;
  document.getElementById('productSection').style.display = 'none';
  document.getElementById('ordersList').style.display = 'none';
  document.getElementById('qrisCheckout').style.display = 'none';
  const form = document.getElementById('orderForm');
  form.style.display = 'flex';
  form.classList.add('active');

  // Reset form fields
  document.getElementById('formPesan').reset();
  document.getElementById('diskon').value = '';
}

// Proses submit form pemesanan
function prosesPesanan(e) {
  e.preventDefault();

  const alamat = document.getElementById('alamat').value.trim();
  const pembayaran = document.getElementById('pembayaran').value;
  let diskon = document.getElementById('diskon').value.trim();

  if (diskon === '') diskon = '0';
  if (!/^\d{1,2}$/.test(diskon)) {
    alert('Diskon harus angka antara 0 sampai 99.');
    return false;
  }

  const orderData = {
    produk: produkDipilih,
    alamat,
    pembayaran,
    diskon: diskon + '%',
  };

  orders.push(orderData);

  // Sembunyikan form
  document.getElementById('orderForm').style.display = 'none';

  // Jika metode pembayaran QRIS, tampilkan checkout QRIS
  if (pembayaran === 'QRIS') {
    tampilkanCheckoutQRIS();
  } else {
    alert('Pesanan berhasil dibuat! Silakan bayar di tempat.');
    kembaliKeBeranda();
  }

  return false;
}

// Tampilkan halaman checkout QRIS
function tampilkanCheckoutQRIS() {
  document.getElementById('qrisCheckout').style.display = 'flex';
  document.getElementById('qrisCheckout').classList.add('active');
  document.getElementById('productSection').style.display = 'none';
  document.getElementById('ordersList').style.display = 'none';
  document.getElementById('orderForm').style.display = 'none';
}

// Navigasi kembali ke halaman utama (daftar produk)
function kembaliKeBeranda() {
  document.getElementById('orderForm').style.display = 'none';
  document.getElementById('ordersList').style.display = 'none';
  document.getElementById('qrisCheckout').style.display = 'none';
  document.getElementById('productSection').style.display = 'flex';
}

// Tampilkan daftar pesanan
function showOrders() {
  document.getElementById('productSection').style.display = 'none';
  document.getElementById('orderForm').style.display = 'none';
  document.getElementById('qrisCheckout').style.display = 'none';

  const list = document.getElementById('listItems');
  list.innerHTML = '';

  if (orders.length === 0) {
    list.innerHTML = '<li><em>Belum ada pesanan.</em></li>';
  } else {
    orders.forEach((o, i) => {
      list.innerHTML +=
        `<li><strong>Pesanan #${i + 1}</strong><br>` +
        `Produk: ${o.produk}<br>` +
        `Alamat: ${o.alamat}<br>` +
        `Pembayaran: ${o.pembayaran}<br>` +
        `Diskon: ${o.diskon}</li>`;
    });
  }

  document.getElementById('ordersList').style.display = 'flex';
  document.getElementById('ordersList').classList.add('active');
}

// Inisialisasi tampilkan beranda saat halaman dibuka
window.onload = () => {
  kembaliKeBeranda();
};
