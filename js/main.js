const siteName = document.getElementById("siteName");
const siteUrl = document.getElementById("siteUrl");
const bookmarkForm = document.getElementById("bookmarkForm");
const bookmarksList = document.getElementById("bookmarksList");
const addBtn = document.getElementById("addBtn");

let bookmarks = JSON.parse(localStorage.getItem("bookmarks_v1")) || [];

// Validation functions
function isValidName(name) {
  return name.trim().length >= 3;
}

function isValidURL(url) {
  const pattern = /^(https?:\/\/)[^\s$.?#].[^\s]*$/;
  return pattern.test(url);
}

function isDuplicateURL(url) {
  return bookmarks.some(b => b.url === url);
}

// Update Add button state
function updateAddButton() {
  if (isValidName(siteName.value) && isValidURL(siteUrl.value)) {
    addBtn.disabled = false;
  } else {
    addBtn.disabled = true;
  }
}

// Real-time validation
siteName.addEventListener("input", () => {
  if (!isValidName(siteName.value)) {
    siteName.classList.add("is-invalid");
    document.getElementById("nameError").style.display = "block";
  } else {
    siteName.classList.remove("is-invalid");
    document.getElementById("nameError").style.display = "none";
  }
  updateAddButton();
});

siteUrl.addEventListener("input", () => {
  if (!isValidURL(siteUrl.value)) {
    siteUrl.classList.add("is-invalid");
    document.getElementById("urlError").style.display = "block";
  } else {
    siteUrl.classList.remove("is-invalid");
    document.getElementById("urlError").style.display = "none";
  }
  document.getElementById("duplicateError").style.display = "none";
  updateAddButton();
});

// Submit form
bookmarkForm.addEventListener("submit", e => {
  e.preventDefault();

  if (!isValidName(siteName.value) || !isValidURL(siteUrl.value)) return;

  if (isDuplicateURL(siteUrl.value)) {
    siteUrl.classList.add("is-invalid");
    document.getElementById("duplicateError").style.display = "block";
    return;
  }

  bookmarks.push({ name: siteName.value, url: siteUrl.value });
  localStorage.setItem("bookmarks_v1", JSON.stringify(bookmarks));

  siteName.value = siteUrl.value = "";
  updateAddButton();
  renderBookmarks();
});

// Render bookmarks (with filter)
function renderBookmarks(filter = "") {
  bookmarksList.innerHTML = "";

  bookmarks
    .filter(b => b.name.toLowerCase().includes(filter.toLowerCase()) || b.url.toLowerCase().includes(filter.toLowerCase()))
    .forEach((bookmark, index) => {
      const card = document.createElement("div");
      card.className = "col-md-6";
      card.innerHTML = `
        <div class="card bg-dark text-light shadow-sm">
          <div class="card-body d-flex justify-content-between align-items-center">
            <a href="${bookmark.url}" target="_blank" class="fw-bold text-info">${bookmark.name}</a>
            <button onclick="deleteBookmark(${index})" class="btn btn-sm btn-outline-danger">Delete</button>
          </div>
        </div>
      `;
      bookmarksList.appendChild(card);
    });
}

// Delete bookmark
function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  localStorage.setItem("bookmarks_v1", JSON.stringify(bookmarks));
  renderBookmarks();
}

// Search listener
document.getElementById("searchInput").addEventListener("input", e => {
  renderBookmarks(e.target.value);
});

// Initial render
renderBookmarks();
