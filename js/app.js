// =========================================================================
// UNGGAH & PRATINJAU GAMBAR (KTP & BUKU TABUNGAN)
// =========================================================================
function handleFilePreview(inputEl, previewContainerId, docType) {
  const file = inputEl.files && inputEl.files[0];
  const container = document.getElementById(previewContainerId);
  if (!file || !container) return;

  const reader = new FileReader();
  reader.onload = function (ev) {
    const dataUrl = ev.target.result;
    if (docType === 'ktp') appState.tempKtpDataUrl = dataUrl;
    if (docType === 'bank') appState.tempBankDataUrl = dataUrl;

    container.classList.remove('hidden');
    container.innerHTML = `
      <div class="relative rounded-lg overflow-hidden border border-emerald-300 bg-emerald-50/40 p-1.5">
        <img src="${dataUrl}" alt="Pratinjau Dokumen" class="w-full h-28 object-cover rounded-md">
        <span class="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700">
          <i class="fa-solid fa-circle-check"></i> File siap diverifikasi (${file.name.slice(0, 22)})
        </span>
      </div>
    `;
  };
  reader.readAsDataURL(file);
}

function useSampleDoc(docType) {
  const owner = document.getElementById('f-owner-name')?.value.trim() || (appState.currentUser ? appState.currentUser.name : 'Pelaku UMKM');
  const city = document.getElementById('f-location')?.value.trim() || 'Pekalongan';
  const bankName = document.getElementById('f-bank-name')?.value || 'Bank Syariah Indonesia (BSI)';
  const bankNum = document.getElementById('f-bank-number')?.value.trim() || '7148294821';
  const last4 = bankNum.slice(-4) || '4821';

  if (docType === 'ktp') {
    const url = createSampleKtpSvg(owner, city);
    appState.tempKtpDataUrl = url;
    const box = document.getElementById('f-ktp-preview');
    if (box) {
      box.classList.remove('hidden');
      box.innerHTML = `
        <div class="rounded-lg overflow-hidden border border-blue-200 bg-blue-50/40 p-1.5">
          <img src="${url}" alt="Contoh e-KTP" class="w-full h-28 object-cover rounded-md">
          <span class="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-[#1D4ED8]">
            <i class="fa-solid fa-wand-magic-sparkles"></i> Contoh e-KTP a.n. ${owner} terpasang
          </span>
        </div>
      `;
    }
  } else {
    const url = createSampleBankBookSvg(bankName, owner, last4);
    appState.tempBankDataUrl = url;
    const box = document.getElementById('f-bank-preview');
    if (box) {
      box.classList.remove('hidden');
      box.innerHTML = `
        <div class="rounded-lg overflow-hidden border border-sky-200 bg-sky-50/40 p-1.5">
          <img src="${url}" alt="Contoh Buku Tabungan" class="w-full h-28 object-cover rounded-md">
          <span class="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-[#0284C7]">
            <i class="fa-solid fa-wand-magic-sparkles"></i> Contoh Sampul Buku Tabungan terpasang
          </span>
        </div>
      `;
    }
  }
}

function renderSavedDocPreview(containerId, dataUrl, label) {
  const box = document.getElementById(containerId);
  if (!box) return;
  if (!dataUrl) {
    box.innerHTML = '';
    return;
  }
  box.classList.remove('hidden');
  box.innerHTML = `
    <div class="rounded-lg overflow-hidden border border-emerald-200 bg-emerald-50/40 p-1.5">
      <img src="${dataUrl}" alt="${label}" class="w-full h-28 object-cover rounded-md">
      <span class="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700">
        <i class="fa-solid fa-circle-check"></i> ${label} Tersimpan
      </span>
    </div>
  `;
}

// =========================================================================
// AUTENTIKASI: TAB SWITCHER, SIGN UP (PILIH ROLE), & LOGIN
// =========================================================================
function switchAuthTab(tab) {
  const btnLogin = document.getElementById('auth-tab-login');
  const btnSignup = document.getElementById('auth-tab-signup');
  const panelLogin = document.getElementById('auth-panel-login');
  const panelSignup = document.getElementById('auth-panel-signup');

  document.getElementById('login-error').classList.add('hidden');
  document.getElementById('signup-error').classList.add('hidden');

  if (tab === 'login') {
    btnLogin.className = 'py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold bg-[#1D4ED8] text-white shadow-sm transition';
    btnSignup.className = 'py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold text-slate-600 hover:text-[#1D4ED8] transition';
    panelLogin.classList.remove('hidden');
    panelSignup.classList.add('hidden');
  } else {
    btnSignup.className = 'py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold bg-[#0284C7] text-white shadow-sm transition';
    btnLogin.className = 'py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold text-slate-600 hover:text-[#1D4ED8] transition';
    panelSignup.classList.remove('hidden');
    panelLogin.classList.add('hidden');
    toggleSignupBorrowerDocs();
  }
}

function toggleSignupBorrowerDocs() {
  const roleInput = document.querySelector('input[name="signup-role"]:checked');
  const role = roleInput ? roleInput.value : 'funder';
  const docPanel = document.getElementById('signup-borrower-docs');
  const ktpInput = document.getElementById('signup-ktp-file');
  const bankInput = document.getElementById('signup-bank-file');

  if (!docPanel) return;
  if (role === 'borrower') {
    docPanel.classList.remove('hidden');
    if (ktpInput) ktpInput.required = true;
    if (bankInput) bankInput.required = true;
  } else {
    docPanel.classList.add('hidden');
    if (ktpInput) ktpInput.required = false;
    if (bankInput) bankInput.required = false;
  }
}

function handleSignupSubmit(e) {
  e.preventDefault();
  const roleInput = document.querySelector('input[name="signup-role"]:checked');
  const role = roleInput ? roleInput.value : 'funder';
  const errBoxPre = document.getElementById('signup-error');

  // Kunci keamanan: Blokir pendaftaran role admin & batasi hanya untuk funder atau borrower
  if (role !== 'funder' && role !== 'borrower') {
    errBoxPre.textContent = 'Pendaftaran akun baru hanya tersedia untuk peran Pemberi Modal dan Peminta Modal. Akun Administrator dibatasi 1 user internal.';
    errBoxPre.classList.remove('hidden');
    return;
  }
  const name = document.getElementById('signup-name').value.trim();
  const email = document.getElementById('signup-email').value.trim().toLowerCase();
  const password = document.getElementById('signup-password').value;
  const confirm = document.getElementById('signup-confirm').value;
  const errBox = document.getElementById('signup-error');

  if (password !== confirm) {
    errBox.textContent = 'Konfirmasi kata sandi tidak cocok. Silakan periksa kembali.';
    errBox.classList.remove('hidden');
    return;
  }

  const alreadyExists = appState.users.some(u => u.email.toLowerCase() === email);
  if (alreadyExists) {
    errBox.textContent = 'Email ini sudah terdaftar. Silakan gunakan tab Masuk (Log In) atau pakai email lain.';
    errBox.classList.remove('hidden');
    return;
  }

  let ktpImg = '';
  let bankImg = '';
  if (role === 'borrower') {
    ktpImg = appState.tempKtpDataUrl || createSampleKtpSvg(name, 'Pekalongan');
    bankImg = appState.tempBankDataUrl || createSampleBankBookSvg('Bank Syariah Indonesia (BSI)', name, '4821');
  }

  const newUser = {
    id: 'usr-' + Date.now(),
    role: role,
    name: name,
    email: email,
    password: password,
    source: 'Registrasi Sign Up',
    ktpImage: ktpImg,
    bankBookImage: bankImg
  };

  appState.users.push(newUser);
  appState.currentUser = newUser;
  saveData();
  sessionStorage.setItem('rf_v7_current_user', JSON.stringify(newUser));

  e.target.reset();
  document.getElementById('signup-ktp-preview').classList.add('hidden');
  document.getElementById('signup-bank-preview').classList.add('hidden');
  errBox.classList.add('hidden');
  applyRoleAccess();
  toast(`Pendaftaran berhasil! Selamat datang, ${name} (${roleLabelText(role)}).`);
}

function handleLoginSubmit(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const password = document.getElementById('login-password').value;
  const errBox = document.getElementById('login-error');

  const foundUser = appState.users.find(
    u => u.email.toLowerCase() === email && u.password === password
  );

  if (!foundUser) {
    errBox.textContent = 'Email atau kata sandi salah. Jika belum punya akun, silakan klik tab "Daftar Akun (Sign Up)".';
    errBox.classList.remove('hidden');
    return;
  }

  errBox.classList.add('hidden');
  appState.currentUser = foundUser;
  sessionStorage.setItem('rf_v7_current_user', JSON.stringify(foundUser));
  applyRoleAccess();
  toast(`Berhasil masuk sebagai ${foundUser.name}.`);
}

function quickLogin(role) {
  const foundUser = appState.users.find(u => u.role === role);
  if (!foundUser) return;
  appState.currentUser = foundUser;
  sessionStorage.setItem('rf_v7_current_user', JSON.stringify(foundUser));
  applyRoleAccess();
}

function logoutUser() {
  appState.currentUser = null;
  appState.tempKtpDataUrl = '';
  appState.tempBankDataUrl = '';
  sessionStorage.removeItem('rf_v7_current_user');
  document.getElementById('app-shell').classList.add('hidden');
  document.getElementById('login-screen').classList.remove('hidden');
  switchAuthTab('login');
}

function applyRoleAccess() {
  const user = appState.currentUser;
  if (!user) {
    document.getElementById('login-screen').classList.remove('hidden');
    document.getElementById('app-shell').classList.add('hidden');
    return;
  }

  document.getElementById('login-screen').classList.add('hidden');
  document.getElementById('app-shell').classList.remove('hidden');

  document.getElementById('nav-user-name').textContent = user.name;
  const roleBadge = document.getElementById('nav-user-role-badge');
  roleBadge.textContent = roleLabelText(user.role);

  const navBar = document.getElementById('role-nav-bar');

  if (user.role === 'admin') {
    roleBadge.className = 'inline-block text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-100 text-[#1D4ED8]';
    navBar.innerHTML = `
      <button id="menu-cek-pengajuan" onclick="switchPage('cek-pengajuan')" class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-[#1D4ED8] text-white shadow-sm transition flex items-center gap-2">
        <i class="fa-solid fa-user-shield"></i>
        <span>Dashboard Administrator (Peminta & Pemberi Modal)</span>
      </button>
    `;
    switchPage('cek-pengajuan');
    switchAdminSubTab('peminta');
  } else if (user.role === 'funder') {
    roleBadge.className = 'inline-block text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800';
    navBar.innerHTML = `
      <button id="menu-beri-modal" onclick="switchPage('beri-modal')" class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-[#1D4ED8] text-white shadow-sm transition flex items-center gap-2">
        <i class="fa-solid fa-hand-holding-dollar"></i>
        <span>Katalog & Portofolio Pemberi Modal</span>
      </button>
    `;
    setFilter(appState.activeFilter);
    setCalcScheme('Mudharabah');
    setCalcCondition('profit');
    switchPage('beri-modal');
  } else if (user.role === 'borrower') {
    roleBadge.className = 'inline-block text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-800';
    navBar.innerHTML = `
      <button id="menu-ajukan-modal" onclick="switchPage('ajukan-modal')" class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-[#1D4ED8] text-white shadow-sm transition flex items-center gap-2">
        <i class="fa-solid fa-store"></i>
        <span>Formulir & Status Peminta Modal (UMKM)</span>
      </button>
    `;

    const ownerInput = document.getElementById('f-owner-name');
    const holderInput = document.getElementById('f-bank-holder');
    if (ownerInput && !ownerInput.value) ownerInput.value = user.name;
    if (holderInput && !holderInput.value) holderInput.value = user.name;

    // Muat otomatis foto KTP & Buku Tabungan yang sudah diunggah saat Sign Up
    const preloadedBadge = document.getElementById('form-preloaded-doc-badge');
    if (user.ktpImage || user.bankBookImage) {
      appState.tempKtpDataUrl = user.ktpImage || '';
      appState.tempBankDataUrl = user.bankBookImage || '';
      if (preloadedBadge) preloadedBadge.classList.remove('hidden');
      renderSavedDocPreview('f-ktp-preview', user.ktpImage, 'Foto e-KTP');
      renderSavedDocPreview('f-bank-preview', user.bankBookImage, 'Sampul Buku Tabungan');
    } else {
      if (preloadedBadge) preloadedBadge.classList.add('hidden');
    }

    switchPage('ajukan-modal');
  }
}

function switchPage(page) {
  appState.currentPage = page;
  ['beri-modal', 'ajukan-modal', 'cek-pengajuan'].forEach(p => {
    const el = document.getElementById(`page-${p}`);
    if (el) el.classList.toggle('hidden', p !== page);
  });

  if (page === 'beri-modal') renderBeriModalPage();
  if (page === 'ajukan-modal') renderBorrowerStatusList();
  if (page === 'cek-pengajuan') renderAdminPage();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// =========================================================================
// HALAMAN USER PEMBERI MODAL (FUNDER)
// =========================================================================
function setFilter(filterKey) {
  appState.activeFilter = filterKey;
  document.querySelectorAll('.filter-btn').forEach(btn => {
    const isActive = btn.dataset.filter === filterKey;
    btn.className = isActive
      ? 'filter-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-[#1D4ED8] text-white shadow-sm transition'
      : 'filter-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-600 border border-blue-200 hover:bg-blue-50 transition';
  });
  renderBeriModalPage();
}

function renderBeriModalPage() {
  let approved = appState.businesses.filter(b => b.status === 'approved');
  if (appState.activeFilter !== 'all') {
    approved = approved.filter(b => b.scheme === appState.activeFilter || b.category === appState.activeFilter);
  }

  const grid = document.getElementById('umkm-cards-grid');

  if (approved.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full bg-white rounded-2xl border border-blue-100 p-8 text-center text-slate-500 text-sm">
        Belum ada usaha pada kategori ini. Silakan pilih filter <strong>Semua Usaha</strong>.
      </div>
    `;
  } else {
    grid.innerHTML = approved.map(b => {
      const pct = Math.min(100, Math.round((b.collected / b.target) * 100));
      const isFull = b.collected >= b.target;
      const remaining = Math.max(0, b.target - b.collected);
      const isMus = b.scheme === 'Musyarakah';

      let statusDanaBadge = '';
      if (b.disbursed) {
        statusDanaBadge = `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200"><i class="fa-solid fa-circle-check"></i> Sudah Diterima Penuh (${b.transferRef})</span>`;
      } else if (isFull) {
        statusDanaBadge = `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-sky-50 text-[#0284C7] border border-sky-200"><i class="fa-solid fa-paper-plane"></i> Terpenuhi 100% • Siap Cair</span>`;
      } else {
        statusDanaBadge = `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200"><i class="fa-solid fa-hourglass-half"></i> Menunggu sisa ${100 - pct}% sebelum cair</span>`;
      }

      return `
        <div class="bg-white rounded-2xl border border-blue-100 shadow-sm hover:shadow-md transition flex flex-col justify-between overflow-hidden">
          <div class="p-5 sm:p-6 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-1.5">
              <span class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-blue-50 text-[#1D4ED8]">${b.category}</span>
              <span class="px-2.5 py-1 rounded-lg text-[11px] font-bold ${isMus ? 'bg-sky-100 text-[#0284C7]' : 'bg-indigo-50 text-indigo-700'}">
                ${schemeBadgeText(b.scheme)}
              </span>
            </div>

            <div>
              <h3 class="font-display font-bold text-lg text-[#0F172A]">${b.name}</h3>
              <p class="text-xs text-slate-500 mt-0.5"><i class="fa-solid fa-location-dot text-[#1D4ED8] mr-1"></i>${b.location} • Pemilik: ${b.owner}</p>
              <div class="mt-2">${statusDanaBadge}</div>
            </div>

            <div class="bg-[#F0F7FF] p-3 rounded-xl border border-blue-100 text-xs space-y-1">
              <div class="flex items-center justify-between">
                <span class="text-slate-500 font-semibold">Rekening Tujuan Pencairan:</span>
                <span class="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">e-KYC & Buku Tabungan Valid</span>
              </div>
              <p class="font-bold text-[#0F172A]">${b.bankShort} - **** ${b.accountLast4} a.n. ${b.accountHolder}</p>
              <p class="text-slate-600 pt-1 border-t border-blue-100/80"><strong>Tujuan:</strong> ${b.purpose}</p>
            </div>

            <div class="grid grid-cols-3 gap-2 text-center bg-slate-50 p-2.5 rounded-xl border border-slate-100">
              <div>
                <span class="text-[10px] text-slate-500 block">Target Modal</span>
                <strong class="font-display text-xs text-[#0F172A]">${rupiah(b.target)}</strong>
              </div>
              <div class="border-x border-slate-200">
                <span class="text-[10px] text-slate-500 block">Bagi Hasil</span>
                <strong class="font-display text-xs text-[#1D4ED8]">${b.ratioInv}% : ${b.ratioUmkm}%</strong>
              </div>
              <div>
                <span class="text-[10px] text-slate-500 block">Tenor</span>
                <strong class="font-display text-xs text-[#0F172A]">${b.tenor} Bulan</strong>
              </div>
            </div>

            <div>
              <div class="flex justify-between text-xs mb-1.5">
                <span class="text-slate-600">Terkumpul: <strong>${rupiah(b.collected)}</strong></span>
                <span class="font-extrabold text-[#1D4ED8]">${pct}%</span>
              </div>
              <div class="w-full h-2.5 bg-blue-100 rounded-full overflow-hidden">
                <div class="h-full bg-gradient-to-r from-[#1D4ED8] to-[#0284C7] rounded-full transition-all duration-300" style="width: ${pct}%"></div>
              </div>
              <p class="text-[11px] text-slate-400 mt-1">
                ${isFull ? 'Target pendanaan telah terpenuhi 100%' : `Kurang ${rupiah(remaining)} lagi sebelum dicairkan ke rekening UMKM`}
              </p>
            </div>
          </div>

          <div class="p-4 bg-slate-50 border-t border-slate-100 space-y-2">
            ${isFull
              ? `<button disabled class="w-full py-2.5 px-4 rounded-xl bg-emerald-100 text-emerald-800 font-bold text-xs sm:text-sm cursor-default flex items-center justify-center gap-2">
                  <i class="fa-solid fa-circle-check"></i>
                  <span>Dana Sudah Terpenuhi 100%</span>
                </button>`
              : `<button onclick="openFundModal('${b.id}')" class="w-full py-2.5 px-4 rounded-xl bg-[#1D4ED8] hover:bg-blue-800 text-white font-bold text-xs sm:text-sm shadow-sm transition flex items-center justify-center gap-2">
                  <i class="fa-solid fa-hand-holding-dollar"></i>
                  <span>Ikut Patungan Modal</span>
                </button>`
            }
            <button onclick="openReportModal('${b.id}')" class="w-full py-2 px-4 rounded-xl bg-white hover:bg-blue-50 text-[#1D4ED8] border border-blue-200 font-bold text-xs transition flex items-center justify-center gap-2">
              <i class="fa-solid fa-file-invoice-dollar"></i>
              <span>Lihat Belanja, Rekening & Laporan</span>
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  renderMySupports();
}

function renderMySupports() {
  const userEmail = appState.currentUser ? appState.currentUser.email : '';
  const myLogs = appState.funderLogs.filter(l => l.funderEmail.toLowerCase() === userEmail.toLowerCase());

  const grouped = {};
  myLogs.forEach(item => {
    grouped[item.businessId] = (grouped[item.businessId] || 0) + item.amount;
  });

  const entries = Object.entries(grouped);
  const total = entries.reduce((sum, [, amt]) => sum + amt, 0);

  document.getElementById('my-total-support').textContent = rupiah(total);
  document.getElementById('my-count-support').textContent = `${entries.length} Usaha UMKM didukung • 0% biaya tersembunyi`;

  const section = document.getElementById('supported-section');
  const list = document.getElementById('supported-list');

  if (entries.length === 0) {
    section.classList.add('hidden');
    return;
  }

  section.classList.remove('hidden');
  list.innerHTML = entries.map(([bizId, amount]) => {
    const biz = appState.businesses.find(b => b.id === bizId);
    if (!biz) return '';
    return `
      <div class="p-4 rounded-xl bg-[#F0F7FF] border border-blue-200 flex items-center justify-between gap-3">
        <div>
          <strong class="text-sm text-[#0F172A] block">${biz.name}</strong>
          <span class="text-xs text-slate-600">Transfer VA Escrow: <strong class="text-[#1D4ED8]">${rupiah(amount)}</strong></span>
          <span class="block text-[11px] text-slate-500 mt-0.5">Rek. Tujuan: ${biz.bankShort} - **** ${biz.accountLast4}</span>
        </div>
        <button onclick="openReportModal('${biz.id}')" class="px-3 py-1.5 rounded-lg bg-white border border-blue-200 text-[#1D4ED8] text-xs font-bold hover:bg-blue-50 shrink-0">
          Cek Bukti
        </button>
      </div>
    `;
  }).join('');
}

// =========================================================================
// MODAL 1: IKUT PATUNGAN MODAL
// =========================================================================
function openFundModal(id) {
  const b = appState.businesses.find(item => item.id === id);
  if (!b) return;
  appState.activeFundId = id;

  const remaining = Math.max(100000, b.target - b.collected);
  document.getElementById('fm-scheme').textContent = schemeBadgeText(b.scheme);
  document.getElementById('fm-title').textContent = b.name;
  document.getElementById('fm-target-bank').textContent = `${b.bankName} - **** ${b.accountLast4} a.n. ${b.accountHolder}`;
  document.getElementById('fm-target-bank-short').textContent = `${b.bankShort} - **** ${b.accountLast4}`;
  document.getElementById('fm-va-number').textContent = b.vaNumber;

  document.getElementById('fm-amount-input').value = Math.min(1000000, remaining);
  document.getElementById('fm-remaining-text').textContent = `Sisa kebutuhan: ${rupiah(remaining)}`;

  const cb = document.getElementById('fm-risk-checkbox');
  cb.checked = false;
  toggleConfirmFundBtn();

  document.getElementById('fund-modal').classList.remove('hidden');
}

function closeFundModal() {
  document.getElementById('fund-modal').classList.add('hidden');
  appState.activeFundId = null;
}

function setQuickAmount(val) {
  const b = appState.businesses.find(item => item.id === appState.activeFundId);
  const remaining = b ? Math.max(100000, b.target - b.collected) : val;
  document.getElementById('fm-amount-input').value = Math.min(val, remaining);
}

function toggleConfirmFundBtn() {
  const checked = document.getElementById('fm-risk-checkbox').checked;
  const btn = document.getElementById('fm-confirm-btn');
  if (checked) {
    btn.disabled = false;
    btn.className = 'w-full py-3.5 rounded-xl bg-[#1D4ED8] hover:bg-blue-800 text-white font-bold text-sm shadow-md cursor-pointer transition';
    btn.textContent = 'Simulasikan Transfer ke VA Escrow';
  } else {
    btn.disabled = true;
    btn.className = 'w-full py-3.5 rounded-xl bg-slate-300 text-slate-500 font-bold text-sm cursor-not-allowed transition';
    btn.textContent = 'Centang Kotak di Atas untuk Transfer ke VA Escrow';
  }
}

function confirmFundingAction() {
  const b = appState.businesses.find(item => item.id === appState.activeFundId);
  if (!b) return;
  const remaining = Math.max(0, b.target - b.collected);
  let amt = Number(document.getElementById('fm-amount-input').value) || 0;

  if (amt < 100000) {
    toast('Minimal nominal patungan simulasi adalah Rp 100.000.');
    return;
  }
  if (amt > remaining) {
    amt = remaining;
  }

  b.collected += amt;

  const user = appState.currentUser;
  const nowStr = new Date().toISOString().slice(0, 16).replace('T', ' ');
  appState.funderLogs.unshift({
    id: 'tx-' + Date.now(),
    funderName: user.name,
    funderEmail: user.email,
    businessId: b.id,
    amount: amt,
    date: nowStr
  });

  if (b.collected >= b.target) {
    b.collected = b.target;
    b.disbursed = true;
    b.umkmConfirmed = true;
    b.transferRef = 'TRF-20261202-' + Math.floor(1000 + Math.random() * 9000);
    toast(`Target 100% tercapai! Dana otomatis disalurkan ke ${b.bankShort} - **** ${b.accountLast4} (Ref: ${b.transferRef}).`);
  } else {
    toast(`Transfer ${rupiah(amt)} ke ${b.vaNumber} berhasil dicatat!`);
  }

  saveData();
  closeFundModal();
  renderBeriModalPage();
}

// =========================================================================
// MODAL 2: LIHAT BELANJA, BUKTI REKENING & LAPORAN
// =========================================================================
function openReportModal(id) {
  const b = appState.businesses.find(item => item.id === id);
  if (!b) return;

  document.getElementById('rm-title').textContent = `${b.name} (${b.location})`;
  document.getElementById('rm-bank-info').textContent = `${b.bankName} - **** ${b.accountLast4}`;
  document.getElementById('rm-bank-holder').textContent = b.accountHolder;

  const pct = Math.min(100, Math.round((b.collected / b.target) * 100));
  const confirmBox = document.getElementById('rm-confirm-box');

  if (b.disbursed) {
    document.getElementById('rm-disburse-status').innerHTML = `<span class="text-emerald-700">Sudah Diterima Penuh 100% oleh UMKM</span>`;
    document.getElementById('rm-transfer-ref').textContent = b.transferRef || 'TRF-20261202-9012';
    confirmBox.classList.add('hidden');
  } else if (pct >= 100) {
    document.getElementById('rm-disburse-status').innerHTML = `<span class="text-[#0284C7]">Dana 100% Terkumpul • Menunggu Konfirmasi UMKM</span>`;
    document.getElementById('rm-transfer-ref').textContent = 'Proses Settlement Escrow';
    confirmBox.classList.remove('hidden');
    document.getElementById('rm-confirm-receive-btn').onclick = () => simulateUmkmConfirmReceive(b.id);
  } else {
    document.getElementById('rm-disburse-status').innerHTML = `<span class="text-amber-700">Terkumpul ${pct}% • Menunggu sisa ${100 - pct}% sebelum dicairkan</span>`;
    document.getElementById('rm-transfer-ref').textContent = 'Belum dicairkan (Dana aman di VA Escrow)';
    confirmBox.classList.add('hidden');
  }

  document.getElementById('rm-shopping-table').innerHTML = b.shopping.map(s => `
    <tr>
      <td class="p-3 font-medium text-slate-800">${s.item}</td>
      <td class="p-3 text-right font-bold text-[#0F172A]">${rupiah(s.cost)}</td>
      <td class="p-3 text-center">
        ${s.verified
          ? '<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-blue-100 text-[#1D4ED8]"><i class="fa-solid fa-check-circle"></i> Terealisasi • Ada Nota</span>'
          : '<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-500">Menunggu Pencairan Sisa</span>'
        }
      </td>
    </tr>
  `).join('');

  const lastIdx = b.omzet.length - 1;
  document.getElementById('rm-latest-metrics').innerHTML = `
    <div class="bg-blue-50 p-3 rounded-xl border border-blue-100 text-center">
      <span class="text-[11px] text-slate-500 block">Pemasukan (${b.reportMonths[lastIdx]})</span>
      <strong class="font-display text-sm sm:text-base font-extrabold text-[#1D4ED8]">${rupiah(b.omzet[lastIdx])}</strong>
    </div>
    <div class="bg-slate-50 p-3 rounded-xl border border-slate-200 text-center">
      <span class="text-[11px] text-slate-500 block">Pengeluaran Usaha</span>
      <strong class="font-display text-sm sm:text-base font-extrabold text-slate-700">${rupiah(b.biaya[lastIdx])}</strong>
    </div>
    <div class="bg-sky-50 p-3 rounded-xl border border-sky-200 text-center">
      <span class="text-[11px] text-slate-500 block">Keuntungan Bersih</span>
      <strong class="font-display text-sm sm:text-base font-extrabold text-[#0284C7]">${rupiah(b.untung[lastIdx])}</strong>
    </div>
  `;

  document.getElementById('report-modal').classList.remove('hidden');

  setTimeout(() => {
    const ctx = document.getElementById('reportBarChart');
    if (!ctx) return;
    if (reportChartInstance) reportChartInstance.destroy();

    reportChartInstance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: b.reportMonths,
        datasets: [
          { label: 'Pemasukan / Omzet', data: b.omzet, backgroundColor: '#1D4ED8', borderRadius: 6 },
          { label: 'Pengeluaran / Biaya', data: b.biaya, backgroundColor: '#94A3B8', borderRadius: 6 },
          { label: 'Keuntungan Bersih', data: b.untung, backgroundColor: '#0284C7', borderRadius: 6 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } },
          tooltip: { callbacks: { label: (c) => `${c.dataset.label}: ${rupiah(c.raw)}` } }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { callback: (v) => 'Rp ' + (v / 1000000).toFixed(0) + ' Jt', font: { size: 11 } },
            grid: { color: '#E0F2FE' }
          },
          x: { grid: { display: false } }
        }
      }
    });
  }, 60);
}

function simulateUmkmConfirmReceive(id) {
  const b = appState.businesses.find(item => item.id === id);
  if (!b) return;
  b.disbursed = true;
  b.umkmConfirmed = true;
  b.transferRef = 'TRF-20261202-' + Math.floor(1000 + Math.random() * 9000);
  saveData();
  openReportModal(id);
  if (appState.currentPage === 'beri-modal') renderBeriModalPage();
  if (appState.currentPage === 'ajukan-modal') renderBorrowerStatusList();
  toast(`Konfirmasi berhasil! Dana 100% tercatat masuk ke rekening ${b.accountHolder}.`);
}

function closeReportModal() {
  document.getElementById('report-modal').classList.add('hidden');
}

// =========================================================================
// MODAL 3: PRATINJAU BERKAS VERIFIKASI e-KYC (KTP & BUKU TABUNGAN)
// =========================================================================
function openKycModal(bizId) {
  const b = appState.businesses.find(item => item.id === bizId);
  if (!b) return;

  document.getElementById('km-title').textContent = `Berkas e-KYC: ${b.name}`;
  document.getElementById('km-meta').innerHTML = `
    <div><span class="text-slate-500">Pemilik UMKM:</span> <strong class="text-[#0F172A]">${b.owner}</strong></div>
    <div><span class="text-slate-500">Rekening Bank:</span> <strong class="text-[#1D4ED8]">${b.bankName} - **** ${b.accountLast4} (a.n. ${b.accountHolder})</strong></div>
  `;

  const ktpUrl = b.ktpImage || createSampleKtpSvg(b.owner, b.location);
  const bankUrl = b.bankBookImage || createSampleBankBookSvg(b.bankName, b.accountHolder, b.accountLast4);

  document.getElementById('km-ktp-box').innerHTML = `<img src="${ktpUrl}" alt="Foto e-KTP" class="w-full h-auto object-contain">`;
  document.getElementById('km-bank-box').innerHTML = `<img src="${bankUrl}" alt="Foto Buku Tabungan" class="w-full h-auto object-contain">`;

  document.getElementById('kyc-modal').classList.remove('hidden');
}

function openUserKycModal(userId) {
  const u = appState.users.find(item => item.id === userId);
  if (!u) return;

  document.getElementById('km-title').textContent = `Berkas e-KYC Akun: ${u.name}`;
  document.getElementById('km-meta').innerHTML = `
    <div><span class="text-slate-500">Nama Akun:</span> <strong class="text-[#0F172A]">${u.name}</strong></div>
    <div><span class="text-slate-500">Email:</span> <strong class="text-[#1D4ED8]">${u.email}</strong></div>
  `;

  const ktpUrl = u.ktpImage || createSampleKtpSvg(u.name, 'Pekalongan');
  const bankUrl = u.bankBookImage || createSampleBankBookSvg('Bank Syariah Indonesia (BSI)', u.name, '4821');

  document.getElementById('km-ktp-box').innerHTML = `<img src="${ktpUrl}" alt="Foto e-KTP" class="w-full h-auto object-contain">`;
  document.getElementById('km-bank-box').innerHTML = `<img src="${bankUrl}" alt="Foto Buku Tabungan" class="w-full h-auto object-contain">`;

  document.getElementById('kyc-modal').classList.remove('hidden');
}

function closeKycModal() {
  document.getElementById('kyc-modal').classList.add('hidden');
}

// =========================================================================
// KALKULATOR PERKIRAAN UNTUNG & RUGI
// =========================================================================
function setCalcScheme(scheme) {
  appState.calcScheme = scheme;
  const b1 = document.getElementById('calc-btn-mudharabah');
  const b2 = document.getElementById('calc-btn-musyarakah');

  if (scheme === 'Mudharabah') {
    b1.className = 'p-3 rounded-xl text-left text-xs font-bold border border-[#1D4ED8] bg-[#1D4ED8] text-white transition';
    b2.className = 'p-3 rounded-xl text-left text-xs font-bold border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 transition';
  } else {
    b2.className = 'p-3 rounded-xl text-left text-xs font-bold border border-[#0284C7] bg-[#0284C7] text-white transition';
    b1.className = 'p-3 rounded-xl text-left text-xs font-bold border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 transition';
  }
  calculateProfitLoss();
}

function setCalcCondition(cond) {
  appState.calcCondition = cond;
  const pBtn = document.getElementById('calc-cond-profit');
  const lBtn = document.getElementById('calc-cond-loss');

  if (cond === 'profit') {
    pBtn.className = 'py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold border border-[#1D4ED8] bg-blue-50 text-[#1D4ED8] transition flex items-center justify-center gap-2';
    lBtn.className = 'py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition flex items-center justify-center gap-2';
    document.getElementById('calc-outcome-title').textContent = '4. Perkiraan Laba Bersih Usaha';
  } else {
    lBtn.className = 'py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold border border-rose-500 bg-rose-50 text-rose-700 transition flex items-center justify-center gap-2';
    pBtn.className = 'py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition flex items-center justify-center gap-2';
    document.getElementById('calc-outcome-title').textContent = '4. Perkiraan Rugi Bersih Usaha Normal';
  }
  calculateProfitLoss();
}

function calculateProfitLoss() {
  const modal = Number(document.getElementById('calc-modal-slider').value) || 5000000;
  const outcome = Number(document.getElementById('calc-outcome-slider').value) || 2000000;

  document.getElementById('calc-modal-label').textContent = rupiah(modal);
  document.getElementById('calc-outcome-label').textContent = rupiah(outcome);

  const isMus = appState.calcScheme === 'Musyarakah';
  const isProfit = appState.calcCondition === 'profit';

  const box = document.getElementById('calc-result-box');
  const tag = document.getElementById('calc-result-tag');
  const badge = document.getElementById('calc-ratio-badge');

  if (isProfit) {
    box.className = 'lg:col-span-6 bg-[#F0F7FF] border-2 border-blue-200 rounded-2xl p-6 space-y-4 transition-colors';
    tag.className = 'text-xs font-bold uppercase tracking-wider text-[#1D4ED8] bg-white px-3 py-1 rounded-full border border-blue-200';
    tag.textContent = 'Simulasi Jika Usaha Untung';

    const invRatio = isMus ? 0.50 : 0.60;
    const umkmRatio = isMus ? 0.50 : 0.40;
    badge.textContent = isMus ? 'Nisbah Untung 50% Pendana : 50% UMKM' : 'Nisbah Untung 60% Pendana : 40% UMKM';

    const grossInv = outcome * invRatio;
    const platformFee = grossInv * 0.01;
    const netInv = grossInv - platformFee;
    const netUmkm = outcome * umkmRatio;

    document.getElementById('calc-card1-label').textContent = 'Bagian Bersih untuk Kamu';
    document.getElementById('calc-card1-val').className = 'font-display text-2xl font-extrabold text-[#1D4ED8] block mt-1';
    document.getElementById('calc-card1-val').textContent = rupiah(netInv);
    document.getElementById('calc-card1-sub').textContent = `Potong biaya layanan 1% (${rupiah(platformFee)})`;

    document.getElementById('calc-card2-label').textContent = 'Bagian Pemilik Usaha (UMKM)';
    document.getElementById('calc-card2-val').className = 'font-display text-2xl font-extrabold text-[#0284C7] block mt-1';
    document.getElementById('calc-card2-val').textContent = rupiah(netUmkm);
    document.getElementById('calc-card2-sub').textContent = `${Math.round(umkmRatio * 100)}% dari laba bersih usaha`;

    document.getElementById('calc-explanation').innerHTML = `
      <strong>Penjelasan Singkat:</strong> Keuntungan usaha sebesar <strong>${rupiah(outcome)}</strong> dibagi sesuai kesepakatan akad (${Math.round(invRatio * 100)}:${Math.round(umkmRatio * 100)}). RakyatFund hanya memotong biaya layanan teknologi 1% dari porsi bagi hasil tanpa menyentuh modal pokok Anda.
    `;
  } else {
    box.className = 'lg:col-span-6 bg-rose-50/70 border-2 border-rose-200 rounded-2xl p-6 space-y-4 transition-colors';
    tag.className = 'text-xs font-bold uppercase tracking-wider text-rose-700 bg-white px-3 py-1 rounded-full border border-rose-200';
    tag.textContent = 'Simulasi Jika Usaha Rugi Normal';

    const lossShareInv = isMus ? 0.80 : 1.00;
    const lossShareUmkm = isMus ? 0.20 : 0.00;
    badge.textContent = isMus ? 'Porsi Modal 80% Pendana : 20% UMKM' : '100% Modal dari Pendana';

    const invLoss = Math.min(modal, outcome * lossShareInv);
    const umkmLoss = outcome * lossShareUmkm;
    const remainingCapital = Math.max(0, modal - invLoss);

    document.getElementById('calc-card1-label').textContent = 'Tanggungan Rugi Modal Kamu';
    document.getElementById('calc-card1-val').className = 'font-display text-2xl font-extrabold text-rose-700 block mt-1';
    document.getElementById('calc-card1-val').textContent = `- ${rupiah(invLoss)}`;
    document.getElementById('calc-card1-sub').textContent = `Sisa pokok modal: ${rupiah(remainingCapital)}`;

    document.getElementById('calc-card2-label').textContent = 'Tanggungan Pemilik Usaha (UMKM)';
    document.getElementById('calc-card2-val').className = 'font-display text-2xl font-extrabold text-slate-700 block mt-1';
    document.getElementById('calc-card2-val').textContent = isMus ? `- ${rupiah(umkmLoss)}` : 'Rugi Tenaga & Waktu';
    document.getElementById('calc-card2-sub').textContent = isMus ? '20% sesuai porsi modal UMKM' : 'Kecuali jika terbukti curang/lalai';

    document.getElementById('calc-explanation').innerHTML = isMus
      ? `<strong>Aturan Syariah (Musyarakah):</strong> Karena modal patungan 80:20, kerugian usaha normal sebesar <strong>${rupiah(outcome)}</strong> ditanggung bersama sesuai porsi modal masing-masing. Tidak ada biaya layanan platform saat usaha merugi.`
      : `<strong>Aturan Syariah (Mudharabah):</strong> Karena 100% modal berasal dari pendana, kerugian finansial normal ditanggung pemilik modal dan UMKM kehilangan waktu serta tenaga pengelolaan—kecuali jika terbukti UMKM melakukan kecurangan atau kelalaian.`;
  }
}

// =========================================================================
// HALAMAN USER PEMINTA MODAL (BORROWER / UMKM)
// =========================================================================
function handleSubmitProposal(e) {
  e.preventDefault();
  const name = document.getElementById('f-business-name').value.trim();
  const owner = document.getElementById('f-owner-name').value.trim();
  const category = document.getElementById('f-category').value;
  const location = document.getElementById('f-location').value.trim();
  const target = Number(document.getElementById('f-amount').value);
  const tenor = Number(document.getElementById('f-tenor').value);
  const scheme = document.getElementById('f-scheme').value;
  const purpose = document.getElementById('f-purpose').value.trim();

  const bankName = document.getElementById('f-bank-name').value;
  const bankNumber = document.getElementById('f-bank-number').value.trim();
  const accountHolder = document.getElementById('f-bank-holder').value.trim();

  const last4 = bankNumber.slice(-4);
  const bankShort = bankName.includes('BSI') ? 'BSI' : bankName;

  const finalKtpImage = appState.tempKtpDataUrl || createSampleKtpSvg(owner, location);
  const finalBankBookImage = appState.tempBankDataUrl || createSampleBankBookSvg(bankName, accountHolder, last4);

  const newBiz = {
    id: 'u-' + Date.now(),
    name,
    location,
    owner,
    category,
    target,
    collected: 0,
    tenor,
    ratioInv: scheme === 'Musyarakah' ? 50 : 60,
    ratioUmkm: scheme === 'Musyarakah' ? 50 : 40,
    scheme,
    purpose,
    bankName,
    bankShort,
    accountLast4: last4,
    accountHolder,
    vaNumber: `VA ${bankShort} 8809-${Math.floor(1000 + Math.random() * 9000)}-${last4}`,
    disbursed: false,
    umkmConfirmed: false,
    transferRef: '',
    status: 'pending',
    ktpImage: finalKtpImage,
    bankBookImage: finalBankBookImage,
    shopping: [
      { item: purpose, cost: target, verified: false }
    ],
    reportMonths: ['Bulan 1', 'Bulan 2', 'Bulan 3'],
    omzet: [Math.round(target * 1.3), Math.round(target * 1.5), Math.round(target * 1.75)],
    biaya: [Math.round(target * 0.9), Math.round(target * 1.0), Math.round(target * 1.15)],
    untung: [Math.round(target * 0.4), Math.round(target * 0.5), Math.round(target * 0.6)]
  };

  appState.businesses.unshift(newBiz);
  saveData();
  e.target.reset();
  renderBorrowerStatusList();

  toast(`Pengajuan "${name}", rekening ${bankShort} (**** ${last4}), & berkas e-KYC berhasil dikirim ke Administrator!`);
}

function renderBorrowerStatusList() {
  const container = document.getElementById('borrower-status-list');
  if (!container) return;

  const statusLabel = {
    pending: '<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800">Menunggu Verifikasi Admin</span>',
    approved: '<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-blue-100 text-[#1D4ED8]">Disetujui & Tayang</span>',
    rejected: '<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800">Perlu Perbaikan Data</span>'
  };

  container.innerHTML = appState.businesses.map(b => {
    const pct = Math.min(100, Math.round((b.collected / b.target) * 100));
    return `
      <div class="p-4 rounded-xl border border-slate-200 bg-[#F0F7FF]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div class="space-y-1">
          <div class="flex flex-wrap items-center gap-2">
            <strong class="text-sm text-[#0F172A]">${b.name}</strong>
            ${statusLabel[b.status]}
            <span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 text-emerald-800"><i class="fa-solid fa-id-card mr-1"></i>KTP & Buku Tabungan Terlampir</span>
          </div>
          <p class="text-xs text-slate-600">Pemilik: ${b.owner} • Target: <strong>${rupiah(b.target)}</strong> • Terkumpul: <strong class="text-[#1D4ED8]">${rupiah(b.collected)} (${pct}%)</strong></p>
          <p class="text-[11px] text-slate-500">Rekening Pencairan: ${b.bankShort} - **** ${b.accountLast4} a.n. ${b.accountHolder}</p>
        </div>

        <div class="flex flex-wrap items-center gap-2 shrink-0">
          <button onclick="openKycModal('${b.id}')" class="px-3 py-2 rounded-xl bg-blue-50 border border-blue-200 text-[#1D4ED8] text-xs font-bold hover:bg-blue-100">
            Lihat KTP & Tabungan
          </button>
          <button onclick="openReportModal('${b.id}')" class="px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50">
            Status & Laporan
          </button>
        </div>
      </div>
    `;
  }).join('');
}

// =========================================================================
// HALAMAN ADMINISTRATOR (PEMINTA MODAL, PEMBERI MODAL, & DAFTAR AKUN)
// =========================================================================
function switchAdminSubTab(sub) {
  appState.adminSubTab = sub;
  const btnPeminta = document.getElementById('admin-subtab-peminta');
  const btnPemberi = document.getElementById('admin-subtab-pemberi');
  const btnUsers = document.getElementById('admin-subtab-users');

  const panelPeminta = document.getElementById('admin-panel-peminta');
  const panelPemberi = document.getElementById('admin-panel-pemberi');
  const panelUsers = document.getElementById('admin-panel-users');

  const inactiveCls = 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-white text-slate-600 border border-blue-200 hover:bg-blue-50 transition flex items-center gap-2';

  btnPeminta.className = sub === 'peminta'
    ? 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-[#1D4ED8] text-white shadow-sm transition flex items-center gap-2'
    : inactiveCls;

  btnPemberi.className = sub === 'pemberi'
    ? 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-[#0284C7] text-white shadow-sm transition flex items-center gap-2'
    : inactiveCls;

  btnUsers.className = sub === 'users'
    ? 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-[#0F172A] text-white shadow-sm transition flex items-center gap-2'
    : inactiveCls;

  panelPeminta.classList.toggle('hidden', sub !== 'peminta');
  panelPemberi.classList.toggle('hidden', sub !== 'pemberi');
  panelUsers.classList.toggle('hidden', sub !== 'users');
}

function updateAdminCounters() {
  const pendingCount = appState.businesses.filter(b => b.status === 'pending').length;
  const badge = document.getElementById('pending-counter');
  if (badge) {
    if (pendingCount > 0) {
      badge.textContent = pendingCount;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  }

  const txBadge = document.getElementById('funder-tx-counter');
  if (txBadge) txBadge.textContent = appState.funderLogs.length;

  const userBadge = document.getElementById('registered-users-counter');
  if (userBadge) userBadge.textContent = appState.users.length;

  const statsBar = document.getElementById('admin-stats-bar');
  if (statsBar) {
    const totalUmkm = appState.businesses.length;
    const totalDanaMasuk = appState.funderLogs.reduce((s, l) => s + l.amount, 0);
    statsBar.innerHTML = `
      <div>
        <span class="block text-[10px] text-sky-200 uppercase font-bold">Total UMKM</span>
        <strong class="font-display text-lg font-extrabold text-white">${totalUmkm}</strong>
      </div>
      <div class="border-x border-white/20 px-3">
        <span class="block text-[10px] text-amber-200 uppercase font-bold">Antrean Cek</span>
        <strong class="font-display text-lg font-extrabold text-amber-300">${pendingCount}</strong>
      </div>
      <div>
        <span class="block text-[10px] text-sky-200 uppercase font-bold">Dana Escrow</span>
        <strong class="font-display text-sm sm:text-base font-extrabold text-emerald-300">${rupiah(totalDanaMasuk)}</strong>
      </div>
    `;
  }
}

function verifyAndApprove(id) {
  const c1 = document.getElementById(`chk-id-${id}`)?.checked;
  const c2 = document.getElementById(`chk-bank-${id}`)?.checked;
  const c3 = document.getElementById(`chk-plan-${id}`)?.checked;

  if (!c1 || !c2 || !c3) {
    toast('Harap centang ketiga checklist verifikasi e-KTP & buku tabungan terlebih dahulu.');
    return;
  }

  const b = appState.businesses.find(item => item.id === id);
  if (!b) return;
  b.status = 'approved';
  saveData();
  renderAdminPage();
  toast(`"${b.name}" lolos verifikasi e-KYC & tayang di katalog Pemberi Modal!`);
}

function requestRevision(id) {
  const b = appState.businesses.find(item => item.id === id);
  if (!b) return;
  b.status = 'rejected';
  saveData();
  renderAdminPage();
  toast(`Status "${b.name}" diubah menjadi Perlu Perbaikan.`);
}

function renderAdminPage() {
  updateAdminCounters();

  // 1. Render Daftar Permintaan Peminta Modal (UMKM) + Thumbnail KTP & Buku Tabungan
  const container = document.getElementById('admin-review-list');
  const statusBadge = {
    pending: '<span class="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">Menunggu Verifikasi Admin & Rekening</span>',
    approved: '<span class="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-[#1D4ED8]">Aktif Tayang di Katalog</span>',
    rejected: '<span class="px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800">Perlu Perbaikan Data</span>'
  };

  container.innerHTML = appState.businesses.map(b => {
    const isPending = b.status === 'pending';
    const ktpUrl = b.ktpImage || createSampleKtpSvg(b.owner, b.location);
    const bankUrl = b.bankBookImage || createSampleBankBookSvg(b.bankName, b.accountHolder, b.accountLast4);

    return `
      <div class="bg-white rounded-2xl border ${isPending ? 'border-blue-300 shadow-md' : 'border-slate-200'} p-6 space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h3 class="font-display font-bold text-lg text-[#0F172A]">${b.name}</h3>
            <p class="text-xs text-slate-500">Pemilik: <strong>${b.owner}</strong> • Sektor: <strong>${b.category}</strong> • Lokasi: <strong>${b.location}</strong></p>
          </div>
          <div>${statusBadge[b.status]}</div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 bg-[#F0F7FF] p-4 rounded-xl border border-blue-100 text-xs">
          <div>
            <span class="text-slate-500 block">Kebutuhan Modal & Tenor</span>
            <strong class="text-sm text-[#1D4ED8]">${rupiah(b.target)} (${b.tenor} Bulan)</strong>
            <span class="block text-slate-600 mt-0.5">${schemeBadgeText(b.scheme)}</span>
          </div>
          <div>
            <span class="text-slate-500 block">Rencana Penggunaan Modal</span>
            <strong class="text-slate-800">${b.purpose}</strong>
          </div>
          <div>
            <span class="text-slate-500 block">Rekening Tujuan Pencairan UMKM</span>
            <strong class="text-slate-900">${b.bankShort} - **** ${b.accountLast4}</strong>
            <span class="block text-emerald-700 font-semibold mt-0.5">a.n. ${b.accountHolder}</span>
          </div>
        </div>

        <!-- LAMPRIAN BERKAS e-KYC (FOTO e-KTP & BUKU TABUNGAN) -->
        <div class="bg-blue-50/50 border border-blue-200 rounded-xl p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <p class="text-xs font-bold text-[#0F172A] flex items-center gap-1.5">
              <i class="fa-solid fa-folder-open text-[#1D4ED8]"></i>
              <span>Lampiran Dokumen Identitas & Rekening (Klik untuk Perbesar)</span>
            </p>
            <button type="button" onclick="openKycModal('${b.id}')" class="text-xs font-bold text-[#1D4ED8] hover:underline">
              <i class="fa-solid fa-magnifying-glass-plus mr-1"></i>Perbesar Kedua Dokumen
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div onclick="openKycModal('${b.id}')" class="cursor-pointer group bg-white p-2.5 rounded-xl border border-slate-200 hover:border-[#1D4ED8] transition flex items-center gap-3">
              <img src="${ktpUrl}" alt="Foto e-KTP" class="w-24 h-16 object-cover rounded-lg border border-slate-200 shrink-0">
              <div class="text-xs">
                <strong class="block text-[#0F172A] group-hover:text-[#1D4ED8]">Foto e-KTP Pemilik</strong>
                <span class="text-[11px] text-slate-500">a.n. ${b.owner}</span>
                <span class="block text-[10px] font-bold text-[#0284C7] mt-0.5">Klik untuk periksa</span>
              </div>
            </div>

            <div onclick="openKycModal('${b.id}')" class="cursor-pointer group bg-white p-2.5 rounded-xl border border-slate-200 hover:border-[#1D4ED8] transition flex items-center gap-3">
              <img src="${bankUrl}" alt="Foto Buku Tabungan" class="w-24 h-16 object-cover rounded-lg border border-slate-200 shrink-0">
              <div class="text-xs">
                <strong class="block text-[#0F172A] group-hover:text-[#1D4ED8]">Sampul Buku Tabungan</strong>
                <span class="text-[11px] text-slate-500">${b.bankShort} • a.n. ${b.accountHolder}</span>
                <span class="block text-[10px] font-bold text-[#0284C7] mt-0.5">Klik untuk periksa</span>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2 text-xs font-semibold text-slate-700">
          <p class="text-[11px] uppercase tracking-wider text-slate-500 font-bold">Checklist Verifikasi Wajib:</p>
          <label class="flex items-center gap-2.5 cursor-pointer">
            <input type="checkbox" id="chk-id-${b.id}" ${!isPending ? 'checked' : ''} class="rounded text-[#1D4ED8]">
            <span>Foto e-KTP pemilik usaha (${b.owner}) jelas, terbaca & valid</span>
          </label>
          <label class="flex items-center gap-2.5 cursor-pointer">
            <input type="checkbox" id="chk-bank-${b.id}" ${!isPending ? 'checked' : ''} class="rounded text-[#1D4ED8]">
            <span>Nama di sampul buku tabungan (${b.accountHolder}) sama persis dengan nama di e-KTP (${b.owner})</span>
          </label>
          <label class="flex items-center gap-2.5 cursor-pointer">
            <input type="checkbox" id="chk-plan-${b.id}" ${!isPending ? 'checked' : ''} class="rounded text-[#1D4ED8]">
            <span>Rencana penggunaan dana masuk akal untuk usaha produktif & halal</span>
          </label>
        </div>

        <div class="flex flex-wrap items-center gap-3 pt-1">
          <button onclick="verifyAndApprove('${b.id}')" class="px-4 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-blue-800 text-white font-bold text-xs sm:text-sm shadow-sm transition flex items-center gap-2">
            <i class="fa-solid fa-check"></i>
            <span>Setujui & Tayangkan ke Katalog</span>
          </button>
          <button onclick="requestRevision('${b.id}')" class="px-4 py-2.5 rounded-xl bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 font-bold text-xs sm:text-sm transition">
            Minta Perbaikan
          </button>
          <button onclick="openReportModal('${b.id}')" class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm transition">
            Cek Rekening & Laporan
          </button>
        </div>
      </div>
    `;
  }).join('');

  // 2. Render Daftar Aktivitas Pemberi Modal (Pendana)
  const funderTable = document.getElementById('admin-funder-table');
  if (funderTable) {
    funderTable.innerHTML = appState.funderLogs.map(log => {
      const biz = appState.businesses.find(b => b.id === log.businessId);
      const bizName = biz ? biz.name : 'UMKM';
      const vaNum = biz ? biz.vaNumber : '-';
      const statusHtml = biz && biz.disbursed
        ? `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800"><i class="fa-solid fa-check-double"></i> Cair ke UMKM (${biz.transferRef})</span>`
        : `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800"><i class="fa-solid fa-vault"></i> Ditampung di VA Escrow</span>`;

      return `
        <tr class="hover:bg-blue-50/40">
          <td class="p-3.5">
            <strong class="block text-[#0F172A]">${log.funderName}</strong>
            <span class="text-[11px] text-slate-500">${log.funderEmail} • ${log.date}</span>
          </td>
          <td class="p-3.5 font-semibold text-slate-800">${bizName}</td>
          <td class="p-3.5 text-xs font-mono text-[#1D4ED8]">${vaNum}</td>
          <td class="p-3.5 text-right font-extrabold text-[#0F172A]">${rupiah(log.amount)}</td>
          <td class="p-3.5 text-center">${statusHtml}</td>
        </tr>
      `;
    }).join('');
  }

  // 3. Render Daftar Akun Terdaftar (Bawaan & Sign Up Baru)
  const usersTable = document.getElementById('admin-users-table');
  if (usersTable) {
    const rolePill = {
      admin: '<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-blue-100 text-[#1D4ED8]">Administrator</span>',
      funder: '<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">Pemberi Modal</span>',
      borrower: '<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800">Peminta Modal (UMKM)</span>'
    };

    usersTable.innerHTML = appState.users.map(u => {
      const kycCell = u.role === 'borrower'
        ? `<button type="button" onclick="openUserKycModal('${u.id}')" class="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-[#1D4ED8] border border-blue-200 text-[11px] font-bold transition">
            <i class="fa-solid fa-id-card mr-1"></i>Lihat KTP & Tabungan
          </button>`
        : `<span class="text-[11px] text-slate-400">Tidak wajib</span>`;

      return `
        <tr class="hover:bg-blue-50/40">
          <td class="p-3.5 font-bold text-[#0F172A]">${u.name}</td>
          <td class="p-3.5 font-mono text-xs text-slate-700">${u.email}</td>
          <td class="p-3.5">${rolePill[u.role] || u.role}</td>
          <td class="p-3.5">${kycCell}</td>
          <td class="p-3.5 text-xs text-slate-500">${u.source || 'Akun Bawaan'}</td>
        </tr>
      `;
    }).join('');
  }
}

window.addEventListener('DOMContentLoaded', () => {
  initData();
  if (appState.currentUser) {
    applyRoleAccess();
  } else {
    switchAuthTab('login');
  }
});
