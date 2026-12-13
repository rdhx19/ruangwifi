const STORAGE_KEY = "ruangwifi.dashboard.v1";
const defaultPackages = [
  { id: "p-1", name: "Paket 1 Jam", duration: "1 jam", price: 3000, speed: "2 Mbps", profile: "1jam", active: true },
  { id: "p-2", name: "Paket 3 Jam", duration: "3 jam", price: 5000, speed: "2 Mbps", profile: "3jam", active: true },
  { id: "p-3", name: "Paket Harian", duration: "24 jam", price: 10000, speed: "2 Mbps", profile: "1hari", active: true }
];

const packageList = document.getElementById("package-list");
const modalBackdrop = document.getElementById("modal-backdrop");
const modalContent = document.getElementById("modal-content");
const checkoutPanel = document.getElementById("checkout-panel");
const paymentStatus = document.getElementById("payment-status");
const checkoutActions = document.getElementById("checkout-actions");
const PAYMENT_WINDOW_MS = 90 * 1000;
let selectedPackage = null;
let paymentState = "idle";
let paymentDeadline = 0;
let paymentTimerId = null;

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
    button.setAttribute("aria-pressed", String(selectedPackage?.id === item.id));
    button.classList.toggle("selected", selectedPackage?.id === item.id);
    button.disabled = paymentState === "pending" || paymentState === "active";
    const copy = document.createElement("span");
    const name = document.createElement("strong");
    name.textContent = item.name;
    const details = document.createElement("small");
    details.textContent = `${item.duration} akses · ${item.speed}`;
    copy.append(name, details);

    const price = document.createElement("b");
    price.textContent = `${money(item.price)} →`;
    button.append(copy, price);
    button.addEventListener("click", () => selectPackage(item));
    packageList.append(button);
  });
  renderCheckout();
}

function selectPackage(item) {
  if (paymentState === "pending" || paymentState === "active") return;
  selectedPackage = item;
  if (paymentState === "expired") paymentState = "idle";
  renderPackages();
}

function renderCheckout() {
  checkoutPanel.hidden = !selectedPackage;
  if (!selectedPackage) return;

  document.getElementById("selected-package-name").textContent =
    `${selectedPackage.name} · ${selectedPackage.duration} · ${selectedPackage.speed}`;
  document.getElementById("selected-package-price").textContent = money(selectedPackage.price);
  renderPaymentStatus();
  renderCheckoutActions();
}

function renderPaymentStatus() {
  paymentStatus.replaceChildren();
  paymentStatus.hidden = paymentState === "idle";
  if (paymentState === "idle") return;

  const message = document.createElement("strong");
  message.className = "payment-status-message";
  const details = document.createElement("span");

  if (paymentState === "pending") {
    message.textContent = "Akses sementara demo aktif untuk pembayaran.";
    details.textContent = "Ini hanya simulasi; perangkat belum tersambung ke internet atau MikroTik.";
    const countdown = document.createElement("time");
    countdown.className = "payment-countdown";
    countdown.id = "payment-countdown";
    countdown.setAttribute("aria-label", "Sisa waktu pembayaran");
    countdown.textContent = formatCountdown(paymentDeadline - Date.now());
    paymentStatus.append(message, details, countdown);
    return;
  }

  if (paymentState === "expired") {
    message.textContent = "Waktu pembayaran demo habis.";
    details.textContent = "Paket belum aktif. Pilih Bayar lagi untuk mengulang simulasi.";
    paymentStatus.append(message, details);
    return;
  }

  message.textContent = `Pembayaran demo berhasil · ${selectedPackage.name} aktif.`;
  details.textContent = `Profil ${selectedPackage.profile || "belum dikonfigurasi"} dipilih. Status router tidak berubah karena ini hanya demo.`;
  paymentStatus.append(message, details);
}

function renderCheckoutActions() {
  checkoutActions.replaceChildren();
  const button = document.createElement("button");
  button.type = "button";
  button.className = "button button-primary";

  if (paymentState === "pending") {
    button.textContent = "Sudah bayar (demo)";
    button.addEventListener("click", confirmDemoPayment);
  } else if (paymentState === "active") {
    button.textContent = "Paket aktif (demo)";
    button.disabled = true;
  } else {
    button.textContent = paymentState === "expired" ? "Bayar lagi" : "Bayar";
    button.addEventListener("click", openPaymentAlert);
  }

  checkoutActions.append(button);
}

function createModalHeader(titleText, descriptionText) {
  const header = document.createElement("div");
  header.className = "modal-header";
  const headingCopy = document.createElement("div");
  const title = document.createElement("h2");
  title.id = "modal-title";
  title.textContent = titleText;
  const description = document.createElement("p");
  description.textContent = descriptionText;
  headingCopy.append(title, description);
  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.className = "modal-close";
  closeButton.setAttribute("aria-label", "Tutup");
  closeButton.textContent = "×";
  closeButton.addEventListener("click", closeModal);
  header.append(headingCopy, closeButton);
  return { header, closeButton };
}

function openPaymentAlert() {
  if (!selectedPackage) return;
  const { header, closeButton } = createModalHeader("Konfirmasi pembayaran", "Akses sementara diberikan untuk menyelesaikan pembayaran.");
  const note = document.createElement("p");
  note.className = "modal-note";
  note.textContent = `Anda akan diberi akses internet selama 1 menit 30 detik untuk melakukan pembayaran paket ${selectedPackage.name} (${money(selectedPackage.price)}). Hitung mundur dimulai setelah Anda melanjutkan.`;
  const warning = document.createElement("p");
  warning.className = "demo-warning";
  warning.textContent = "Mode demo: akses internet dan QRIS belum terhubung. Tombol “Sudah bayar (demo)” hanya mensimulasikan konfirmasi pembayaran.";

  const actions = document.createElement("div");
  actions.className = "modal-actions";
  const cancelButton = document.createElement("button");
  cancelButton.type = "button";
  cancelButton.className = "button button-light";
  cancelButton.textContent = "Batal";
  cancelButton.addEventListener("click", closeModal);
  const continueButton = document.createElement("button");
  continueButton.type = "button";
  continueButton.className = "button button-primary";
  continueButton.textContent = "Mulai akses & bayar";
  continueButton.addEventListener("click", startPaymentWindow);
  actions.append(cancelButton, continueButton);

  modalContent.replaceChildren(header, note, warning, actions);
  modalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
  closeButton.focus();
}

function startPaymentWindow() {
  if (!selectedPackage) return;
  if (paymentTimerId !== null) window.clearInterval(paymentTimerId);
  paymentState = "pending";
  paymentDeadline = Date.now() + PAYMENT_WINDOW_MS;
  closeModal();
  renderPackages();
  paymentTimerId = window.setInterval(updatePaymentCountdown, 250);
}

function confirmDemoPayment() {
  if (paymentState !== "pending") return;
  if (paymentTimerId !== null) window.clearInterval(paymentTimerId);
  paymentTimerId = null;
  paymentDeadline = 0;
  paymentState = "active";
  renderPackages();
}

function formatCountdown(milliseconds) {
  const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000));
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function updatePaymentCountdown() {
  const remaining = paymentDeadline - Date.now();
  if (remaining <= 0) {
    window.clearInterval(paymentTimerId);
    paymentTimerId = null;
    paymentDeadline = 0;
    paymentState = "expired";
    renderPackages();
    return;
  }
  const countdown = document.getElementById("payment-countdown");
  if (countdown) countdown.textContent = formatCountdown(remaining);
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
