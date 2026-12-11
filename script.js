const form = document.getElementById("launchForm");
const nameInput = document.getElementById("name");
const symbolInput = document.getElementById("symbol");
const descriptionInput = document.getElementById("description");
const logoInput = document.getElementById("logo");
const walletModal = document.getElementById("walletModal");
const walletButton = document.getElementById("walletButton");
const walletLabel = document.getElementById("walletLabel");
const walletAddress = document.getElementById("walletAddress");
let connected = false;
let logoUrl = "";

nameInput.addEventListener("input", () => {
  document.getElementById("tokenName").textContent = nameInput.value.trim() || "اسم العملة";
});

symbolInput.addEventListener("input", () => {
  const symbol = symbolInput.value.trim().toUpperCase();
  document.getElementById("tokenSymbol").textContent = symbol ? `$${symbol}` : "$TOKEN";
});

descriptionInput.addEventListener("input", () => {
  document.getElementById("charCount").textContent = descriptionInput.value.length;
  document.getElementById("tokenDescription").textContent =
    descriptionInput.value.trim() || "سيظهر وصف العملة هنا.";
});

logoInput.addEventListener("change", () => {
  const file = logoInput.files[0];
  if (!file) return;
  if (file.size > 2 * 1024 * 1024) {
    logoInput.value = "";
    alert("حجم الصورة أكبر من 2 ميجابايت.");
    return;
  }
  logoUrl = URL.createObjectURL(file);
  const preview = document.getElementById("uploadPreview");
  preview.style.backgroundImage = `url("${logoUrl}")`;
  preview.textContent = "";
  const tokenLogo = document.getElementById("tokenLogo");
  tokenLogo.style.backgroundImage = `url("${logoUrl}")`;
  tokenLogo.textContent = "";
});

walletButton.addEventListener("click", () => {
  if (connected) {
    connected = false;
    walletButton.classList.remove("connected");
    walletLabel.textContent = "ربط المحفظة";
    walletAddress.textContent = "غير مربوط";
  } else {
    walletModal.showModal();
  }
});

document.getElementById("closeModal").addEventListener("click", () => walletModal.close());

document.getElementById("connectWallet").addEventListener("click", () => {
  connected = true;
  walletModal.close();
  walletButton.classList.add("connected");
  walletLabel.textContent = "Demo Wallet";
  walletAddress.textContent = "7xKp...Demo";
});

form.addEventListener("submit", (event) => {
  event.preventEvent?.();
  event.preventDefault();

  const name = nameInput.value.trim();
  const symbol = symbolInput.value.trim().toUpperCase();
  const description = descriptionInput.value.trim();
  if (!name || !symbol || !description) return;

  const grid = document.getElementById("tokenGrid");
  const item = document.createElement("article");
  item.className = "token-item";

  const logo = document.createElement("div");
  logo.className = "mini-logo green";
  logo.textContent = symbol[0] || "?";
  if (logoUrl) {
    logo.style.backgroundImage = `url("${logoUrl}")`;
    logo.style.backgroundSize = "cover";
    logo.textContent = "";
  }

  const details = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = name;
  const ticker = document.createElement("span");
  ticker.textContent = `$${symbol}`;
  details.append(title, ticker);

  const status = document.createElement("strong");
  status.className = "gain";
  status.textContent = "جديد";

  item.append(logo, details, status);
  grid.prepend(item);
  document.querySelector(".progress span").style.width = "12%";

  const toast = document.getElementById("toast");
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 3200);
});
