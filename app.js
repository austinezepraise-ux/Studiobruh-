
const screens = document.querySelectorAll(".screen");
const navItems = document.querySelectorAll(".nav-item");
const navigationButtons = document.querySelectorAll("[data-go]");

function showScreen(screenId) {
  screens.forEach(screen => {
    screen.classList.remove("active");
  });

  navItems.forEach(button => {
    button.classList.remove("active");
  });

  const selectedScreen = document.getElementById(screenId);

  if (!selectedScreen) return;

  selectedScreen.classList.add("active");

  const activeButton = document.querySelector(
    `.nav-item[data-screen="${screenId}"]`
  );

  if (activeButton) {
    activeButton.classList.add("active");
  }

  const titles = {
    homeScreen: "Dashboard",
    creatorScreen: "Creator Studio",
    productScreen: "Product Studio",
    videoScreen: "Video Studio",
    exportScreen: "Export Studio"
  };

  const heading = document.querySelector(".topbar h1");

  if (heading) {
    heading.textContent = titles[screenId] || "STUDIOBRUH";
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

navItems.forEach(button => {
  button.addEventListener("click", () => {
    showScreen(button.dataset.screen);
  });
});

navigationButtons.forEach(button => {
  button.addEventListener("click", () => {
    showScreen(button.dataset.go);
  });
});

// CREATOR STUDIO FUNCTIONALITY

const creatorName = document.getElementById("creatorName");
const creatorDescription = document.getElementById("creatorDescription");
const creatorPersonality = document.getElementById("creatorPersonality");
const creatorVoice = document.getElementById("creatorVoice");
const creatorAccent = document.getElementById("creatorAccent");
const creatorReference = document.getElementById("creatorReference");

const saveCreatorButton = document.getElementById("saveCreator");

const previewCreatorName = document.getElementById("previewCreatorName");
const previewCreatorDescription = document.getElementById("previewCreatorDescription");
const previewPersonality = document.getElementById("previewPersonality");
const previewVoice = document.getElementById("previewVoice");
const previewAccent = document.getElementById("previewAccent");
const creatorImagePreview = document.getElementById("creatorImagePreview");
const creatorStatus = document.getElementById("creatorStatus");

// Update preview when an image is selected
creatorReference.addEventListener("change", function () {
  const file = this.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please select an image file.");
    return;
  }

  const reader = new FileReader();

  reader.onload = function (event) {
    creatorImagePreview.innerHTML = "";

    const image = document.createElement("img");
    image.src = event.target.result;
    image.alt = "Creator reference image";

    creatorImagePreview.appendChild(image);
  };

  reader.readAsDataURL(file);
});

// Save creator profile and update preview
saveCreatorButton.addEventListener("click", function () {
  const name = creatorName.value.trim();

  if (!name) {
    alert("Please enter your creator's name.");
    creatorName.focus();
    return;
  }

  previewCreatorName.textContent = name;

  previewCreatorDescription.textContent =
    creatorDescription.value.trim() || "No description added yet.";

  previewPersonality.textContent =
    creatorPersonality.value || "Not selected";

  previewVoice.textContent =
    creatorVoice.value || "Not selected";

  previewAccent.textContent =
    creatorAccent.value || "Not selected";

  const creatorProfile = {
    name: name,
    description: creatorDescription.value.trim(),
    personality: creatorPersonality.value,
    speakingStyle: creatorVoice.value,
    accent: creatorAccent.value
  };

  try {
    localStorage.setItem(
      "studiobruhCreatorProfile",
      JSON.stringify(creatorProfile)
    );

    creatorStatus.textContent = "PROFILE SAVED ✓";

    alert("Your creator profile has been saved!");
  } catch (error) {
    creatorStatus.textContent = "PREVIEW UPDATED";
    alert("Preview updated, but saving is unavailable in this browser.");
  }
});

// LOAD PREVIOUSLY SAVED CREATOR PROFILE

function loadCreatorProfile() {
  try {
    const savedProfile = localStorage.getItem("studiobruhCreatorProfile");

    if (!savedProfile) return;

    const profile = JSON.parse(savedProfile);

    creatorName.value = profile.name || "";
    creatorDescription.value = profile.description || "";
    creatorPersonality.value = profile.personality || "";
    creatorVoice.value = profile.speakingStyle || "";
    creatorAccent.value = profile.accent || "";

    previewCreatorName.textContent = profile.name || "Your Creator";
    previewCreatorDescription.textContent =
      profile.description || "No description added yet.";

    previewPersonality.textContent = profile.personality || "Not selected";
    previewVoice.textContent = profile.speakingStyle || "Not selected";
    previewAccent.textContent = profile.accent || "Not selected";

    creatorStatus.textContent = "PROFILE LOADED ✓";
  } catch (error) {
    console.error("Could not load creator profile:", error);
  }
}

loadCreatorProfile();

console.log("STUDIOBRUH loaded successfully!");
