// ===================================
// ZENTAIPAI - JAVASCRIPT
// ===================================

// DATA KATALOG
let katalog = [
{
id: 1,
judul: "Anime Contoh 1",
kategori: "Populer",
tipe: "Anime",
tahun: 2026,
deskripsi: "Contoh anime untuk mengisi katalog ZentaiPai.",
status: "Populer"
},
{
id: 2,
judul: "Anime Contoh 2",
kategori: "Terbaru",
tipe: "Anime",
tahun: 2026,
deskripsi: "Contoh anime terbaru.",
status: "Baru"
},
{
id: 3,
judul: "Film Contoh 1",
kategori: "Film",
tipe: "Film",
tahun: 2026,
deskripsi: "Contoh film dalam katalog ZentaiPai.",
status: "Baru"
}
];

// DATA PENGGUNA
let poin = Number(localStorage.getItem("poin")) || 0;
let komentar = JSON.parse(localStorage.getItem("komentar")) || [];

// ===================================
// MENAMPILKAN KATALOG
// ===================================

function buatKartu(item) {
const kartu = document.createElement("div");
kartu.className = "film";

kartu.innerHTML = `
    <h3>${item.judul}</h3>
    <p>${item.tipe} • ${item.tahun}</p>
    <p>${item.status === "Baru" ? "🆕 BARU" : "🔥 POPULER"}</p>
    <button type="button">Lihat Detail</button>
`;

kartu.querySelector("button").onclick = function () {
    tampilkanDetail(item.id);
};

return kartu;

}

function tampilkanKatalog() {
const populer = document.getElementById("animePopuler");
const terbaru = document.getElementById("animeTerbaru");
const film = document.getElementById("filmTerbaru");

populer.innerHTML = "";
terbaru.innerHTML = "";
film.innerHTML = "";

katalog.forEach(item => {
    if (item.tipe === "Anime" && item.kategori === "Populer") {
        populer.appendChild(buatKartu(item));
    }

    if (item.tipe === "Anime" && item.status === "Baru") {
        terbaru.prepend(buatKartu(item));
    }

    if (item.tipe === "Film") {
        film.appendChild(buatKartu(item));
    }
});

}

// ===================================
// DETAIL
// ===================================

function tampilkanDetail(id) {
const item = katalog.find(data => data.id === id);

if (!item) return;

const detail = document.getElementById("detail");

detail.innerHTML = `
    <h2>${item.judul}</h2>
    <p>${item.tipe} • ${item.tahun}</p>
    <p>${item.deskripsi}</p>

    <h3>Berikan Rating</h3>

    <button onclick="beriRating(1)">⭐ 1</button>
    <button onclick="beriRating(2)">⭐ 2</button>
    <button onclick="beriRating(3)">⭐ 3</button>
    <button onclick="beriRating(4)">⭐ 4</button>
    <button onclick="beriRating(5)">⭐ 5</button>

    <p id="pesanRating"></p>

    <p>Video hanya dapat diputar jika tersedia sumber resmi dan berizin.</p>
`;

detail.scrollIntoView({ behavior: "smooth" });

}

// ===================================
// RATING
// ===================================

function beriRating(nilai) {
document.getElementById("pesanRating").textContent =
"Terima kasih! Rating kamu: " + nilai + " bintang.";
}

// ===================================
// PENCARIAN
// ===================================

function cariFilm() {
const kata = document.getElementById("pencarian")
.value.toLowerCase().trim();

const hasil = katalog.filter(item =>
    item.judul.toLowerCase().includes(kata)
);

const populer = document.getElementById("animePopuler");
const terbaru = document.getElementById("animeTerbaru");
const film = document.getElementById("filmTerbaru");

populer.innerHTML = "";
terbaru.innerHTML = "";
film.innerHTML = "";

hasil.forEach(item => {
    if (item.tipe === "Anime") {
        terbaru.appendChild(buatKartu(item));
    } else {
        film.appendChild(buatKartu(item));
    }
});

}

// ===================================
// KOMENTAR
// ===================================

function tampilkanKomentar() {
const daftar = document.getElementById("daftarKomentar");

daftar.innerHTML = "";

komentar.forEach(item => {
    const p = document.createElement("p");
    p.textContent = item.nama + ": " + item.isi;
    daftar.appendChild(p);
});

}

function kirimKomentar() {
const nama = document.getElementById("nama").value.trim();
const isi = document.getElementById("isiKomentar").value.trim();

if (!nama || !isi) {
    alert("Nama dan komentar harus diisi!");
    return;
}

komentar.unshift({ nama, isi });

localStorage.setItem("komentar", JSON.stringify(komentar));

document.getElementById("nama").value = "";
document.getElementById("isiKomentar").value = "";

tampilkanKomentar();

}

// ===================================
// NAVIGASI
// ===================================

function keBeranda() {
document.getElementById("beranda")
.scrollIntoView({ behavior: "smooth" });
}

function kePencarian() {
document.getElementById("pencarian").scrollIntoView({
behavior: "smooth"
});

document.getElementById("pencarian").focus();

}

function keKomunitas() {
document.getElementById("komunitas")
.scrollIntoView({ behavior: "smooth" });
}

function bukaProfil() {
document.getElementById("profil")
.scrollIntoView({ behavior: "smooth" });
}

// ===================================
// PROFIL DAN POIN
// ===================================

function perbaruiProfil() {
const level = Math.floor(poin / 50) + 1;
const kemajuan = poin % 50;

document.getElementById("poin").textContent = poin;
document.getElementById("level").textContent = level;

document.getElementById("kemajuanLevel").value = kemajuan;

}

// ===================================
// MULAI APLIKASI
// ===================================

document.getElementById("pencarian").addEventListener("keydown", function(event) {
if (event.key === "Enter") {
cariFilm();
}
});

tampilkanKatalog();
tampilkanKomentar();
perbaruiProfil();