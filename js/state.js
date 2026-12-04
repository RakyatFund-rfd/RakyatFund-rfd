let appState = {
  currentUser: null, // { id, role, name, email, ktpImage, bankBookImage }
  users: [],
  currentPage: '',
  adminSubTab: 'peminta',
  activeFilter: 'all',
  businesses: [],
  funderLogs: [],
  calcScheme: 'Mudharabah',
  calcCondition: 'profit',
  activeFundId: null,
  tempKtpDataUrl: '',
  tempBankDataUrl: ''
};

let reportChartInstance = null;

function rupiah(num) {
  return 'Rp ' + Math.round(num).toLocaleString('id-ID');
}

function roleLabelText(role) {
  if (role === 'admin') return 'Role: Administrator';
  if (role === 'funder') return 'Role: Pemberi Modal';
  return 'Role: Peminta Modal';
}

function schemeBadgeText(scheme) {
  return scheme === 'Musyarakah'
    ? 'Modal Patungan 80:20 (Musyarakah)'
    : '100% Modal Pendana (Mudharabah)';
}

function initData() {
  try {
    const savedBiz = localStorage.getItem('rf_v7_biz');
    const savedLogs = localStorage.getItem('rf_v7_logs');
    const savedUsers = localStorage.getItem('rf_v7_users');
    const savedCurrentUser = sessionStorage.getItem('rf_v7_current_user');

    appState.businesses = savedBiz ? JSON.parse(savedBiz) : JSON.parse(JSON.stringify(DEFAULT_BUSINESSES));
    appState.funderLogs = savedLogs ? JSON.parse(savedLogs) : JSON.parse(JSON.stringify(DEFAULT_FUNDER_LOGS));
    const parsedUsers = savedUsers ? JSON.parse(savedUsers) : JSON.parse(JSON.stringify(DEFAULT_USERS));
    // Pastikan akun Administrator hanya 1 user (admin@rakyatfund.id) dan tidak bisa bertambah
    let adminSeen = false;
    appState.users = parsedUsers.filter(u => {
      if (u.role === 'admin') {
        if (adminSeen) return false;
        adminSeen = true;
        return u.email.toLowerCase() === 'admin@rakyatfund.id';
      }
      return true;
    });
    if (!adminSeen) {
      appState.users.unshift(JSON.parse(JSON.stringify(DEFAULT_USERS[0])));
    }
    appState.currentUser = savedCurrentUser ? JSON.parse(savedCurrentUser) : null;
  } catch (e) {
    appState.businesses = JSON.parse(JSON.stringify(DEFAULT_BUSINESSES));
    appState.funderLogs = JSON.parse(JSON.stringify(DEFAULT_FUNDER_LOGS));
    appState.users = JSON.parse(JSON.stringify(DEFAULT_USERS));
    appState.currentUser = null;
  }
}

function saveData() {
  try {
    localStorage.setItem('rf_v7_biz', JSON.stringify(appState.businesses));
    localStorage.setItem('rf_v7_logs', JSON.stringify(appState.funderLogs));
    localStorage.setItem('rf_v7_users', JSON.stringify(appState.users));
  } catch (e) {}
}

function resetAllDemo() {
  localStorage.removeItem('rf_v7_biz');
  localStorage.removeItem('rf_v7_logs');
  localStorage.removeItem('rf_v7_users');
  const currentUserBackup = appState.currentUser;
  initData();
  appState.currentUser = currentUserBackup;
  appState.activeFilter = 'all';
  if (appState.currentUser) {
    applyRoleAccess();
  }
  toast('Data simulasi, berkas e-KYC, & daftar akun berhasil dikembalikan ke awal.');
}

function toast(message) {
  const box = document.getElementById('toast-box');
  if (!box) return;
  const item = document.createElement('div');
  item.className = 'pointer-events-auto bg-[#0F172A] text-white border border-sky-400/50 px-4 py-3 rounded-xl shadow-xl text-xs sm:text-sm flex items-center gap-2.5';
  item.innerHTML = `<i class="fa-solid fa-circle-check text-sky-400 text-base"></i><span>${message}</span>`;
  box.appendChild(item);
  setTimeout(() => item.remove(), 3800);
}
