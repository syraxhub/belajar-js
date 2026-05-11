const form = document.getElementById("formInput");
const dataListDiv = document.getElementById("dataList");

// Jalankan fungsi loadData saat halaman dimuat
document.addEventListener("DOMContentLoaded", loadData);

// Handle form submit
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const vendor = document.getElementById("vendor").value;
  const material = document.getElementById("material").value;
  const price = document.getElementById("price").value;

  try {
    // Kirim data ke server via POST request
    const response = await fetch("/api/data", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        vendor,
        material,
        price: parseInt(price),
      }),
    });

    if (response.ok) {
      // Clear form
      form.reset();
      // Reload data
      loadData();
    }
  } catch (error) {
    console.error("Error:", error);
  }
});

// Load dan tampilkan semua data
async function loadData() {
  try {
    const response = await fetch("/api/data");
    const data = await response.json();

    // Clear previous data
    dataListDiv.innerHTML = "";

    // Tampilkan data
    data.forEach((item, index) => {
      const div = document.createElement("div");
      div.className = "data-item";
      div.innerHTML = `
        <p><strong>${item.vendor}</strong></p>
        <p>${item.material}</p>
        <p class="price">Rp ${item.price.toLocaleString("id-ID")}</p>
        <button class="delete-btn" onclick="deleteData(${index})">Hapus</button>
      `;
      dataListDiv.appendChild(div);
    });
  } catch (error) {
    console.error("Error loading data:", error);
  }
}

// Delete data
async function deleteData(index) {
  try {
    await fetch(`/api/data/${index}`, {
      method: "DELETE",
    });
    loadData();
  } catch (error) {
    console.error("Error:", error);
  }
}
