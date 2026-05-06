async function getData() {
  try {
    const response = await fetch(
      "https://script.google.com/macros/s/AKfycbza0OIfZ_R3hT2If8IR-Jma4TApkgXK5wm7_oEaLElGmtYCWH9rVjf-Szab2MkMIG_r1Q/exec"
    );

    if (!response.ok) throw new Error("Gagal fetch data");

    const data = await response.json();
    return data.slice(1);
  } catch (error) {
    console.error(error);
    return [];
  }
}

function renderCards(data) {
  const container = document.getElementById("cardContainer");

  if (!container) return;

  container.innerHTML = "";

  data.forEach((item) => {
    const genderText = item.gender == 1 ? "Male" : "Female";

    const card = `
      <div class="col-md-4 mb-3">
        <div class="card h-100 border-0 shadow-sm p-4">
            
            <div class="d-flex align-items-center mb-4">
                <img src="https://ui-avatars.com/api/?name=${item.fullName}&background=random" 
                     class="rounded-circle me-3" width="60" height="60">
                <div>
                    <h6 class="mb-0 fw-bold">
                      ${item.fullName}
                      <i class="bi bi-patch-check-fill text-success"></i>
                    </h6>
                    <small class="text-muted">${genderText}</small>
                </div>
            </div>
            
            <div class="info-box d-flex border rounded p-3 mb-3">
                <div class="flex-grow-1 border-end">
                    <small class="d-block fw-bold mb-1">${item.city}</small>
                    <small class="text-muted smaller">${item.phoneNumber}</small>
                </div>
                <div class="ps-3 text-center">
                    <small class="d-block fw-bold mb-1">${item.email}</small>
                    <small class="text-muted smaller text-uppercase">Email</small>
                </div>
            </div>

            <div class="d-flex gap-2 mb-4">
                <button class="btn btn-outline-secondary btn-sm w-100 py-2">Wishlist</button>
                <button class="btn btn-outline-primary btn-sm w-100 py-2">Invite</button>
            </div>
            
            <p class="text-center text-muted small mb-0">
              May not be available
            </p>

        </div>
      </div>
    `;

    container.insertAdjacentHTML("beforeend", card);
  });
}

async function init() {
  const data = await getData();
  renderCards(data);
}

document.addEventListener("DOMContentLoaded", init);
