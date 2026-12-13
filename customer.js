const STORAGE_KEY = "ruangwifi.dashboard.v1";
const defaultPackages = [
  { id: "p-1", name: "Paket 1 Jam", duration: "1 jam", price: 3000, speed: "2 Mbps", active: true },
  { id: "p-2", name: "Paket 3 Jam", duration: "3 jam", price: 5000, speed: "2 Mbps", active: true },
  { id: "p-3", name: "Paket Harian", duration: "24 jam", price: 10000, speed: "2 Mbps", active: true }
];

const packageList = document.getElementById("package-list");
const modalBackdrop = document.getElementById("modal-backdrop");
const modalContent = document.getElementById("modal-content");

function readPackages() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return defaultPackages;

  const parsed = JSON.parse(saved);
  if (!parsed || !Array.isArray(parsed.packages)) {
    throw new Error("Data paket tersimpan tidak valid.");
  }

  return parsed.packages.filter((item) =>
    item &&
    item.active === true &&
    typeof item.name === "string" &&
    typeof item.duration === "string" &&
    typeof item.speed === "string" &&
    Number.isSafeInteger(item.price) &&
    item.price > 0
  );
}

function money(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(value);
}

function renderPackages() {
  let packages;
  try {
    packages = readPackages();
  } catch (error) {
    console.error("Daftar paket tidak bisa dimuat.", error);
    packageList.textContent = "Daftar paket tidak bisa dimuat. Muat ulang halaman atau hubungi admin.";
    packageList.className = "portal-package-list empty-state";
    return;
  }

  if (!packages.length) {
    packageList.textContent = "Belum ada paket yang aktif.";
    packageList.className = "portal-package-list empty-state";
    return;
  }

  packageList.replaceChildren();
  packageList.className = "portal-package-list";
  packages.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "portal-package";
    button.setAttribute("aria-label", `Pilih ${item.name}, ${money(item.price)}`);

    const copy = document.createElement("span");
    const name = document.createElement("strong");
    name.textContent = item.name;
    const details = document.createElement("small");
    details.textContent = `${item.duration} akses · ${item.speed}`;
    copy.append(name, details);

    const price = document.createElement("b");
    price.textContent = `${money(item.price)} →`;
    button.append(copy, price);
    button.addEventListener("click", () => openPaymentPreview(item));
    packageList.append(button);
  });
}

function openPaymentPreview(item) {
  const header = document.createElement("div");
  header.className = "modal-header";
  const headingCopy = document.createElement("div");
  const title = document.createElement("h2");
  title.id = "modal-title";
  title.textContent = "Konfirmasi paket";
  const description = document.createElement("p");
  description.textContent = "Periksa pilihan sebelum lanjut ke pembayaran.";
  headingCopy.append(title, description);
  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.className = "modal-close";
  closeButton.setAttribute("aria-label", "Tutup");
  closeButton.textContent = "×";
  closeButton.addEventListener("click", closeModal);
  header.append(headingCopy, closeButton);

  const note = document.createElement("p");
  note.className = "modal-note";
  note.textContent = "QRIS Midtrans belum tersambung. Tidak ada pembayaran atau voucher yang akan dibuat.";

  const fields = document.createElement("div");
  fields.className = "form-grid";
  [
    ["Paket", item.name],
    ["Durasi akses", item.duration],
    ["Kecepatan", item.speed],
    ["Total", money(item.price)]
  ].forEach(([labelText, value]) => {
    const field = document.createElement("div");
    field.className = "form-field";
    const label = document.createElement("label");
    label.textContent = labelText;
    const input = document.createElement("input");
    input.readOnly = true;
    input.value = value;
    field.append(label, input);
    fields.append(field);
  });

  const actions = document.createElement("div");
  actions.className = "modal-actions";
  const payButton = document.createElement("button");
  payButton.type = "button";
  payButton.className = "button button-primary";
  payButton.textContent = "QRIS belum tersedia";
  payButton.disabled = true;
  actions.append(payButton);

  modalContent.replaceChildren(header, note, fields, actions);
  modalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
  closeButton.focus();
}

function closeModal() {
  modalBackdrop.hidden = true;
  document.body.style.overflow = "";
}

modalBackdrop.addEventListener("click", (event) => {
  if (event.target === modalBackdrop) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

renderPackages();
