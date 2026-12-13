const STORAGE_KEY = "ruangwifi.dashboard.v1";

const icons = {
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3.5" y="3.5" width="7" height="7" rx="1.4"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.4"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.4"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.4"/></svg>',
  receipt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 3.5h12v17l-2.5-1.6-3.5 1.6-3.5-1.6L6 20.5v-17Z"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>',
  ticket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 7.5h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4v-3Z"/><path d="M13.5 8v2m0 2v2m0 2v1"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m12 3.8 8 4.1v8.2l-8 4.1-8-4.1V7.9l8-4.1Z"/><path d="m4.4 7.8 7.6 4 7.6-4M12 12v8"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3.5 19 6v5.3c0 4.4-2.8 7.5-7 9.2-4.2-1.7-7-4.8-7-9.2V6l7-2.5Z"/><path d="m9 12 2 2 4-4"/></svg>',
  more: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>',
  external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M13.5 4H20v6.5M20 4l-9 9"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 5v14M5 12h14"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M5 16v4h14v-4"/></svg>',
  arrowUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m7 14 5-5 5 5"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19v-1.5a5.5 5.5 0 0 1 11 0V19h-11ZM16 5.2a3.2 3.2 0 0 1 0 6.2m2 2.2a5 5 0 0 1 2.5 4.3V19h-3"/></svg>',
  money: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M7 15h3"/><circle cx="16.5" cy="14" r="2"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  wifi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3.5 9a13 13 0 0 1 17 0M6.7 12.3a8 8 0 0 1 10.6 0M9.8 15.5a3.5 3.5 0 0 1 4.4 0"/><circle cx="12" cy="19" r="1" fill="currentColor"/></svg>',
  dots: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 12 4 4L19 6"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m6 6 12 12M18 6 6 18"/></svg>',
  speed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 17a8 8 0 1 1 16 0M12 13l4-4"/><path d="M7 17h.01M17 17h.01"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M7.5 3v4M16.5 3v4M3.5 10h17"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m15 18-6-6 6-6"/></svg>'
};

const currentDate = new Date();
const dateOffset = (days, hours = 12) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(hours, 0, 0, 0);
  return date.toISOString();
};

const seedData = {
  packages: [
    { id: "p-1", name: "Paket 1 Jam", duration: "1 jam", price: 3000, speed: "2 Mbps", profile: "1jam", active: true },
    { id: "p-2", name: "Paket 3 Jam", duration: "3 jam", price: 5000, speed: "2 Mbps", profile: "3jam", active: true },
    { id: "p-3", name: "Paket Harian", duration: "24 jam", price: 10000, speed: "2 Mbps", profile: "1hari", active: true }
  ],
  transactions: [
    { id: "TRX-261213-0081", customer: "Rizky Pratama", packageName: "Paket Harian", amount: 10000, method: "QRIS", status: "Berhasil", date: dateOffset(0, 12) },
    { id: "TRX-261213-0080", customer: "Siti Rahma", packageName: "Paket 3 Jam", amount: 5000, method: "QRIS", status: "Menunggu", date: dateOffset(0, 11) },
    { id: "TRX-261212-0079", customer: "Dimas Saputra", packageName: "Paket 1 Jam", amount: 3000, method: "Tunai", status: "Berhasil", date: dateOffset(1, 18) },
    { id: "TRX-261212-0078", customer: "Nadia Putri", packageName: "Paket Harian", amount: 10000, method: "QRIS", status: "Berhasil", date: dateOffset(1, 15) },
    { id: "TRX-261211-0077", customer: "Fajar Hidayat", packageName: "Paket 3 Jam", amount: 5000, method: "QRIS", status: "Berhasil", date: dateOffset(2, 20) },
    { id: "TRX-261211-0076", customer: "Ayu Lestari", packageName: "Paket 1 Jam", amount: 3000, method: "Tunai", status: "Berhasil", date: dateOffset(2, 16) },
    { id: "TRX-261210-0075", customer: "Rian Kurniawan", packageName: "Paket Harian", amount: 10000, method: "QRIS", status: "Berhasil", date: dateOffset(3, 10) },
    { id: "TRX-261209-0074", customer: "Maya Anggraini", packageName: "Paket 3 Jam", amount: 5000, method: "QRIS", status: "Gagal", date: dateOffset(4, 9) }
  ],
  vouchers: [
    { id: "VCH-00081", username: "wifi-7k2p", password: "••••••", packageName: "Paket Harian", mac: "A4:5E:60:••:••:91", status: "Online", createdAt: dateOffset(0, 12), expiresAt: dateOffset(-1, 12) },
    { id: "VCH-00079", username: "wifi-3m8q", password: "••••••", packageName: "Paket 1 Jam", mac: "B0:BE:76:••:••:2A", status: "Aktif", createdAt: dateOffset(1, 18), expiresAt: dateOffset(1, 19) },
    { id: "VCH-00078", username: "wifi-9x4r", password: "••••••", packageName: "Paket Harian", mac: "DC:A6:32:••:••:17", status: "Aktif", createdAt: dateOffset(1, 15), expiresAt: dateOffset(2, 15) },
    { id: "VCH-00077", username: "wifi-2b6n", password: "••••••", packageName: "Paket 3 Jam", mac: "—", status: "Kedaluwarsa", createdAt: dateOffset(2, 20), expiresAt: dateOffset(2, 23) },
    { id: "VCH-00076", username: "wifi-5c1w", password: "••••••", packageName: "Paket 1 Jam", mac: "—", status: "Kedaluwarsa", createdAt: dateOffset(2, 16), expiresAt: dateOffset(2, 17) }
  ]
};

const pageNames = {
  overview: "Ringkasan",
  transactions: "Transaksi",
  vouchers: "Voucher",
  packages: "Paket internet"
};
let state = loadState();
let activePage = "overview";
let transactionQuery = "";
let voucherQuery = "";
let transactionFilter = "Semua status";
let voucherFilter = "Semua voucher";

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return structuredClone(seedData);
    const parsed = JSON.parse(saved);
    if (!parsed || !Array.isArray(parsed.packages) || !Array.isArray(parsed.transactions) || !Array.isArray(parsed.vouchers)) {
      return structuredClone(seedData);
    }
    return parsed;
  } catch (error) {
    console.error("Data pratinjau tidak bisa dibaca dari penyimpanan browser.", error);
    return structuredClone(seedData);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error("Perubahan tidak bisa disimpan ke penyimpanan browser.", error);
    showToast("Perubahan belum tersimpan. Periksa ruang penyimpanan browser.");
  }
}

function money(value) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);
}

function formatDate(value, options = {}) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short", ...options }).format(date);
}

function formatTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit", hour12: false }).format(date).replace(".", ":");
}

function icon(name) {
  return icons[name] || "";
}

function safeText(value) {
  const node = document.createElement("span");
  node.textContent = String(value ?? "");
  return node.innerHTML;
}

function badge(status) {
  const classes = {
    Berhasil: "success",
    Menunggu: "pending",
    Gagal: "inactive",
    Online: "online",
    Aktif: "success",
    Offline: "offline",
    Kedaluwarsa: "expired",
    Dinonaktifkan: "inactive"
  };
  return `<span class="badge ${classes[status] || "inactive"}">${safeText(status)}</span>`;
}

function setPage(page) {
  if (!pageNames[page]) return;
  activePage = page;
  document.querySelectorAll(".nav-link").forEach((item) => item.classList.toggle("active", item.dataset.page === page));
  document.getElementById("breadcrumb-current").textContent = pageNames[page];
  document.getElementById("sidebar").classList.remove("open");
  renderPage();
}

function renderPage() {
  const content = document.getElementById("page-content");
  if (activePage === "overview") content.innerHTML = renderOverview();
  if (activePage === "transactions") content.innerHTML = renderTransactions();
  if (activePage === "vouchers") content.innerHTML = renderVouchers();
  if (activePage === "packages") content.innerHTML = renderPackages();
  const pending = state.transactions.filter((item) => item.status === "Menunggu").length;
  document.getElementById("pending-count").textContent = pending ? pending : "";
  bindPageEvents();
}

function renderHeading(title, description, actions = "") {
  return `<div class="page-heading"><div><p class="eyebrow">MANAJEMEN HOTSPOT</p><h1>${title}</h1><p class="page-description">${description}</p></div><div class="heading-actions">${actions}</div></div>`;
}

function renderOverview() {
  const monthStart = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
  const paid = state.transactions.filter((item) => item.status === "Berhasil");
  const revenue = paid.filter((item) => new Date(item.date) >= monthStart).reduce((sum, item) => sum + item.amount, 0);
  const online = state.vouchers.filter((item) => item.status === "Online").length;
  const active = state.vouchers.filter((item) => item.status === "Aktif" || item.status === "Online").length;
  const pending = state.transactions.filter((item) => item.status === "Menunggu").length;
  const recent = [...state.transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
  return `${renderHeading("Selamat datang, Admin", "Pantau aktivitas WiFi dan transaksi dari satu tempat.", `<button class="button button-outline" data-action="export"><span>${icon("download")}</span>Unduh laporan</button>`)}
    <div class="info-banner">${icon("info")}<span>Anda sedang melihat <strong>data pratinjau</strong>. Perubahan disimpan di browser ini saja; belum ada koneksi ke QRIS, database, atau MikroTik.</span></div>
    <section class="metric-grid" aria-label="Ringkasan metrik">
      ${metricCard("Pendapatan bulan ini", money(revenue), "data contoh · transaksi berhasil", "money", "")}
      ${metricCard("Transaksi berhasil", paid.length.toLocaleString("id-ID"), `${pending} transaksi menunggu`, "receipt", pending ? "warn" : "neutral")}
      ${metricCard("Pengguna online", online.toLocaleString("id-ID"), "router belum terhubung", "users", "neutral")}
      ${metricCard("Voucher aktif", active.toLocaleString("id-ID"), "termasuk pengguna online", "ticket", "neutral")}
    </section>
    <section class="content-grid">
      <div class="panel">
        <div class="panel-header"><div><h2 class="panel-title">Ringkasan pendapatan</h2><p class="panel-subtitle">Transaksi demo dalam 7 hari terakhir</p></div><select class="select-small" id="chart-range" aria-label="Rentang waktu grafik"><option>7 hari terakhir</option></select></div>
        <div class="chart-wrap">${renderChart()}</div>
        <div class="chart-foot"><span>Total transaksi berhasil</span><strong>${money(paid.reduce((sum, item) => sum + item.amount, 0))}</strong></div>
      </div>
      <div class="panel activity-panel">
        <div class="panel-header"><div><h2 class="panel-title">Aktivitas terbaru</h2><p class="panel-subtitle">Transaksi terkini</p></div><button class="table-link" data-page="transactions">Lihat semua</button></div>
        <div class="activity-list">${recent.map((item) => {
          const initials = item.customer.split(" ").slice(0, 2).map((part) => part[0]).join("");
          return `<div class="activity-item"><span class="activity-avatar">${safeText(initials)}</span><div class="activity-copy"><strong>${safeText(item.customer)}</strong><small>${safeText(item.packageName)} · ${formatTime(item.date)}</small></div><span class="activity-amount">${item.status === "Berhasil" ? "+" : ""}${money(item.amount)}</span></div>`;
        }).join("") || '<div class="empty-state">Belum ada transaksi.</div>'}</div>
      </div>
    </section>
    <section class="panel table-panel">
      <div class="table-toolbar"><div><h2 class="panel-title">Transaksi terbaru</h2><p class="panel-subtitle">Pantau pembayaran QRIS dan tunai</p></div><button class="table-link" data-page="transactions">Lihat semua transaksi&nbsp; →</button></div>
      ${transactionTable(recent, false)}
    </section>`;
}

function metricCard(title, value, caption, symbol, tone) {
  const iconTone = symbol === "money" ? "green" : symbol === "receipt" ? "orange" : symbol === "users" ? "blue" : "purple";
  const changeClass = tone === "warn" ? "warn" : tone === "neutral" ? "neutral" : "";
  return `<article class="metric-card"><div class="metric-top"><span>${title}</span><span class="metric-icon ${iconTone}">${icon(symbol)}</span></div><div class="metric-value">${value}</div><div class="metric-caption"><span class="metric-change ${changeClass}">${tone === "warn" ? "●" : tone === "neutral" ? "—" : ""}</span>${caption}</div></article>`;
}

function renderChart() {
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    return date;
  });
  const values = days.map((date) => state.transactions
    .filter((item) => item.status === "Berhasil" && new Date(item.date).toDateString() === date.toDateString())
    .reduce((sum, item) => sum + item.amount, 0));
  const max = Math.max(10000, ...values);
  const xStart = 43;
  const xEnd = 454;
  const yTop = 13;
  const yBottom = 154;
  const points = values.map((value, index) => ({
    x: xStart + ((xEnd - xStart) / (values.length - 1)) * index,
    y: yBottom - (value / max) * (yBottom - yTop)
  }));
  const line = points.map((point, index) => `${index ? "L" : "M"}${point.x},${point.y}`).join(" ");
  const area = `${line} L${xEnd},${yBottom} L${xStart},${yBottom} Z`;
  const gridLines = [0, 1, 2, 3].map((step) => {
    const y = yTop + (yBottom - yTop) * step / 3;
    return `<line class="chart-grid" x1="42" y1="${y}" x2="458" y2="${y}"/><text class="chart-label" x="0" y="${y + 3}">${step === 0 ? money(max).replace("Rp", "Rp ") : step === 1 ? money(max * .67).replace("Rp", "Rp ") : step === 2 ? money(max * .33).replace("Rp", "Rp ") : "Rp 0"}</text>`;
  }).join("");
  const labels = days.map((date, index) => `<text class="chart-label" text-anchor="middle" x="${points[index].x}" y="178">${new Intl.DateTimeFormat("id-ID", { weekday: "short" }).format(date)}</text>`).join("");
  return `<svg viewBox="0 0 475 185" role="img" aria-label="Grafik pendapatan tujuh hari terakhir">${gridLines}<defs><linearGradient id="chart-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#6eaf80" stop-opacity=".2"/><stop offset="100%" stop-color="#6eaf80" stop-opacity="0"/></linearGradient></defs><path class="chart-area" d="${area}"/><path class="chart-line" d="${line}"/>${points.map((point) => `<circle class="chart-dot" cx="${point.x}" cy="${point.y}" r="3.5"/>`).join("")}${labels}</svg>`;
}

function renderTransactions() {
  const actions = `<button class="button button-outline" data-action="export"><span>${icon("download")}</span>Ekspor CSV</button>`;
  const list = [...state.transactions].sort((a, b) => new Date(b.date) - new Date(a.date));
  return `${renderHeading("Transaksi", "Lihat riwayat pembayaran dan status pesanan.", actions)}
    <div class="info-banner">${icon("info")}<span>Notifikasi pembayaran belum diverifikasi oleh payment gateway. Data ini hanya untuk pratinjau tampilan.</span></div>
    <section class="panel table-panel">
      <div class="table-toolbar">
        <div class="table-toolbar-left"><div><h2 class="panel-title">Semua transaksi</h2><p class="panel-subtitle">${list.length} transaksi demo</p></div></div>
        <div class="toolbar-tools"><label class="search-box">${icon("search")}<input id="transaction-search" type="search" placeholder="Cari nama atau ID..." value="${safeText(transactionQuery)}" /></label><select class="select-small" id="transaction-filter" aria-label="Filter status"><option ${transactionFilter === "Semua status" ? "selected" : ""}>Semua status</option><option ${transactionFilter === "Berhasil" ? "selected" : ""}>Berhasil</option><option ${transactionFilter === "Menunggu" ? "selected" : ""}>Menunggu</option><option ${transactionFilter === "Gagal" ? "selected" : ""}>Gagal</option></select></div>
      </div>
      <div id="transaction-table">${transactionTable(filterTransactions(list), true)}</div>
      <div class="pagination"><span>Menampilkan ${filterTransactions(list).length} dari ${list.length} transaksi</span><div class="pagination-controls"><button class="page-control active">1</button></div></div>
    </section>`;
}

function transactionTable(list, includeActions = true) {
  if (!list.length) return '<div class="empty-state">Tidak ada transaksi yang cocok dengan pencarian.</div>';
  return `<div class="table-wrap"><table><thead><tr><th>ID TRANSAKSI</th><th>PELANGGAN</th><th>PAKET</th><th>METODE</th><th>TANGGAL</th><th>JUMLAH</th><th>STATUS</th>${includeActions ? "<th></th>" : ""}</tr></thead><tbody>${list.map((item) => `<tr><td><span class="cell-primary">${safeText(item.id)}</span></td><td><span class="cell-primary">${safeText(item.customer)}</span></td><td>${safeText(item.packageName)}</td><td>${safeText(item.method)}</td><td>${formatDate(item.date)}<span class="cell-secondary">${formatTime(item.date)} WIB</span></td><td class="amount-cell">${money(item.amount)}</td><td>${badge(item.status)}</td>${includeActions ? `<td><button class="action-button" aria-label="Lihat detail transaksi ${safeText(item.id)}" title="Lihat detail transaksi" data-action="transaction-menu" data-id="${safeText(item.id)}">${icon("dots")}</button></td>` : ""}</tr>`).join("")}</tbody></table></div>`;
}

function filterTransactions(list) {
  return list.filter((item) => {
    const queryMatch = `${item.id} ${item.customer} ${item.packageName}`.toLowerCase().includes(transactionQuery.toLowerCase());
    return queryMatch && (transactionFilter === "Semua status" || item.status === transactionFilter);
  });
}

function renderVouchers() {
  const actions = `<button class="button button-primary" data-action="new-voucher"><span>${icon("plus")}</span>Buat voucher</button>`;
  const sorted = [...state.vouchers].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  return `${renderHeading("Voucher", "Kelola akses hotspot dan status pengguna.", actions)}
    <div class="info-banner">${icon("info")}<span>Voucher ini hanya contoh. Penguncian MAC, pembatasan satu perangkat, dan masa berlaku belum diterapkan di router.</span></div>
    <section class="panel table-panel">
      <div class="table-toolbar"><div><h2 class="panel-title">Semua voucher</h2><p class="panel-subtitle">${state.vouchers.length} voucher demo</p></div>
        <div class="toolbar-tools"><label class="search-box">${icon("search")}<input id="voucher-search" type="search" placeholder="Cari voucher..." value="${safeText(voucherQuery)}" /></label><select class="select-small" id="voucher-filter" aria-label="Filter voucher"><option ${voucherFilter === "Semua voucher" ? "selected" : ""}>Semua voucher</option><option ${voucherFilter === "Online" ? "selected" : ""}>Online</option><option ${voucherFilter === "Offline" ? "selected" : ""}>Offline</option><option ${voucherFilter === "Aktif" ? "selected" : ""}>Aktif</option><option ${voucherFilter === "Kedaluwarsa" ? "selected" : ""}>Kedaluwarsa</option><option ${voucherFilter === "Dinonaktifkan" ? "selected" : ""}>Dinonaktifkan</option></select></div>
      </div>
      <div id="voucher-table">${voucherTable(filterVouchers(sorted))}</div>
      <div class="pagination"><span>Menampilkan ${filterVouchers(sorted).length} dari ${sorted.length} voucher</span><div class="pagination-controls"><button class="page-control active">1</button></div></div>
    </section>`;
}

function voucherTable(list) {
  if (!list.length) return '<div class="empty-state">Tidak ada voucher yang cocok dengan pencarian.</div>';
  return `<div class="table-wrap"><table><thead><tr><th>ID / USERNAME</th><th>PAKET</th><th>PERANGKAT PERTAMA</th><th>DIBUAT</th><th>KEDALUWARSA</th><th>STATUS</th><th></th></tr></thead><tbody>${list.map((voucher) => {
    const expired = voucher.status === "Kedaluwarsa";
    const actionLabel = voucher.status === "Online" ? "Putuskan pengguna (pratinjau)" : voucher.status === "Offline" ? "Sambungkan pengguna (pratinjau)" : voucher.status === "Dinonaktifkan" ? "Aktifkan (pratinjau)" : "Nonaktifkan (pratinjau)";
    return `<tr><td><span class="cell-primary">${safeText(voucher.id)}</span><span class="cell-secondary">${safeText(voucher.username)}</span></td><td>${safeText(voucher.packageName)}</td><td>${safeText(voucher.mac)}</td><td>${formatDate(voucher.createdAt)}<span class="cell-secondary">${formatTime(voucher.createdAt)} WIB</span></td><td>${formatDate(voucher.expiresAt)}<span class="cell-secondary">${formatTime(voucher.expiresAt)} WIB</span></td><td>${badge(voucher.status)}</td><td><button class="action-button" aria-label="${actionLabel}: ${safeText(voucher.id)}" title="${expired ? "Voucher kedaluwarsa" : actionLabel}" data-action="toggle-voucher" data-id="${safeText(voucher.id)}" ${expired ? "disabled" : ""}>${icon("dots")}</button></td></tr>`;
  }).join("")}</tbody></table></div>`;
}

function filterVouchers(list) {
  return list.filter((item) => {
    const queryMatch = `${item.id} ${item.username} ${item.packageName}`.toLowerCase().includes(voucherQuery.toLowerCase());
    return queryMatch && (voucherFilter === "Semua voucher" || item.status === voucherFilter);
  });
}

function renderPackages() {
  const actions = `<button class="button button-primary" data-action="new-package"><span>${icon("plus")}</span>Tambah paket</button>`;
  return `${renderHeading("Paket internet", "Atur pilihan durasi dan harga untuk pelanggan.", actions)}
    <div class="info-banner">${icon("info")}<span>Paket baru tersimpan di browser ini. Perubahan belum disinkronkan dengan profil Hotspot MikroTik.</span></div>
    <section class="packages-grid">${state.packages.map((item, index) => `<article class="package-card ${index === 1 ? "recommended" : ""} ${item.active ? "" : "package-disabled"}">
      ${index === 1 ? '<span class="package-ribbon">PALING POPULER</span>' : ""}
      <div class="package-duration">${safeText(item.duration)}</div><h2 class="package-name">${safeText(item.name)}</h2>
      <div class="package-price">${money(item.price)}<small> / voucher</small></div>
      <div class="package-meta"><span>${icon("clock")}${safeText(item.duration)} akses internet</span><span>${icon("speed")}Kecepatan hingga ${safeText(item.speed)}</span><span>${icon("users")}Maksimal 1 perangkat*</span></div>
      <div class="package-card-actions"><button class="button button-light" data-action="edit-package" data-id="${safeText(item.id)}">Ubah</button><button class="button button-outline" data-action="toggle-package" data-id="${safeText(item.id)}">${item.active ? "Nonaktifkan" : "Aktifkan"}</button></div>
    </article>`).join("")}</section>
    <div class="section-spacer"><section class="panel"><div class="panel-header"><div><h2 class="panel-title">Profil Hotspot saat ini</h2><p class="panel-subtitle">Rangkuman dari konfigurasi yang dibagikan</p></div><span class="badge inactive">Belum tersinkron</span></div><div class="table-wrap"><table><thead><tr><th>PROFIL</th><th>DURASI PAKET</th><th>BATAS SESI</th><th>LIMIT KECEPATAN</th><th>STATUS</th></tr></thead><tbody>${[["1jam", "1 jam", "1 perangkat", "2 Mbps / 2 Mbps"], ["3jam", "3 jam", "1 perangkat", "2 Mbps / 2 Mbps"], ["1hari", "24 jam", "1 perangkat", "2 Mbps / 2 Mbps"]].map((row) => `<tr>${row.map((cell) => `<td>${safeText(cell)}</td>`).join("")}<td>${badge("Aktif")}</td></tr>`).join("")}</tbody></table></div></section><p class="page-description">* shared-users=1 membatasi sesi bersamaan, bukan penguncian permanen ke MAC Address.</p></div>`;
}

function bindPageEvents() {
  document.querySelectorAll("[data-page]").forEach((element) => element.addEventListener("click", () => setPage(element.dataset.page)));
  document.querySelectorAll("[data-action]").forEach((element) => element.addEventListener("click", onAction));
  const transactionSearch = document.getElementById("transaction-search");
  if (transactionSearch) transactionSearch.addEventListener("input", (event) => {
    transactionQuery = event.target.value;
    updateTransactionTable();
  });
  const transactionSelect = document.getElementById("transaction-filter");
  if (transactionSelect) transactionSelect.addEventListener("change", (event) => {
    transactionFilter = event.target.value;
    updateTransactionTable();
  });
  const voucherSearch = document.getElementById("voucher-search");
  if (voucherSearch) voucherSearch.addEventListener("input", (event) => {
    voucherQuery = event.target.value;
    updateVoucherTable();
  });
  const voucherSelect = document.getElementById("voucher-filter");
  if (voucherSelect) voucherSelect.addEventListener("change", (event) => {
    voucherFilter = event.target.value;
    updateVoucherTable();
  });
}

function updateTransactionTable() {
  const table = document.getElementById("transaction-table");
  if (!table) return;
  const list = [...state.transactions].sort((a, b) => new Date(b.date) - new Date(a.date));
  const filtered = filterTransactions(list);
  table.innerHTML = transactionTable(filtered, true);
  document.querySelector(".pagination > span").textContent = `Menampilkan ${filtered.length} dari ${list.length} transaksi`;
  table.querySelectorAll("[data-action]").forEach((element) => element.addEventListener("click", onAction));
}

function updateVoucherTable() {
  const table = document.getElementById("voucher-table");
  if (!table) return;
  const list = [...state.vouchers].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const filtered = filterVouchers(list);
  table.innerHTML = voucherTable(filtered);
  document.querySelector(".pagination > span").textContent = `Menampilkan ${filtered.length} dari ${list.length} voucher`;
  table.querySelectorAll("[data-action]").forEach((element) => element.addEventListener("click", onAction));
}

function onAction(event) {
  const button = event.currentTarget;
  const action = button.dataset.action;
  if (action === "export") exportTransactions();
  if (action === "new-package") openPackageModal();
  if (action === "edit-package") openPackageModal(button.dataset.id);
  if (action === "toggle-package") togglePackage(button.dataset.id);
  if (action === "new-voucher") openVoucherModal();
  if (action === "toggle-voucher") toggleVoucher(button.dataset.id);
  if (action === "transaction-menu") openTransactionDetails(button.dataset.id);
}

function openTransactionDetails(id) {
  const transaction = state.transactions.find((item) => item.id === id);
  if (!transaction) {
    showToast("Transaksi tidak ditemukan. Muat ulang halaman dan coba kembali.");
    return;
  }
  openModal(`${modalHeader("Detail transaksi", "Informasi transaksi pada data pratinjau.")}
    <p class="modal-note">Data demo saja. Status pembayaran belum diverifikasi oleh payment gateway dan tidak ada voucher yang diterbitkan dari dialog ini.</p>
    <div class="form-grid">
      <div class="form-field"><label>ID transaksi</label><input value="${safeText(transaction.id)}" readonly></div>
      <div class="form-field"><label>Pelanggan</label><input value="${safeText(transaction.customer)}" readonly></div>
      <div class="form-field"><label>Paket</label><input value="${safeText(transaction.packageName)}" readonly></div>
      <div class="form-field"><label>Metode pembayaran</label><input value="${safeText(transaction.method)}" readonly></div>
      <div class="form-field"><label>Tanggal</label><input value="${safeText(formatDate(transaction.date, { year: "numeric" }))} · ${safeText(formatTime(transaction.date))} WIB" readonly></div>
      <div class="form-field"><label>Jumlah</label><input value="${safeText(money(transaction.amount))}" readonly></div>
      <div class="form-field"><label>Status</label><div>${badge(transaction.status)}</div></div>
    </div>
    <div class="modal-actions"><button class="button button-primary" type="button" data-modal-close>Tutup</button></div>`);
  document.querySelectorAll("#modal-content [data-modal-close]").forEach((button) => button.addEventListener("click", closeModal));
}

function openModal(content) {
  document.getElementById("modal-content").innerHTML = content;
  document.getElementById("modal-backdrop").hidden = false;
  document.body.style.overflow = "hidden";
  const focusable = document.querySelector("#modal-content input, #modal-content select, #modal-content button");
  if (focusable) focusable.focus();
}

function closeModal() {
  document.getElementById("modal-backdrop").hidden = true;
  document.body.style.overflow = "";
}

function modalHeader(title, description) {
  return `<div class="modal-header"><div><h2 id="modal-title">${title}</h2><p>${description}</p></div><button class="modal-close" type="button" aria-label="Tutup" data-modal-close>${icon("close")}</button></div>`;
}

function openPackageModal(id) {
  const existing = state.packages.find((item) => item.id === id);
  openModal(`<form id="package-form">${modalHeader(existing ? "Ubah paket internet" : "Tambah paket internet", "Data disimpan di browser ini untuk pratinjau.")}
    <div class="form-grid">
      <div class="form-field"><label for="package-name">Nama paket</label><input id="package-name" name="name" required maxlength="40" placeholder="Contoh: Paket 6 Jam" value="${safeText(existing?.name || "")}"></div>
      <div class="form-field"><label for="package-duration">Durasi</label><input id="package-duration" name="duration" required maxlength="20" placeholder="Contoh: 6 jam" value="${safeText(existing?.duration || "")}"></div>
      <div class="form-field"><label for="package-price">Harga (rupiah)</label><input id="package-price" name="price" type="number" min="1000" max="10000000" step="500" required placeholder="5000" value="${safeText(existing?.price || "")}"></div>
      <div class="form-field"><label for="package-speed">Batas kecepatan</label><input id="package-speed" name="speed" required maxlength="20" placeholder="Contoh: 2 Mbps" value="${safeText(existing?.speed || "2 Mbps")}"></div>
      <p class="form-help">Menambah paket di sini tidak mengubah profil di MikroTik.</p>
    </div><div class="modal-actions"><button class="button button-light" type="button" data-modal-close>Batal</button><button class="button button-primary" type="submit">${existing ? "Simpan" : "Tambah paket"}</button></div>
  </form>`);
  document.querySelectorAll("#package-form [data-modal-close]").forEach((button) => button.addEventListener("click", closeModal));
  document.getElementById("package-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const values = {
      name: String(form.get("name")).trim(),
      duration: String(form.get("duration")).trim(),
      price: Number(form.get("price")),
      speed: String(form.get("speed")).trim()
    };
    if (!values.name || !values.duration || !values.speed || !Number.isFinite(values.price) || values.price < 1000) {
      showToast("Periksa kembali nama, durasi, kecepatan, dan harga paket.");
      return;
    }
    if (existing) Object.assign(existing, values);
    else state.packages.push({ ...values, id: `p-${crypto.randomUUID()}`, profile: "belum-disinkronkan", active: true });
    saveState();
    closeModal();
    renderPage();
    showToast(existing ? "Paket berhasil diperbarui di browser ini." : "Paket ditambahkan untuk pratinjau.");
  });
}

function openVoucherModal() {
  const availablePackages = state.packages.filter((item) => item.active);
  if (!availablePackages.length) {
    showToast("Aktifkan minimal satu paket sebelum membuat voucher.");
    return;
  }
  openModal(`<form id="voucher-form">${modalHeader("Buat voucher demo", "Voucher contoh untuk melihat alur administrasi.")}
    <p class="modal-note">Voucher ini tidak dapat digunakan untuk login WiFi. Pembuatan akun hotspot otomatis dan pembayaran belum aktif.</p>
    <div class="form-grid"><div class="form-field"><label for="voucher-package">Pilih paket</label><select id="voucher-package" name="packageId">${availablePackages.map((item) => `<option value="${safeText(item.id)}">${safeText(item.name)} — ${money(item.price)}</option>`).join("")}</select></div><div class="form-field"><label for="voucher-method">Cara pembayaran</label><select id="voucher-method" name="method"><option>QRIS (pratinjau)</option><option>Tunai ke admin (pratinjau)</option></select></div></div>
    <div class="modal-actions"><button class="button button-light" type="button" data-modal-close>Batal</button><button class="button button-primary" type="submit">Buat voucher demo</button></div>
  </form>`);
  document.querySelectorAll("[data-modal-close]").forEach((button) => button.addEventListener("click", closeModal));
  document.getElementById("voucher-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const pkg = state.packages.find((item) => item.id === form.get("packageId"));
    if (!pkg) {
      showToast("Paket tidak ditemukan. Muat ulang halaman dan coba kembali.");
      return;
    }
    const createdAt = new Date();
    const durationHours = Number.parseFloat(pkg.duration) || 24;
    const expiresAt = new Date(createdAt.getTime() + durationHours * 60 * 60 * 1000);
    const id = `VCH-${String(state.vouchers.length + 82).padStart(5, "0")}`;
    const username = `wifi-${Math.random().toString(36).slice(2, 6)}`;
    state.vouchers.unshift({ id, username, password: "••••••", packageName: pkg.name, mac: "Belum terikat", status: "Aktif", createdAt: createdAt.toISOString(), expiresAt: expiresAt.toISOString() });
    state.transactions.unshift({ id: `TRX-${createdAt.toISOString().slice(2, 10).replace(/-/g, "")}-${String(state.transactions.length + 82).padStart(4, "0")}`, customer: "Pelanggan demo", packageName: pkg.name, amount: pkg.price, method: String(form.get("method")).startsWith("QRIS") ? "QRIS" : "Tunai", status: "Menunggu", date: createdAt.toISOString() });
    saveState();
    closeModal();
    renderPage();
    showToast("Voucher demo dan transaksi menunggu ditambahkan.");
  });
}

function togglePackage(id) {
  const item = state.packages.find((pkg) => pkg.id === id);
  if (!item) return;
  item.active = !item.active;
  saveState();
  renderPage();
  showToast(item.active ? "Paket diaktifkan untuk pratinjau." : "Paket dinonaktifkan untuk pratinjau.");
}

function toggleVoucher(id) {
  const voucher = state.vouchers.find((item) => item.id === id);
  if (!voucher || voucher.status === "Kedaluwarsa") return;
  if (voucher.status === "Online") voucher.status = "Offline";
  else if (voucher.status === "Offline") voucher.status = "Online";
  else voucher.status = voucher.status === "Dinonaktifkan" ? "Aktif" : "Dinonaktifkan";
  saveState();
  renderPage();
  showToast("Status demo berubah di browser ini; koneksi router tidak berubah.");
}

function exportTransactions() {
  const rows = [
    ["ID Transaksi", "Pelanggan", "Paket", "Jumlah", "Metode", "Status", "Tanggal"],
    ...state.transactions.map((item) => [item.id, item.customer, item.packageName, item.amount, item.method, item.status, item.date])
  ];
  const csv = rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\r\n");
  const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `laporan-transaksi-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
  showToast("Laporan CSV berhasil diunduh.");
}

function showToast(message) {
  const region = document.getElementById("toast-region");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  region.appendChild(toast);
  window.setTimeout(() => toast.remove(), 3200);
}

document.querySelectorAll(".nav-link").forEach((item) => item.addEventListener("click", () => setPage(item.dataset.page)));
document.getElementById("mobile-menu").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("profile-button").addEventListener("click", () => showToast("Login administrator belum tersedia. Atur autentikasi sebelum digunakan publik."));
document.getElementById("modal-backdrop").addEventListener("click", (event) => {
  if (event.target.id === "modal-backdrop") closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});

renderPage();
