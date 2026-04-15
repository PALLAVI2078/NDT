document.addEventListener("DOMContentLoaded", function () {
  // LOGIN PAGE
  const loginForm = document.getElementById("loginForm");
  const togglePassword = document.getElementById("togglePassword");

  if (togglePassword) {
    togglePassword.addEventListener("click", function () {
      const passwordInput = document.getElementById("password");
      const eyeIcon = document.getElementById("eyeIcon");

      if (passwordInput.type === "password") {
        passwordInput.type = "text";
        if (eyeIcon) {
          eyeIcon.classList.remove("fa-eye");
          eyeIcon.classList.add("fa-eye-slash");
        }
      } else {
        passwordInput.type = "password";
        if (eyeIcon) {
          eyeIcon.classList.remove("fa-eye-slash");
          eyeIcon.classList.add("fa-eye");
        }
      }
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const email = document.getElementById("email")?.value.trim() || "";
      const password = document.getElementById("password")?.value.trim() || "";

      if (email !== "" && password !== "") {
        window.location.href = "dashboard.html";
      } else {
        alert("Please enter email and password.");
      }
    });
  }

  // DASHBOARD TABS
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");

  tabButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const targetTab = this.getAttribute("data-tab");

      tabButtons.forEach((btn) => btn.classList.remove("active"));
      this.classList.add("active");

      tabContents.forEach((content) => content.classList.remove("active"));

      const selectedTab = document.getElementById(targetTab);
      if (selectedTab) {
        selectedTab.classList.add("active");
      }
    });
  });

  // SIDEBAR BUTTONS
  const menuButtons = document.querySelectorAll(".menu-btn");
menuButtons.forEach((button) => {
  button.addEventListener("click", function () {
    menuButtons.forEach((btn) => btn.classList.remove("active"));
    this.classList.add("active");
  });
});
  // SWITCH COMPANY
  const companySwitch = document.getElementById("companySwitch");
  if (companySwitch) {
    companySwitch.addEventListener("change", function () {
      if (this.value === "Simco NDT Demo") {
        updateCompanyName("Simco NDT Demo");
      } else if (this.value === "Sharp NDE LLC") {
        updateCompanyName("Sharp NDE LLC");
      }
    });
  }

  // COLLAPSE BUTTON
  const collapseBtn = document.getElementById("collapseBtn");
if (collapseBtn) {
  collapseBtn.addEventListener("click", function () {
    document.querySelector(".sidebar").classList.toggle("hide-sidebar");
  });
}

  // EDIT COMPANY MODAL
  const editProfileBtn = document.getElementById("editProfileBtn");
  const editCompanyModal = document.getElementById("editCompanyModal");
  const closeEditCompanyModal = document.getElementById("closeEditCompanyModal");
  const cancelEditCompanyBtn = document.getElementById("cancelEditCompanyBtn");
  const saveCompanyBtn = document.getElementById("saveCompanyBtn");

  if (editProfileBtn && editCompanyModal) {
    editProfileBtn.addEventListener("click", function () {
      openModal(editCompanyModal);
    });
  }

  if (closeEditCompanyModal && editCompanyModal) {
    closeEditCompanyModal.addEventListener("click", function () {
      closeModal(editCompanyModal);
    });
  }

  if (cancelEditCompanyBtn && editCompanyModal) {
    cancelEditCompanyBtn.addEventListener("click", function () {
      closeModal(editCompanyModal);
    });
  }

  if (saveCompanyBtn) {
    saveCompanyBtn.addEventListener("click", function () {
      saveCompanyDetails();
    });
  }

  // ADD LOCATION MODAL
  const addLocationBtn = document.getElementById("addLocationBtn");
  const addLocationModal = document.getElementById("addLocationModal");
  const closeAddLocationModal = document.getElementById("closeAddLocationModal");
  const cancelAddLocationBtn = document.getElementById("cancelAddLocationBtn");
  const saveLocationBtn = document.getElementById("saveLocationBtn");

  if (addLocationBtn && addLocationModal) {
    addLocationBtn.addEventListener("click", function () {
      openModal(addLocationModal);
    });
  }

  if (closeAddLocationModal && addLocationModal) {
    closeAddLocationModal.addEventListener("click", function () {
      closeModal(addLocationModal);
    });
  }

  if (cancelAddLocationBtn && addLocationModal) {
    cancelAddLocationBtn.addEventListener("click", function () {
      closeModal(addLocationModal);
    });
  }

  if (saveLocationBtn) {
    saveLocationBtn.addEventListener("click", function () {
      saveLocation();
    });
  }

  // LOGO CHANGE
  const changeLogoBtn = document.getElementById("changeLogoBtn");
  const logoUpload = document.getElementById("logoUpload");

  if (changeLogoBtn && logoUpload) {
    changeLogoBtn.addEventListener("click", function () {
      logoUpload.click();
    });

    logoUpload.addEventListener("change", function (event) {
      const file = event.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = function (e) {
        const preview = document.getElementById("companyLogoPreview");
        const sideLogo = document.querySelector(".side-logo");

        if (preview) {
          preview.src = e.target.result;
        }

        if (sideLogo) {
          sideLogo.src = e.target.result;
        }
      };
      reader.readAsDataURL(file);
    });
  }

  // MODULES
  setupDocumentsModule();
  setupMethodsModule();
  setupExamsModule();
  setupSignaturesModule();
  setupEmailModule();
  setupAlertsModule();
  setupRichTextEditor();

  // CLOSE MODALS ON BACKGROUND CLICK
  [
    editCompanyModal,
    addLocationModal,
    document.getElementById("newFolderModal"),
    document.getElementById("newFileModal"),
    document.getElementById("addMethodModal"),
    document.getElementById("addExamModal"),
    document.getElementById("addSignatureModal"),
    document.getElementById("addAlertTemplateModal")
  ].forEach((modal) => {
    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target === modal) {
          closeModal(modal);
        }
      });
    }
  });

  renderLocations();
});

// GLOBAL DATA
let locations = [];
let currentFolder = "Root";
let currentView = "list";
let methodsData = [];
let methodLevels = ["Level I", "Level II", "Level III"];
let examsData = [];
let signaturesData = [];
let selectedSignatureImage = "";
let alertsData = [];

const documentsData = {
  Root: []
};

// COMMON
function openModal(modal) {
  if (modal) {
    modal.classList.add("show");
  }
}

function closeModal(modal) {
  if (modal) {
    modal.classList.remove("show");
  }
}

function updateCompanyName(name) {
  const pageTitle = document.getElementById("companyPageTitle");
  const companyNameInput = document.getElementById("companyNameInput");

  if (pageTitle) {
    pageTitle.textContent = "Company Setup - " + name;
  }

  if (companyNameInput) {
    companyNameInput.value = name;
  }
}

// PROFILE
function saveCompanyDetails() {
  const companyName = document.getElementById("companyNameInput")?.value.trim() || "";
  const address = document.getElementById("companyAddressInput")?.value.trim() || "";
  const email = document.getElementById("companyEmailInput")?.value.trim() || "";
  const phone = document.getElementById("companyPhoneInput")?.value.trim() || "";

  if (companyName === "" || address === "" || email === "") {
    alert("Please fill required fields.");
    return;
  }

  const pageTitle = document.getElementById("companyPageTitle");
  const displayAddress = document.getElementById("displayAddress");
  const displayEmail = document.getElementById("displayEmail");
  const displayPhone = document.getElementById("displayPhone");

  if (pageTitle) {
    pageTitle.textContent = "Company Setup - " + companyName;
  }

  if (displayAddress) {
    displayAddress.textContent = address;
  }

  if (displayEmail) {
    displayEmail.textContent = email;
  }

  if (displayPhone) {
    displayPhone.textContent = phone === "" ? "N/A" : phone;
  }

  closeModal(document.getElementById("editCompanyModal"));
}

function saveLocation() {
  const locationName = document.getElementById("locationNameInput")?.value.trim() || "";
  const locationAddress = document.getElementById("locationAddressInput")?.value.trim() || "";

  if (locationName === "" || locationAddress === "") {
    alert("Please enter location name and address.");
    return;
  }

  locations.push({
    name: locationName,
    address: locationAddress
  });

  renderLocations();

  const locationNameInput = document.getElementById("locationNameInput");
  const locationAddressInput = document.getElementById("locationAddressInput");

  if (locationNameInput) locationNameInput.value = "";
  if (locationAddressInput) locationAddressInput.value = "";

  closeModal(document.getElementById("addLocationModal"));
}

function renderLocations() {
  const locationList = document.getElementById("locationList");
  if (!locationList) return;

  if (locations.length === 0) {
    locationList.innerHTML = `<div class="empty-row">No locations found.</div>`;
    return;
  }

  let rows = "";
  locations.forEach((location, index) => {
    rows += `
      <div class="location-row">
        <span>${escapeHtml(location.name)}</span>
        <span>${escapeHtml(location.address)}</span>
        <span>
          <button class="delete-location-btn" onclick="deleteLocation(${index})">Delete</button>
        </span>
      </div>
    `;
  });

  locationList.innerHTML = rows;
}

function deleteLocation(index) {
  locations.splice(index, 1);
  renderLocations();
}

// DOCUMENTS
function setupDocumentsModule() {
  const newFolderBtn = document.getElementById("newFolderBtn");
  const newFileBtn = document.getElementById("newFileBtn");
  const uploadBtn = document.getElementById("uploadBtn");
  const hiddenFileUpload = document.getElementById("hiddenFileUpload");
  const listViewBtn = document.getElementById("listViewBtn");
  const gridViewBtn = document.getElementById("gridViewBtn");
  const folderSearch = document.getElementById("folderSearch");

  const newFolderModal = document.getElementById("newFolderModal");
  const closeNewFolderModal = document.getElementById("closeNewFolderModal");
  const cancelNewFolderBtn = document.getElementById("cancelNewFolderBtn");
  const saveNewFolderBtn = document.getElementById("saveNewFolderBtn");

  const newFileModal = document.getElementById("newFileModal");
  const closeNewFileModal = document.getElementById("closeNewFileModal");
  const cancelNewFileBtn = document.getElementById("cancelNewFileBtn");
  const saveNewFileBtn = document.getElementById("saveNewFileBtn");

  if (newFolderBtn && newFolderModal) {
    newFolderBtn.addEventListener("click", function () {
      openModal(newFolderModal);
    });
  }

  if (closeNewFolderModal && newFolderModal) {
    closeNewFolderModal.addEventListener("click", function () {
      closeModal(newFolderModal);
    });
  }

  if (cancelNewFolderBtn && newFolderModal) {
    cancelNewFolderBtn.addEventListener("click", function () {
      closeModal(newFolderModal);
    });
  }

  if (saveNewFolderBtn) {
    saveNewFolderBtn.addEventListener("click", function () {
      createFolder();
    });
  }

  if (newFileBtn && newFileModal) {
    newFileBtn.addEventListener("click", function () {
      openModal(newFileModal);
    });
  }

  if (closeNewFileModal && newFileModal) {
    closeNewFileModal.addEventListener("click", function () {
      closeModal(newFileModal);
    });
  }

  if (cancelNewFileBtn && newFileModal) {
    cancelNewFileBtn.addEventListener("click", function () {
      closeModal(newFileModal);
    });
  }

  if (saveNewFileBtn) {
    saveNewFileBtn.addEventListener("click", function () {
      createFile();
    });
  }

  if (uploadBtn && hiddenFileUpload) {
    uploadBtn.addEventListener("click", function () {
      hiddenFileUpload.click();
    });

    hiddenFileUpload.addEventListener("change", function (e) {
      const file = e.target.files[0];
      if (!file) return;

      documentsData[currentFolder].push({
        type: "file",
        name: file.name
      });

      renderDocuments();

      hiddenFileUpload.value = "";
    });
  }

  if (listViewBtn) {
    listViewBtn.addEventListener("click", function () {
      currentView = "list";
      renderDocumentsToolbar();
      renderDocuments();
    });
  }

  if (gridViewBtn) {
    gridViewBtn.addEventListener("click", function () {
      currentView = "grid";
      renderDocumentsToolbar();
      renderDocuments();
    });
  }

  if (folderSearch) {
    folderSearch.addEventListener("input", function () {
      renderFolderList(this.value.trim().toLowerCase());
    });
  }

  renderFolderList();
  renderDocumentsToolbar();
  renderDocuments();
}

function createFolder() {
  const input = document.getElementById("newFolderNameInput");
  if (!input) return;

  const folderName = input.value.trim();

  if (folderName === "") {
    alert("Please enter folder name.");
    return;
  }

  if (documentsData[folderName]) {
    alert("Folder already exists.");
    return;
  }

  documentsData[folderName] = [];
  documentsData[currentFolder].push({
    type: "folder",
    name: folderName
  });

  input.value = "";
  closeModal(document.getElementById("newFolderModal"));
  renderFolderList();
  renderDocuments();
}

function createFile() {
  const input = document.getElementById("newFileNameInput");
  if (!input) return;

  const fileName = input.value.trim();

  if (fileName === "") {
    alert("Please enter file name.");
    return;
  }

  documentsData[currentFolder].push({
    type: "file",
    name: fileName
  });

  input.value = "";
  closeModal(document.getElementById("newFileModal"));
  renderDocuments();
}

function renderFolderList(searchText = "") {
  const folderList = document.getElementById("folderList");
  if (!folderList) return;

  const folders = Object.keys(documentsData).filter((folder) =>
    folder.toLowerCase().includes(searchText)
  );

  let html = "";

  folders.forEach((folder) => {
    html += `
      <button class="folder-item ${folder === currentFolder ? "active" : ""}" onclick="openFolder('${jsEscape(folder)}')">
        <i class="fa-solid fa-folder"></i> ${escapeHtml(folder)}
      </button>
    `;
  });

  folderList.innerHTML = html;
}

function openFolder(folderName) {
  currentFolder = folderName;

  const currentFolderTitle = document.getElementById("currentFolderTitle");
  if (currentFolderTitle) {
    currentFolderTitle.textContent = folderName;
  }

  const folderSearch = document.getElementById("folderSearch");
  const searchText = folderSearch ? folderSearch.value.trim().toLowerCase() : "";

  renderFolderList(searchText);
  renderDocuments();
}

function renderDocumentsToolbar() {
  const listViewBtn = document.getElementById("listViewBtn");
  const gridViewBtn = document.getElementById("gridViewBtn");

  if (listViewBtn && gridViewBtn) {
    listViewBtn.classList.remove("active", "orange-tool");
    gridViewBtn.classList.remove("active", "orange-tool");

    if (currentView === "list") {
      listViewBtn.classList.add("active", "orange-tool");
    } else {
      gridViewBtn.classList.add("active", "orange-tool");
    }
  }
}

function renderDocuments() {
  const fileItems = document.getElementById("fileItems");
  const emptyFolderState = document.getElementById("emptyFolderState");

  if (!fileItems || !emptyFolderState) return;

  const items = documentsData[currentFolder] || [];

  if (items.length === 0) {
    emptyFolderState.style.display = "flex";
    fileItems.style.display = "none";
    return;
  }

  emptyFolderState.style.display = "none";
  fileItems.style.display = currentView === "grid" ? "grid" : "flex";
  fileItems.className = `file-items ${currentView}-view`;

  let html = "";

  items.forEach((item, index) => {
    const iconClass = item.type === "folder" ? "fa-folder" : "fa-file-lines";
    const iconColor = item.type === "folder" ? "#3b82f6" : "#eb8f1f";

    html += `
      <div class="file-card">
        <div class="file-left">
          <i class="fa-solid ${iconClass}" style="color:${iconColor};"></i>
          <span class="file-name">${escapeHtml(item.name)}</span>
        </div>
        <div class="file-actions">
          ${
            item.type === "folder"
              ? `<button class="small-action-btn" onclick="openFolder('${jsEscape(item.name)}')">Open</button>`
              : ""
          }
          <button class="small-action-btn" onclick="deleteDocumentItem(${index})">Delete</button>
        </div>
      </div>
    `;
  });

  fileItems.innerHTML = html;
}

function deleteDocumentItem(index) {
  if (!documentsData[currentFolder]) return;

  const item = documentsData[currentFolder][index];

  if (item.type === "folder") {
    delete documentsData[item.name];
  }

  documentsData[currentFolder].splice(index, 1);

  const folderSearch = document.getElementById("folderSearch");
  const searchText = folderSearch ? folderSearch.value.trim().toLowerCase() : "";

  renderFolderList(searchText);
  renderDocuments();
}

// METHODS
function setupMethodsModule() {
  const addMethodBtn = document.getElementById("addMethodBtn");
  const addMethodModal = document.getElementById("addMethodModal");
  const closeAddMethodModal = document.getElementById("closeAddMethodModal");
  const cancelAddMethodBtn = document.getElementById("cancelAddMethodBtn");
  const saveMethodBtn = document.getElementById("saveMethodBtn");
  const addLevelChipBtn = document.getElementById("addLevelChipBtn");

  const methodNameSearch = document.getElementById("methodNameSearch");
  const techniqueSearch = document.getElementById("techniqueSearch");
  const levelSearch = document.getElementById("levelSearch");

  const prevMethodBtn = document.getElementById("prevMethodBtn");
  const nextMethodBtn = document.getElementById("nextMethodBtn");

  if (addMethodBtn && addMethodModal) {
    addMethodBtn.addEventListener("click", function () {
      const methodNameInput = document.getElementById("methodNameInput");
      const methodTechniqueInput = document.getElementById("methodTechniqueInput");
      const methodAbbreviationInput = document.getElementById("methodAbbreviationInput");
      const methodLevelInput = document.getElementById("methodLevelInput");
      const excludeCertificateInput = document.getElementById("excludeCertificateInput");
      const excludeCompositeInput = document.getElementById("excludeCompositeInput");

      if (methodNameInput) methodNameInput.value = "";
      if (methodTechniqueInput) methodTechniqueInput.value = "";
      if (methodAbbreviationInput) methodAbbreviationInput.value = "";
      if (methodLevelInput) methodLevelInput.value = "";
      if (excludeCertificateInput) excludeCertificateInput.checked = false;
      if (excludeCompositeInput) excludeCompositeInput.checked = false;

      methodLevels = ["Level I", "Level II", "Level III"];
      renderLevelChips();
      openModal(addMethodModal);
    });
  }

  if (closeAddMethodModal && addMethodModal) {
    closeAddMethodModal.addEventListener("click", function () {
      closeModal(addMethodModal);
    });
  }

  if (cancelAddMethodBtn && addMethodModal) {
    cancelAddMethodBtn.addEventListener("click", function () {
      closeModal(addMethodModal);
    });
  }

  if (saveMethodBtn) {
    saveMethodBtn.addEventListener("click", function () {
      saveMethod();
    });
  }

  if (addLevelChipBtn) {
    addLevelChipBtn.addEventListener("click", function () {
      addMethodLevel();
    });
  }

  if (methodNameSearch) {
    methodNameSearch.addEventListener("input", renderMethodsTable);
  }

  if (techniqueSearch) {
    techniqueSearch.addEventListener("input", renderMethodsTable);
  }

  if (levelSearch) {
    levelSearch.addEventListener("input", renderMethodsTable);
  }

  if (prevMethodBtn) {
    prevMethodBtn.addEventListener("click", function () {
      alert("Previous button is working.");
    });
  }

  if (nextMethodBtn) {
    nextMethodBtn.addEventListener("click", function () {
      alert("Next button is working.");
    });
  }

  renderMethodsTable();
}

function addMethodLevel() {
  const levelInput = document.getElementById("methodLevelInput");
  if (!levelInput) return;

  const newLevel = levelInput.value.trim();

  if (newLevel === "") {
    alert("Please enter a level.");
    return;
  }

  if (methodLevels.includes(newLevel)) {
    alert("Level already added.");
    return;
  }

  methodLevels.push(newLevel);
  levelInput.value = "";
  renderLevelChips();
}

function renderLevelChips() {
  const levelChipList = document.getElementById("levelChipList");
  if (!levelChipList) return;

  let html = "";
  methodLevels.forEach((level, index) => {
    html += `
      <div class="level-chip">
        <span>${escapeHtml(level)}</span>
        <button type="button" onclick="removeMethodLevel(${index})">✕</button>
      </div>
    `;
  });

  levelChipList.innerHTML = html;
}

function removeMethodLevel(index) {
  methodLevels.splice(index, 1);
  renderLevelChips();
}

function saveMethod() {
  const methodName = document.getElementById("methodNameInput")?.value.trim() || "";
  const technique = document.getElementById("methodTechniqueInput")?.value.trim() || "";
  const abbreviation = document.getElementById("methodAbbreviationInput")?.value.trim() || "";
  const excludeCertificate = document.getElementById("excludeCertificateInput")?.checked || false;
  const excludeComposite = document.getElementById("excludeCompositeInput")?.checked || false;

  if (methodName === "" || technique === "" || abbreviation === "") {
    alert("Please fill all required fields.");
    return;
  }

  methodsData.push({
    methodName,
    technique,
    abbreviation,
    levels: [...methodLevels],
    excludeCertificate,
    excludeComposite
  });

  const methodNameInput = document.getElementById("methodNameInput");
  const methodTechniqueInput = document.getElementById("methodTechniqueInput");
  const methodAbbreviationInput = document.getElementById("methodAbbreviationInput");
  const methodLevelInput = document.getElementById("methodLevelInput");
  const excludeCertificateInput = document.getElementById("excludeCertificateInput");
  const excludeCompositeInput = document.getElementById("excludeCompositeInput");

  if (methodNameInput) methodNameInput.value = "";
  if (methodTechniqueInput) methodTechniqueInput.value = "";
  if (methodAbbreviationInput) methodAbbreviationInput.value = "";
  if (methodLevelInput) methodLevelInput.value = "";
  if (excludeCertificateInput) excludeCertificateInput.checked = false;
  if (excludeCompositeInput) excludeCompositeInput.checked = false;

  methodLevels = ["Level I", "Level II", "Level III"];

  renderLevelChips();
  renderMethodsTable();
  closeModal(document.getElementById("addMethodModal"));
}

function renderMethodsTable() {
  const methodsTableBody = document.getElementById("methodsTableBody");
  const methodsCountText = document.getElementById("methodsCountText");

  if (!methodsTableBody) return;

  const methodNameSearch = document.getElementById("methodNameSearch")?.value.trim().toLowerCase() || "";
  const techniqueSearch = document.getElementById("techniqueSearch")?.value.trim().toLowerCase() || "";
  const levelSearch = document.getElementById("levelSearch")?.value.trim().toLowerCase() || "";

  const filteredMethods = methodsData.filter((method) => {
    const matchesName = method.methodName.toLowerCase().includes(methodNameSearch);
    const matchesTechnique = method.technique.toLowerCase().includes(techniqueSearch);
    const matchesLevel = method.levels.join(" ").toLowerCase().includes(levelSearch);

    return matchesName && matchesTechnique && matchesLevel;
  });

  if (filteredMethods.length === 0) {
    methodsTableBody.innerHTML = `<div class="empty-row">No methods found.</div>`;
    if (methodsCountText) {
      methodsCountText.textContent = "Showing 1 to 0 of 0 results";
    }
    return;
  }

  let html = "";
  filteredMethods.forEach((method) => {
    const levelsHtml = method.levels
      .map((level) => `<span class="method-level-tag">${escapeHtml(level)}</span>`)
      .join("");

    const realIndex = methodsData.indexOf(method);

    html += `
      <div class="method-row">
        <span>${escapeHtml(method.methodName)}</span>
        <span>${escapeHtml(method.technique)}</span>
        <span>${escapeHtml(method.abbreviation)}</span>
        <div class="method-level-tags">${levelsHtml}</div>
        <div class="method-actions">
          <button class="method-action-btn" onclick="deleteMethod(${realIndex})">Delete</button>
        </div>
      </div>
    `;
  });

  methodsTableBody.innerHTML = html;

  if (methodsCountText) {
    methodsCountText.textContent = `Showing 1 to ${filteredMethods.length} of ${filteredMethods.length} results`;
  }
}

function deleteMethod(index) {
  methodsData.splice(index, 1);
  renderMethodsTable();
}

// EXAMS
function setupExamsModule() {
  const addExamBtn = document.getElementById("addExamBtn");
  const addExamModal = document.getElementById("addExamModal");
  const closeAddExamModal = document.getElementById("closeAddExamModal");
  const cancelAddExamBtn = document.getElementById("cancelAddExamBtn");
  const saveExamBtn = document.getElementById("saveExamBtn");

  if (addExamBtn && addExamModal) {
    addExamBtn.addEventListener("click", function () {
      const examNameInput = document.getElementById("examNameInput");
      const examPassMarksInput = document.getElementById("examPassMarksInput");
      const examScoringDetailsInput = document.getElementById("examScoringDetailsInput");

      if (examNameInput) examNameInput.value = "";
      if (examPassMarksInput) examPassMarksInput.value = "";
      if (examScoringDetailsInput) examScoringDetailsInput.value = "";

      openModal(addExamModal);
    });
  }

  if (closeAddExamModal && addExamModal) {
    closeAddExamModal.addEventListener("click", function () {
      closeModal(addExamModal);
    });
  }

  if (cancelAddExamBtn && addExamModal) {
    cancelAddExamBtn.addEventListener("click", function () {
      closeModal(addExamModal);
    });
  }

  if (saveExamBtn) {
    saveExamBtn.addEventListener("click", function () {
      saveExamType();
    });
  }

  renderExamsTable();
}

function saveExamType() {
  const name = document.getElementById("examNameInput")?.value.trim() || "";
  const passMarks = document.getElementById("examPassMarksInput")?.value.trim() || "";
  const scoringDetails = document.getElementById("examScoringDetailsInput")?.value.trim() || "";

  if (name === "" || passMarks === "") {
    alert("Please fill Name and Pass Marks.");
    return;
  }

  examsData.push({
    name: name,
    passMarks: passMarks,
    scoringDetails: scoringDetails === "" ? "-" : scoringDetails
  });

  renderExamsTable();
  closeModal(document.getElementById("addExamModal"));
}

function renderExamsTable() {
  const examsTableBody = document.getElementById("examsTableBody");
  if (!examsTableBody) return;

  if (examsData.length === 0) {
    examsTableBody.innerHTML = `<div class="empty-row">No exam types found.</div>`;
    return;
  }

  let html = "";

  examsData.forEach((exam, index) => {
    html += `
      <div class="exam-row">
        <span>${escapeHtml(exam.name)}</span>
        <span>${escapeHtml(exam.passMarks)}</span>
        <span>${escapeHtml(exam.scoringDetails)}</span>
        <div class="exam-actions">
          <button class="exam-action-btn" onclick="deleteExamType(${index})">Delete</button>
        </div>
      </div>
    `;
  });

  examsTableBody.innerHTML = html;
}

function deleteExamType(index) {
  examsData.splice(index, 1);
  renderExamsTable();
}

// SIGNATURES
function setupSignaturesModule() {
  const addSignatureBtn = document.getElementById("addSignatureBtn");
  const addSignatureModal = document.getElementById("addSignatureModal");
  const closeAddSignatureModal = document.getElementById("closeAddSignatureModal");
  const cancelAddSignatureBtn = document.getElementById("cancelAddSignatureBtn");
  const saveSignatureBtn = document.getElementById("saveSignatureBtn");
  const signatureUploadBox = document.getElementById("signatureUploadBox");
  const signatureImageInput = document.getElementById("signatureImageInput");

  if (addSignatureBtn && addSignatureModal) {
    addSignatureBtn.addEventListener("click", function () {
      resetSignatureForm();
      addSignatureModal.classList.add("show");
    });
  }

  if (closeAddSignatureModal && addSignatureModal) {
    closeAddSignatureModal.addEventListener("click", function () {
      addSignatureModal.classList.remove("show");
    });
  }

  if (cancelAddSignatureBtn && addSignatureModal) {
    cancelAddSignatureBtn.addEventListener("click", function () {
      addSignatureModal.classList.remove("show");
    });
  }

  if (signatureUploadBox && signatureImageInput) {
    signatureUploadBox.addEventListener("click", function () {
      signatureImageInput.click();
    });

    signatureImageInput.addEventListener("change", function (event) {
      const file = event.target.files[0];
      if (!file) return;

      if (file.size > 2 * 1024 * 1024) {
        alert("Image size must be up to 2MB.");
        return;
      }

      const reader = new FileReader();
      reader.onload = function (e) {
        selectedSignatureImage = e.target.result;

        const previewWrap = document.getElementById("signaturePreviewWrap");
        const previewImage = document.getElementById("signaturePreviewImage");

        if (previewWrap && previewImage) {
          previewImage.src = selectedSignatureImage;
          previewWrap.style.display = "block";
        }
      };
      reader.readAsDataURL(file);
    });
  }

  if (saveSignatureBtn) {
    saveSignatureBtn.addEventListener("click", function () {
      saveSignature();
    });
  }

  renderSignaturesTable();
}

function resetSignatureForm() {
  const nameInput = document.getElementById("signatureNameInput");
  const levelInput = document.getElementById("signatureLevelInput");
  const imageInput = document.getElementById("signatureImageInput");
  const previewWrap = document.getElementById("signaturePreviewWrap");
  const previewImage = document.getElementById("signaturePreviewImage");

  if (nameInput) nameInput.value = "";
  if (levelInput) levelInput.value = "";
  if (imageInput) imageInput.value = "";
  if (previewImage) previewImage.src = "";
  if (previewWrap) previewWrap.style.display = "none";

  selectedSignatureImage = "";
}

function saveSignature() {
  const name = document.getElementById("signatureNameInput")?.value.trim() || "";
  const level = document.getElementById("signatureLevelInput")?.value.trim() || "";
  const modal = document.getElementById("addSignatureModal");

  if (name === "" || selectedSignatureImage === "") {
    alert("Please fill Name and upload Signature Image.");
    return;
  }

  signaturesData.push({
    name: name,
    level: level === "" ? "-" : level,
    image: selectedSignatureImage
  });

  renderSignaturesTable();

  if (modal) {
    modal.classList.remove("show");
  }
}

function renderSignaturesTable() {
  const signaturesTableBody = document.getElementById("signaturesTableBody");
  if (!signaturesTableBody) return;

  if (signaturesData.length === 0) {
    signaturesTableBody.innerHTML = `<div class="empty-row">No signatures found.</div>`;
    return;
  }

  let html = "";

  signaturesData.forEach((signature, index) => {
    html += `
      <div class="signature-row">
        <span>${escapeHtml(signature.name)}</span>
        <span>${escapeHtml(signature.level)}</span>
        <span><img src="${signature.image}" alt="Signature" class="signature-thumb"></span>
        <div class="signature-actions">
          <button class="signature-action-btn" onclick="deleteSignature(${index})">Delete</button>
        </div>
      </div>
    `;
  });

  signaturesTableBody.innerHTML = html;
}

function deleteSignature(index) {
  signaturesData.splice(index, 1);
  renderSignaturesTable();
}

// EMAIL
function setupEmailModule() {
  const authButtons = document.querySelectorAll(".auth-tab-btn, .auth-method-btn");
  const authHelpText = document.getElementById("authHelpText") || document.getElementById("authMethodHelp");
  const smtpPort = document.getElementById("smtpPort") || document.getElementById("smtpPortInput");
  const useSslTls = document.getElementById("useSslTls") || document.getElementById("sslTlsInput");
  const testConnectionBtn = document.getElementById("testConnectionBtn");
  const sendTestBtn = document.getElementById("sendTestBtn") || document.getElementById("sendTestEmailBtn");
  const saveEmailBtn = document.getElementById("saveEmailBtn") || document.getElementById("saveEmailConfigBtn");

  authButtons.forEach((button) => {
    button.addEventListener("click", function () {
      authButtons.forEach((btn) => btn.classList.remove("active"));
      this.classList.add("active");

      const type = this.getAttribute("data-auth");

      if (type === "basic") {
        if (authHelpText) {
          authHelpText.textContent =
            "Works for most providers. For Office 365/Gmail, you'll need an 'App Password'.";
        }
        if (smtpPort) smtpPort.value = "587";
      } else if (type === "oauth2") {
        if (authHelpText) {
          authHelpText.textContent =
            "Use OAuth2 for secure provider authentication without storing a standard password.";
        }
        if (smtpPort) smtpPort.value = "587";
      } else if (type === "graph") {
        if (authHelpText) {
          authHelpText.textContent =
            "Use Microsoft Graph API to send mail without traditional SMTP delivery.";
        }
        if (smtpPort) smtpPort.value = "443";
      }
    });
  });

  if (useSslTls && smtpPort) {
    useSslTls.addEventListener("change", function () {
      smtpPort.value = this.checked ? "465" : "587";
    });
  }

  if (testConnectionBtn) {
    testConnectionBtn.addEventListener("click", function () {
      const host = (document.getElementById("smtpHost") || document.getElementById("smtpHostInput"))?.value.trim() || "";
      const username = (document.getElementById("smtpUsername") || document.getElementById("smtpUsernameInput"))?.value.trim() || "";

      if (host === "" || username === "") {
        alert("Please enter SMTP Host and Email Address before testing connection.");
        return;
      }

      alert("Connection test successful.");
    });
  }

  if (sendTestBtn) {
    sendTestBtn.addEventListener("click", function () {
      const testEmail = (document.getElementById("testRecipientEmail") || document.getElementById("testRecipientInput"))?.value.trim() || "";

      if (testEmail === "") {
        alert("Please enter recipient email for test.");
        return;
      }

      alert("Test email sent successfully to " + testEmail);
    });
  }

  if (saveEmailBtn) {
    saveEmailBtn.addEventListener("click", function () {
      const host = (document.getElementById("smtpHost") || document.getElementById("smtpHostInput"))?.value.trim() || "";
      const username = (document.getElementById("smtpUsername") || document.getElementById("smtpUsernameInput"))?.value.trim() || "";

      if (host === "" || username === "") {
        alert("Please fill required email configuration fields.");
        return;
      }

      alert("Email configuration saved successfully.");
    });
  }
}

// ALERTS
function setupAlertsModule() {
  const updateScheduleBtn = document.getElementById("updateScheduleBtn");
  const addAlertTemplateBtn = document.getElementById("addAlertTemplateBtn");
  const closeAlertTemplateModal = document.getElementById("closeAlertTemplateModal");
  const cancelAlertTemplateBtn = document.getElementById("cancelAlertTemplateBtn");
  const saveAlertTemplateBtn = document.getElementById("saveAlertTemplateBtn");
  const alertModal = document.getElementById("addAlertTemplateModal");
  const alertTypeInput = document.getElementById("alertTypeInput");

  if (updateScheduleBtn) {
    updateScheduleBtn.addEventListener("click", function () {
      const time = document.getElementById("dailyCheckTime")?.value || "";
      alert("Daily schedule updated to " + time);
    });
  }

  if (addAlertTemplateBtn && alertModal) {
    addAlertTemplateBtn.addEventListener("click", function () {
      resetAlertTemplateForm();
      alertModal.classList.add("show");
    });
  }

  if (closeAlertTemplateModal && alertModal) {
    closeAlertTemplateModal.addEventListener("click", function () {
      alertModal.classList.remove("show");
    });
  }

  if (cancelAlertTemplateBtn && alertModal) {
    cancelAlertTemplateBtn.addEventListener("click", function () {
      alertModal.classList.remove("show");
    });
  }

  if (saveAlertTemplateBtn) {
    saveAlertTemplateBtn.addEventListener("click", function () {
      saveAlertTemplate();
    });
  }

  if (alertTypeInput) {
    alertTypeInput.addEventListener("change", function () {
      updateAlertSubjectByType(this.value);
    });
  }

  renderAlertsTable();
}

function resetAlertTemplateForm() {
  const alertTypeInput = document.getElementById("alertTypeInput");
  const alertDaysInput = document.getElementById("alertDaysInput");
  const alertSubjectInput = document.getElementById("alertSubjectInput");
  const alertBodyEditor = document.getElementById("alertBodyEditor");
  const alertBodyInput = document.getElementById("alertBodyInput");
  const alertBodyTextarea = document.getElementById("alertBodyInput");
  const checkboxes = document.querySelectorAll(".alertRecipientCheckbox");

  if (alertTypeInput) alertTypeInput.value = "Certification Expiry";
  if (alertDaysInput) alertDaysInput.value = "30";
  if (alertSubjectInput) {
    alertSubjectInput.value = "Notification: Certification Expiry Reminder";
  }

  if (alertBodyEditor && alertBodyEditor.getAttribute("contenteditable") === "true") {
    alertBodyEditor.innerHTML = `
      <p>Dear {{personnel_name}},</p>
      <p>This is an automated reminder that your <b>{{item_name}}</b> is due for expiry on <b>{{expiry_date}}</b>.</p>
      <p>Please ensure that you initiate the renewal process soon to avoid any expiration issues.</p>
      <p><b>Details:</b><br>Method: {{method}}<br>Level: {{level}}<br>Certificate No: {{certificate_number}}</p>
      <p>Thank you,<br>{{company_name}} Management</p>
    `;
  }

  if (alertBodyInput && alertBodyEditor && alertBodyEditor.getAttribute("contenteditable") === "true") {
    alertBodyInput.value = alertBodyEditor.innerHTML.trim();
  } else if (alertBodyTextarea && !alertBodyEditor) {
    alertBodyTextarea.value = `Dear {{personnel_name}},

This is an automated reminder that your {{item_name}} is due for expiry on {{expiry_date}}.
Please ensure that you initiate the renewal process soon to avoid any expiration issues.

Details:
Method: {{method}}
Level: {{level}}
Certificate No: {{certificate_number}}

Thank you,
{{company_name}} Management`;
  }

  checkboxes.forEach((checkbox) => {
    checkbox.checked = true;
  });
}

function updateAlertSubjectByType(type) {
  const alertSubjectInput = document.getElementById("alertSubjectInput");
  if (!alertSubjectInput) return;

  if (type === "Certification Expiry") {
    alertSubjectInput.value = "Notification: Certification Expiry Reminder";
  } else if (type === "Eye Exam Expiry") {
    alertSubjectInput.value = "Notification: Eye Exam Expiry Reminder";
  } else if (type === "Training Expiry") {
    alertSubjectInput.value = "Notification: Training Expiry Reminder";
  }
}

function saveAlertTemplate() {
  syncEditorContent();

  const type = document.getElementById("alertTypeInput")?.value || "";
  const days = document.getElementById("alertDaysInput")?.value.trim() || "";
  const subject = document.getElementById("alertSubjectInput")?.value.trim() || "";
  const alertBodyField = document.getElementById("alertBodyInput");
  const body = alertBodyField ? alertBodyField.value.trim() : "";
  const recipientCheckboxes = document.querySelectorAll(".alertRecipientCheckbox");
  const modal = document.getElementById("addAlertTemplateModal");

  const recipients = [];
  recipientCheckboxes.forEach((checkbox) => {
    if (checkbox.checked) {
      recipients.push(checkbox.value);
    }
  });

  if (days === "" || subject === "" || body === "") {
    alert("Please fill all required alert template fields.");
    return;
  }

  if (recipients.length === 0) {
    alert("Please select at least one recipient.");
    return;
  }

  alertsData.push({
    type: type,
    milestone: days + " days",
    recipients: recipients.join(", "),
    subject: subject,
    body: body
  });

  renderAlertsTable();

  if (modal) {
    modal.classList.remove("show");
  }
}

function renderAlertsTable() {
  const alertsTableBody = document.getElementById("alertsTableBody");
  if (!alertsTableBody) return;

  if (alertsData.length === 0) {
    alertsTableBody.innerHTML = `
      <div class="alerts-empty-state">
        <i class="fa-regular fa-bell"></i>
        <p>No automated alerts configured yet.</p>
      </div>
    `;
    return;
  }

  let html = "";

  alertsData.forEach((alertItem, index) => {
    html += `
      <div class="alert-row">
        <span>${escapeHtml(alertItem.type)}</span>
        <span>${escapeHtml(alertItem.milestone)}</span>
        <span>${escapeHtml(alertItem.recipients)}</span>
        <span>${escapeHtml(alertItem.subject)}</span>
        <div class="alert-actions">
          <button class="alert-action-btn" onclick="deleteAlertTemplate(${index})">Delete</button>
        </div>
      </div>
    `;
  });

  alertsTableBody.innerHTML = html;
}

function deleteAlertTemplate(index) {
  alertsData.splice(index, 1);
  renderAlertsTable();
}

// RICH TEXT EDITOR
function setupRichTextEditor() {
  const toolbarButtons = document.querySelectorAll(".editor-tool-btn");
  const editor = document.getElementById("alertBodyEditor");

  if (!editor || toolbarButtons.length === 0) return;

  toolbarButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const command = this.getAttribute("data-command");
      const value = this.getAttribute("data-value");

      editor.focus();

      if (command === "createLink") {
        const url = prompt("Enter link URL:");
        if (url) {
          document.execCommand("createLink", false, url);
        }
      } else if (command === "formatBlock") {
        document.execCommand("formatBlock", false, value || "p");
      } else {
        document.execCommand(command, false, null);
      }

      syncEditorContent();
    });
  });

  editor.addEventListener("input", syncEditorContent);
  syncEditorContent();
}

function syncEditorContent() {
  const editor = document.getElementById("alertBodyEditor");
  const hiddenInput = document.getElementById("alertBodyInput");

  if (editor && hiddenInput && editor.getAttribute("contenteditable") === "true") {
    hiddenInput.value = editor.innerHTML.trim();
  }
}

// HELPERS
function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function jsEscape(text) {
  return String(text)
    .replaceAll("\\", "\\\\")
    .replaceAll("'", "\\'");
}
const profileBtn = document.getElementById("profileBtn");
const profileDropdown = document.getElementById("profileDropdown");
const logoutBtn = document.getElementById("logoutBtn");

if (profileBtn && profileDropdown) {
  profileBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    profileDropdown.classList.toggle("show");
  });

  document.addEventListener("click", function () {
    profileDropdown.classList.remove("show");
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", function () {
    window.location.href = "index.html"; // go back to login
  });
}
function setupProfileDropdown() {
  const profileBtn = document.getElementById("profileBtn");
  const profileDropdown = document.getElementById("profileDropdown");
  const logoutBtn = document.getElementById("logoutBtn");

  if (profileBtn && profileDropdown) {
    profileBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      profileDropdown.classList.toggle("show");
    });

    profileDropdown.addEventListener("click", function (e) {
      e.stopPropagation();
    });

    document.addEventListener("click", function () {
      profileDropdown.classList.remove("show");
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      window.location.href = "index.html";
    });
  }
}