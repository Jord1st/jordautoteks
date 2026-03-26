let database = {
  "halo": "Halo, ada yang bisa saya bantu?",
  "alamat": "Alamat kami di Jalan Contoh No. 12",
  "closing": "Terima kasih, semoga harimu menyenangkan"
};

// load dari localStorage
if (localStorage.getItem("db")) {
  database = JSON.parse(localStorage.getItem("db"));
}

// =================== HALAMAN UTAMA ===================

function cekData() {
  const input = document.getElementById("reff")?.value.trim().toLowerCase();
  const hasil = document.getElementById("hasil");
  document.getElementById("copyBtn").innerText = "Copy";
  

  if (!hasil) return;

  if (database[input]) {
    hasil.innerText = database[input];
  } else {
    hasil.innerText = "Data tidak ditemukan";
  }

  // reset tombol copy
  const btn = document.getElementById("copyBtn");
  if (btn) btn.innerText = "Copy";
}

function bukaResponses() {
  window.location.href = "responses.html";
}

// autocomplete
function showSuggestions() {
  const input = document.getElementById("reff").value.toLowerCase();
  const box = document.getElementById("suggestions");

  if (!box) return;

  box.innerHTML = "";

  if (!input) return;

  for (let key in database) {
    if (key.includes(input)) {
      const div = document.createElement("div");
      div.innerText = key;

      div.onclick = () => {
        document.getElementById("reff").value = key;
        document.getElementById("hasil").innerText = database[key];
        box.innerHTML = "";

        const btn = document.getElementById("copyBtn");
        if (btn) btn.innerText = "Copy";
      };

      box.appendChild(div);
    }
  }
}

// tombol copy
function copyHasil() {
  const text = document.getElementById("hasil").innerText;
  const btn = document.getElementById("copyBtn");

  if (!text || text === "Data tidak ditemukan") return;

  navigator.clipboard.writeText(text);

  btn.innerText = "✔️ Copied";

  setTimeout(() => {
    btn.innerText = "Copy";
  }, 2000);
}

// =================== STORAGE ===================

function simpanDB() {
  localStorage.setItem("db", JSON.stringify(database));
}

// =================== RESPONSES ===================

// tambah data
function tambahData() {
  const key = document.getElementById("keyBaru").value.trim().toLowerCase();
  const text = document.getElementById("textBaru").value.trim();

  if (!key || !text) return alert("Isi dulu!");

  database[key] = text;
  simpanDB();
  renderList();
}

// hapus data
function hapusData(key) {
  if (!confirm("Yakin mau hapus?")) return;

  delete database[key];
  simpanDB();
  renderList();
}

// render list
function renderList(filter = "") {
  const list = document.getElementById("list");
  if (!list) return;

  list.innerHTML = "";

  let nomor = 1;

  for (let key in database) {
    if (!key.includes(filter) && !database[key].includes(filter)) continue;

    const div = document.createElement("div");
    div.className = "item";

    div.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <b>#${key}</b>
        <button onclick="hapusData('${key}')">❌</button>
      </div>
      <div>${database[key]}</div>
      <small>Response ${nomor}</small>
    `;

    div.onclick = (e) => {
      if (e.target.tagName === "BUTTON") return;

      navigator.clipboard.writeText(database[key]);
      alert("Teks disalin!");
    };

    list.appendChild(div);
    nomor++;
  }
}

// search
function cariData() {
  const value = document.getElementById("search").value.toLowerCase();
  renderList(value);
}

// load halaman responses
function loadResponses() {
  renderList();
}