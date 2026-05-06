import { isConstructorDeclaration } from "typescript";

// GUNAKAN URL TERBARU DARI GOOGLE APPS SCRIPT ANDA
const scriptURL =
  "https://script.google.com/macros/s/AKfycbza0OIfZ_R3hT2If8IR-Jma4TApkgXK5wm7_oEaLElGmtYCWH9rVjf-Szab2MkMIG_r1Q/exec";

// --- BAGIAN 1: LOGIKA FORM (Hanya jalan di index.html) ---
const form = document.getElementById("submitForm");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const submitButton = document.getElementById("submitButton");
    const statusElement = document.getElementById("status");

    if (submitButton) submitButton.disabled = true;
    if (statusElement) statusElement.innerText = "Sedang mengirim...";

    const data = {
      fullName: document.getElementById("fullName").value,
      city: document.getElementById("city").value,
      gender: document.getElementById("gender").value,
      email: document.getElementById("email").value,
      phoneNumber: document.getElementById("phoneNumber").value,
    };

    fetch(scriptURL, {
      method: "POST",
      mode: "no-cors",
      body: JSON.stringify(data),
    })
      .then(() => {
        if (statusElement)
          statusElement.innerText = "Data berhasil dikirim! Mengalihkan...";
        form.reset();
        setTimeout(() => {
          window.location.href = "participants.html";
        }, 2000);
      })
      .catch((error) => {
        if (statusElement) statusElement.innerText = "Terjadi kesalahan!";
        if (submitButton) submitButton.disabled = false;
        console.error("Error!", error.message);
      });
  });
}

// --- BAGIAN 2: LOGIKA TABEL (Hanya jalan di participants.html) ---
async function loadData() {
  const tableBody = document.getElementById("tableBody");
  const loading = document.getElementById("loading");
  const table = document.getElementById("dataTable");

  // Jika elemen tabel tidak ada di halaman ini, jangan jalankan fetch
  if (!tableBody) return;

  try {
    const response = await fetch(scriptURL, {
      redirect: "follow",
      method: "GET",
    });

    if (!response.ok) throw new Error("Respon network tidak ok");

    const data = await response.json();

    // console.log(data);
    tableBody.innerHTML = "";

    data.forEach((item) => {
      let row = `<tr>
                <td>${item.fullName || "-"}</td>
                <td>${item.city || "-"}</td>
                <td>${item.gender || "-"}</td>
                <td>${item.email || "-"}</td>
                <td>${item.phoneNumber || "-"}</td>
            </tr>`;
      tableBody.innerHTML += row;
    });

    if (loading) loading.style.display = "none";
    if (table) table.style.display = "table";
  } catch (error) {
    console.error("Error:", error);
    if (loading) loading.innerText = "Gagal memuat data: " + error.message;
  }
}

// Opsional: Jalankan loadData otomatis jika elemen tabel ditemukan
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("tableBody")) {
    loadData();
  }
});
