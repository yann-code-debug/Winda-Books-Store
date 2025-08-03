const books = [
  { category: 'Fiksi', title: 'Senja Terakhir', desc: 'Kisah cinta di ujung dunia', price: 89000 },
  { category: 'Fiksi', title: 'Langit Jingga', desc: 'Petualangan anak muda', price: 77000 },
  { category: 'Fiksi', title: 'Pelukis Bayangan', desc: 'Thriller misteri menggugah', price: 92000 },
  { category: 'Fiksi', title: 'Musim Hujan', desc: 'Cerita keluarga penuh emosi', price: 81000 },
  { category: 'Fiksi', title: 'Matahari Pagi', desc: 'Perjalanan hidup dari desa ke kota', price: 95000 },
  { category: 'Non-Fiksi', title: 'Psikologi Modern', desc: 'Memahami diri dengan ilmu', price: 115000 },
  { category: 'Non-Fiksi', title: 'Manajemen Waktu', desc: 'Produktif setiap hari', price: 98000 },
  { category: 'Non-Fiksi', title: 'Keuangan Cerdas', desc: 'Cara mengatur uang', price: 99000 },
  { category: 'Non-Fiksi', title: 'Filosofi Teras', desc: 'Hidup bijak ala Stoic', price: 108000 },
  { category: 'Non-Fiksi', title: 'Seni Berbicara', desc: 'Public speaking menyenangkan', price: 95000 },
  { category: 'Biografi', title: 'Soekarno', desc: 'Kisah proklamator Indonesia', price: 110000 },
  { category: 'Biografi', title: 'Steve Jobs', desc: 'Inovator Apple', price: 120000 },
  { category: 'Biografi', title: 'BJ Habibie', desc: 'Teknokrat dan Presiden', price: 102000 },
  { category: 'Biografi', title: 'Einstein', desc: 'Genius dunia fisika', price: 119000 },
  { category: 'Biografi', title: 'Oprah Winfrey', desc: 'Perempuan inspiratif dunia', price: 108000 },
  { category: 'Edukasi', title: 'Belajar Matematika', desc: 'Pemahaman dasar aljabar', price: 78000 },
  { category: 'Edukasi', title: 'Sains untuk Anak', desc: 'Ilmu menyenangkan', price: 82000 },
  { category: 'Edukasi', title: 'Bahasa Inggris', desc: 'Belajar grammar & speaking', price: 90000 },
  { category: 'Edukasi', title: 'Sejarah Dunia', desc: 'Pentingnya belajar masa lalu', price: 87000 },
  { category: 'Edukasi', title: 'Coding Dasar', desc: 'Pemrograman untuk pemula', price: 95000 },
  { category: 'Komik', title: 'Naruto Vol.1', desc: 'Awal petualangan ninja', price: 69000 },
  { category: 'Komik', title: 'One Piece Vol.1', desc: 'Mencari harta karun legendaris', price: 71000 },
  { category: 'Komik', title: 'Attack on Titan', desc: 'Melawan raksasa raksasa', price: 88000 },
  { category: 'Komik', title: 'Doraemon Petualangan', desc: 'Mesin waktu ajaib', price: 65000 },
  { category: 'Komik', title: 'Detective Conan', desc: 'Memecahkan misteri kejahatan', price: 78000 }
];

let cart = [];
const bookList = document.getElementById('book-list');

function displayBooks(filtered = books) {
  bookList.innerHTML = '';
  filtered.forEach((book, i) => {
    const savedImg = localStorage.getItem(`book-img-${i}`);
    const imgSrc = savedImg || 'https://via.placeholder.com/120x180?text=Buku';

    const card = document.createElement('div');
    card.className = 'book-card';
    card.innerHTML = `
      <img src="${imgSrc}" id="img-${i}" />
      <h3>${book.title}</h3>
      <p>${book.desc}</p>
      <p><strong>Rp ${book.price.toLocaleString()}</strong></p>
      <input type="file" accept="image/*" onchange="uploadImage(event, ${i})" />
      <button onclick="addToCart(${i})">Add to Cart</button>
    `;
    bookList.appendChild(card);
  });
}

function filterBooks(category) {
  if (category === 'All') return displayBooks();
  displayBooks(books.filter(book => book.category === category));
}

function uploadImage(event, index) {
  const reader = new FileReader();
  reader.onload = () => {
    const imgData = reader.result;
    document.getElementById(`img-${index}`).src = imgData;
    localStorage.setItem(`book-img-${index}`, imgData);
  };
  reader.readAsDataURL(event.target.files[0]);
}

function addToCart(index) {
  cart.push(books[index]);
  updateCart();
}

function removeFromCart(i) {
  cart.splice(i, 1);
  updateCart();
}

function updateCart() {
  const cartList = document.getElementById('cart-list');
  const total = document.getElementById('cart-total');
  const link = document.getElementById('checkout-link');
  cartList.innerHTML = '';

  let sum = 0;
  cart.forEach((item, i) => {
    sum += item.price;
    const li = document.createElement('li');
    li.textContent = `${item.title} - Rp ${item.price.toLocaleString()}`;
    const del = document.createElement('button');
    del.textContent = 'Hapus';
    del.onclick = () => removeFromCart(i);
    li.appendChild(del);
    cartList.appendChild(li);
  });

  total.textContent = sum.toLocaleString();
  const pesan = cart.map(i => `- ${i.title} (Rp ${i.price.toLocaleString()})`).join('%0A');
  link.href = `https://wa.me/6281234567890?text=Halo!%20Saya%20ingin%20memesan:%0A${pesan}%0ATotal:%20Rp%20${sum.toLocaleString()}`;
}

displayBooks();
