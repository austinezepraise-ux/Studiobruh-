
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
  creatorScreen: "AI Presenter",
  productScreen: "AI Ad Creator",
  videoScreen: "AI Scene Creator",
  exportScreen: "AI Video Editor"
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

const creatorLibraryList = document.getElementById("creatorLibraryList");
const newCreator = document.getElementById("newCreator");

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


// CREATOR LIBRARY SYSTEM

let editingCreatorId = null;

// Get all saved creators
function getSavedCreators() {
  try {
    let creators = JSON.parse(
      localStorage.getItem("studiobruhCreators")
    );

    if (!Array.isArray(creators)) {
      creators = [];

      // Migrate the previously saved single creator
      const oldCreator = localStorage.getItem(
        "studiobruhCreatorProfile"
      );

      if (oldCreator) {
        const profile = JSON.parse(oldCreator);

        if (profile && profile.name) {
          profile.id = "creator-" + Date.now();
          creators.push(profile);

          localStorage.setItem(
            "studiobruhCreators",
            JSON.stringify(creators)
          );
        }
      }
    }

    return creators;

  } catch (error) {
    console.error("Could not load creators:", error);
    return [];
  }
}

// Display all saved creators
function renderCreatorLibrary() {
  const creators = getSavedCreators();

  creatorLibraryList.innerHTML = "";

  if (creators.length === 0) {
    creatorLibraryList.innerHTML =
      '<p class="library-empty">No saved creators yet.</p>';
    return;
  }

  creators.forEach(function (creator) {
    const card = document.createElement("div");
    card.className = "library-card";

    const name = document.createElement("h4");
    name.textContent = creator.name;

    const personality = document.createElement("p");
    personality.textContent =
      creator.personality || "Personality not specified";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "primary-button";
    editButton.textContent = "OPEN CREATOR";

    editButton.addEventListener("click", function () {
      editingCreatorId = creator.id;

      creatorName.value = creator.name || "";
      creatorDescription.value = creator.description || "";
      creatorPersonality.value = creator.personality || "";
      creatorVoice.value = creator.speakingStyle || "";
      creatorAccent.value = creator.accent || "";
creatorImagePreview.innerHTML = "";

if (creator.image) {
  const image = document.createElement("img");
  image.src = creator.image;
  image.alt = "Creator reference image";

  creatorImagePreview.appendChild(image);
} else {
  creatorImagePreview.innerHTML =
    "<span>✦</span><p>Your creator image will appear here.</p>";
}
      previewCreatorName.textContent =
        creator.name || "Your Creator";

      previewCreatorDescription.textContent =
        creator.description || "No description added yet.";

      previewPersonality.textContent =
        creator.personality || "Not selected";

      previewVoice.textContent =
        creator.speakingStyle || "Not selected";

      previewAccent.textContent =
        creator.accent || "Not selected";

      creatorStatus.textContent = "EDITING CREATOR";
    });

    card.appendChild(name);
    card.appendChild(personality);
    card.appendChild(editButton);

    creatorLibraryList.appendChild(card);
  });
}

// Save a creator without overwriting other creators
saveCreatorButton.addEventListener("click", function () {
  const name = creatorName.value.trim();

  if (!name) {
    alert("Please enter your creator's name.");
    creatorName.focus();
    return;
  }

  const creators = getSavedCreators();

  const creatorProfile = {
  id: editingCreatorId || "creator-" + Date.now(),
  name: name,
  description: creatorDescription.value.trim(),
  personality: creatorPersonality.value,
  speakingStyle: creatorVoice.value,
  accent: creatorAccent.value,
  image: creatorImagePreview.querySelector("img")?.src || ""
};

  const existingIndex = creators.findIndex(
    creator => creator.id === creatorProfile.id
  );

  if (existingIndex >= 0) {
    creators[existingIndex] = creatorProfile;
  } else {
    creators.push(creatorProfile);
  }

  try {
    localStorage.setItem(
      "studiobruhCreators",
      JSON.stringify(creators)
    );

    previewCreatorName.textContent = name;

    previewCreatorDescription.textContent =
      creatorProfile.description || "No description added yet.";

    previewPersonality.textContent =
      creatorProfile.personality || "Not selected";

    previewVoice.textContent =
      creatorProfile.speakingStyle || "Not selected";

    previewAccent.textContent =
      creatorProfile.accent || "Not selected";

    creatorStatus.textContent = "PROFILE SAVED ✓";

    editingCreatorId = creatorProfile.id;

    renderCreatorLibrary();
loadVideoOptions();
    alert("Creator saved successfully!");

  } catch (error) {
    console.error("Could not save creator:", error);
    alert("Could not save creator. Please try again.");
  }
});

// Create a fresh creator
newCreator.addEventListener("click", function () {
  editingCreatorId = null;

  creatorName.value = "";
  creatorDescription.value = "";
  creatorPersonality.value = "";
  creatorVoice.value = "";
  creatorAccent.value = "";
  creatorReference.value = "";

  creatorImagePreview.innerHTML =
    "<span>✦</span><p>Your creator image will appear here.</p>";

  previewCreatorName.textContent = "Your Creator";
  previewCreatorDescription.textContent =
    "Your creator's description will appear here.";

  previewPersonality.textContent = "Not selected";
  previewVoice.textContent = "Not selected";
  previewAccent.textContent = "Not selected";

  creatorStatus.textContent = "NEW CREATOR";

  creatorName.focus();
});

// Restore the creator library
renderCreatorLibrary();


// PRODUCT STUDIO FUNCTIONALITY

const productName = document.getElementById("productName");
const productBrand = document.getElementById("productBrand");
const productCategory = document.getElementById("productCategory");
const productDescription = document.getElementById("productDescription");
const productBenefits = document.getElementById("productBenefits");
const promotionStyle = document.getElementById("promotionStyle");
const productImage = document.getElementById("productImage");

const saveProductButton = document.getElementById("saveProduct");

const previewProductName = document.getElementById("previewProductName");
const previewProductBrand = document.getElementById("previewProductBrand");
const previewProductCategory = document.getElementById("previewProductCategory");
const previewProductDescription = document.getElementById("previewProductDescription");
const previewProductBenefits = document.getElementById("previewProductBenefits");
const previewPromotionStyle = document.getElementById("previewPromotionStyle");
const productImagePreview = document.getElementById("productImagePreview");
const productStatus = document.getElementById("productStatus");

const productLibraryList = document.getElementById("productLibraryList");
const newProduct = document.getElementById("newProduct");

// Preview uploaded product image
productImage.addEventListener("change", function () {
  const file = this.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please select a valid image.");
    return;
  }

  const reader = new FileReader();

  reader.onload = function (event) {
    productImagePreview.innerHTML = "";

    const image = document.createElement("img");
    image.src = event.target.result;
    image.alt = "Product preview";

    productImagePreview.appendChild(image);
  };

  reader.readAsDataURL(file);
});


// PRODUCT LIBRARY SYSTEM

let editingProductId = null;

// Get all saved products
function getSavedProducts() {
  try {
    let products = JSON.parse(
      localStorage.getItem("studiobruhProducts")
    );

    if (!Array.isArray(products)) {
      products = [];

      // Migrate the previously saved product
      const oldProduct = localStorage.getItem(
        "studiobruhProductProfile"
      );

      if (oldProduct) {
        const profile = JSON.parse(oldProduct);

        if (profile && profile.name) {
          profile.id = "product-" + Date.now();
          products.push(profile);

          localStorage.setItem(
            "studiobruhProducts",
            JSON.stringify(products)
          );
        }
      }
    }

    return products;

  } catch (error) {
    console.error("Could not load products:", error);
    return [];
  }
}

// Display saved products
function renderProductLibrary() {
  const products = getSavedProducts();

  productLibraryList.innerHTML = "";

  if (products.length === 0) {
    productLibraryList.innerHTML =
      '<p class="library-empty">No saved products yet.</p>';
    return;
  }

  products.forEach(function (product) {
    const card = document.createElement("div");
    card.className = "library-card";

    const name = document.createElement("h4");
    name.textContent = product.name;

    const brand = document.createElement("p");
    brand.textContent = product.brand || "No brand specified";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "primary-button";
    editButton.textContent = "OPEN PRODUCT";

    editButton.addEventListener("click", function () {
      editingProductId = product.id;

      productName.value = product.name || "";
      productBrand.value = product.brand || "";
      productCategory.value = product.category || "";
      productDescription.value = product.description || "";
      productBenefits.value = product.benefits || "";
      promotionStyle.value = product.promotion || "";
productImagePreview.innerHTML = "";

if (product.image) {
  const image = document.createElement("img");
  image.src = product.image;
  image.alt = "Product preview";

  productImagePreview.appendChild(image);
} else {
  productImagePreview.innerHTML =
    "<span>▣</span><p>Your product image will appear here.</p>";
}
      previewProductName.textContent = product.name || "Your Product";
      previewProductBrand.textContent = product.brand || "No brand added";
      previewProductCategory.textContent = product.category || "Not selected";
      previewProductDescription.textContent =
        product.description || "No description added yet.";
      previewProductBenefits.textContent =
        product.benefits || "No selling points added yet.";
      previewPromotionStyle.textContent =
        product.promotion || "Not selected";

      productStatus.textContent = "EDITING PRODUCT";
    });

    card.appendChild(name);
    card.appendChild(brand);
    card.appendChild(editButton);

    productLibraryList.appendChild(card);
  });
}

// Save product without overwriting other products
saveProductButton.addEventListener("click", function () {
  const name = productName.value.trim();

  if (!name) {
    alert("Please enter the product name.");
    productName.focus();
    return;
  }

  const products = getSavedProducts();

  const productProfile = {
  id: editingProductId || "product-" + Date.now(),
  name: name,
  brand: productBrand.value.trim(),
  category: productCategory.value,
  description: productDescription.value.trim(),
  benefits: productBenefits.value.trim(),
  promotion: promotionStyle.value,
  image: productImagePreview.querySelector("img")?.src || ""
};
  const existingIndex = products.findIndex(
    product => product.id === productProfile.id
  );

  if (existingIndex >= 0) {
    products[existingIndex] = productProfile;
  } else {
    products.push(productProfile);
  }

  try {
    localStorage.setItem(
      "studiobruhProducts",
      JSON.stringify(products)
    );

    // Keep the current product available to older Video Studio code
    localStorage.setItem(
      "studiobruhProductProfile",
      JSON.stringify(productProfile)
    );

    previewProductName.textContent = name;
    previewProductBrand.textContent =
      productProfile.brand || "No brand added";
    previewProductCategory.textContent =
      productProfile.category || "Not selected";
    previewProductDescription.textContent =
      productProfile.description || "No description added yet.";
    previewProductBenefits.textContent =
      productProfile.benefits || "No selling points added yet.";
    previewPromotionStyle.textContent =
      productProfile.promotion || "Not selected";

    editingProductId = productProfile.id;

    productStatus.textContent = "CAMPAIGN SAVED ✓";

    renderProductLibrary();
loadVideoOptions();

    alert("Product campaign saved successfully!");

  } catch (error) {
    console.error("Could not save product:", error);
    alert("Could not save the product. Please try again.");
  }
});

// Create a new product
newProduct.addEventListener("click", function () {
  editingProductId = null;

  productName.value = "";
  productBrand.value = "";
  productCategory.value = "";
  productDescription.value = "";
  productBenefits.value = "";
  promotionStyle.value = "";
  productImage.value = "";

  productImagePreview.innerHTML =
    "<span>▣</span><p>Your product image will appear here.</p>";

  previewProductName.textContent = "Your Product";
  previewProductBrand.textContent = "Brand name will appear here.";
  previewProductCategory.textContent = "Not selected";
  previewProductDescription.textContent = "No description added yet.";
  previewProductBenefits.textContent = "No selling points added yet.";
  previewPromotionStyle.textContent = "Not selected";

  productStatus.textContent = "NEW PRODUCT";

  productName.focus();
});

// Restore product library
renderProductLibrary();


    
// VIDEO STUDIO FUNCTIONALITY

const videoCreator = document.getElementById("videoCreator");
const videoProduct = document.getElementById("videoProduct");
const videoFormat = document.getElementById("videoFormat");
const videoDuration = document.getElementById("videoDuration");
const videoConcept = document.getElementById("videoConcept");
const videoTone = document.getElementById("videoTone");
const videoScript = document.getElementById("videoScript");

const prepareVideoButton = document.getElementById("prepareVideo");
const sceneTitle = document.getElementById("sceneTitle");
console.log("Scene Builder elements:", {
  sceneTitle,
  sceneDescription,
  sceneDuration,
  addSceneButton,
  sceneList
});
const sceneDescription = document.getElementById("sceneDescription");
const sceneDuration = document.getElementById("sceneDuration");
const addSceneButton = document.getElementById("addScene");
const sceneList = document.getElementById("sceneList");

let videoScenes = [];
const previewVideoTitle = document.getElementById("previewVideoTitle");
const previewVideoCreator = document.getElementById("previewVideoCreator");
const previewVideoProduct = document.getElementById("previewVideoProduct");
const previewVideoFormat = document.getElementById("previewVideoFormat");
const previewVideoDuration = document.getElementById("previewVideoDuration");
const previewVideoTone = document.getElementById("previewVideoTone");
const videoStatus = document.getElementById("videoStatus");


// LOAD ALL SAVED CREATORS AND PRODUCTS

let savedCreator = null;
let savedProduct = null;

function loadVideoOptions() {
  try {
    const creators = getSavedCreators();
    const products = getSavedProducts();

    // Load creator options
    videoCreator.innerHTML = "";

    const creatorPlaceholder = document.createElement("option");
    creatorPlaceholder.value = "";
    creatorPlaceholder.textContent = "Choose a saved creator";
    videoCreator.appendChild(creatorPlaceholder);

    creators.forEach(function (creator) {
      const option = document.createElement("option");
      option.value = creator.id;
      option.textContent = creator.name;
      videoCreator.appendChild(option);
    });

    // Load product options
    videoProduct.innerHTML = "";

    const productPlaceholder = document.createElement("option");
    productPlaceholder.value = "";
    productPlaceholder.textContent = "Choose a saved product";
    videoProduct.appendChild(productPlaceholder);

    products.forEach(function (product) {
      const option = document.createElement("option");
      option.value = product.id;
      option.textContent = product.name;
      videoProduct.appendChild(option);
    });

    savedCreator = null;
    savedProduct = null;

  } catch (error) {
    console.error("Could not load video options:", error);
  }
}

// Update selected creator
videoCreator.addEventListener("change", function () {
  const creators = getSavedCreators();

  savedCreator = creators.find(
    creator => String(creator.id) === this.value
  ) || null;
});

// Update selected product
videoProduct.addEventListener("change", function () {
  const products = getSavedProducts();

  savedProduct = products.find(
    product => String(product.id) === this.value
  ) || null;
});

loadVideoOptions();

// SCENE BUILDER
alert("Scene Builder JavaScript is running!");
addSceneButton.addEventListener("click", function () {
  const title = sceneTitle.value.trim();
  const description = sceneDescription.value.trim();
  const duration = sceneDuration.value;

  if (!title || !description) {
    alert("Please enter a scene title and description.");
    return;
  }

  videoScenes.push({
    title: title,
    description: description,
    duration: duration
  });

  sceneList.innerHTML = "";

  videoScenes.forEach(function (scene, index) {
    const sceneCard = document.createElement("div");
    sceneCard.className = "scene-card";

    const heading = document.createElement("h4");
    heading.textContent = "SCENE " + (index + 1) + " — " + scene.title;

    const details = document.createElement("p");
    details.textContent = scene.description + " (" + scene.duration + ")";

    sceneCard.appendChild(heading);
    sceneCard.appendChild(details);
    sceneList.appendChild(sceneCard);
  });

  sceneTitle.value = "";
  sceneDescription.value = "";
});

// PREPARE VIDEO SCRIPT

prepareVideoButton.addEventListener("click", function () {

  if (!savedCreator || !savedCreator.name) {
    alert("Please save a creator profile in Creator Studio first.");
    return;
  }

  if (!savedProduct || !savedProduct.name) {
    alert("Please save a product campaign in Product Studio first.");
    return;
  }

  const concept = videoConcept.value.trim();

  if (!concept) {
    alert("Please describe the video concept first.");
    videoConcept.focus();
    return;
  }

  const creatorName = savedCreator.name;
  const productName = savedProduct.name;
  const brandName = savedProduct.brand || "";
const promotion = savedProduct.promotion || "Product introduction";
const accent = savedCreator.accent || "Neutral English";
  const description =
    savedProduct.description || "No product description provided.";

  const sellingPoints =
    savedProduct.benefits || "No selling points provided.";

  const personality =
    savedCreator.personality || "Natural and friendly";

  const speakingStyle =
    savedCreator.speakingStyle || "Conversational";

  const tone = videoTone.value;
const openingLine =
  personality.toLowerCase().includes("energetic")
    ? "Hey! I'm excited to show you this!"
    : personality.toLowerCase().includes("professional")
    ? "Today, I'd like to introduce you to something worth exploring."
    : personality.toLowerCase().includes("calm")
    ? "Let me take a moment to show you something interesting."
    : "Okay, let me show you something interesting!";

const closingLine =
  personality.toLowerCase().includes("energetic")
    ? "Don't miss out! Go check it out today!"
    : personality.toLowerCase().includes("professional")
    ? "Explore the product details to learn more."
    : personality.toLowerCase().includes("calm")
    ? "Feel free to take a closer look whenever you're ready."
    : "If this sounds interesting to you, check out the product details!";
  const script = `VIDEO SCRIPT DRAFT

VIDEO CONCEPT
${concept}

CREATOR
${creatorName}

PERSONALITY
${personality}

SPEAKING STYLE
${speakingStyle}
ACCENT
${accent}
PRODUCT
${productName}

BRAND
${brandName || "Not specified"}

SCENE 1 — THE HOOK
${creatorName} opens with an engaging introduction that captures the viewer's attention.

Suggested opening:
${openingLine}
PROMOTION STYLE
${promotion}

SCENE 2 — PRODUCT INTRODUCTION
${creatorName} introduces ${productName} using a ${promotion.toLowerCase()} approach.

Product description:
${description}

SCENE 3 — KEY SELLING POINTS
The creator presents the following product information in a clear, natural way:

${sellingPoints}

SCENE 4 — CALL TO ACTION
The creator invites viewers to learn more about the product.

Suggested line:
${closingLine}
VIDEO SETTINGS
Format: ${videoFormat.value}
Duration: ${videoDuration.value}
Mood: ${tone}
Accent: ${accent}
IMPORTANT:
Review all product statements before publishing. Only use claims that are accurate and supported by reliable product information.

This is a script draft, not a generated video.`;

  videoScript.value = script;

  previewVideoTitle.textContent = productName + " Video";
  previewVideoCreator.textContent = creatorName;
  previewVideoProduct.textContent = productName;
  previewVideoFormat.textContent = videoFormat.value;
  previewVideoDuration.textContent = videoDuration.value;
  previewVideoTone.textContent = tone;

  const videoProject = {
    creator: creatorName,
    product: productName,
    format: videoFormat.value,
    duration: videoDuration.value,
    concept: concept,
    tone: tone,
    script: script
  };

  try {
    localStorage.setItem(
      "studiobruhVideoProject",
      JSON.stringify(videoProject)
    );

    videoStatus.textContent = "SCRIPT PREPARED ✓";
    alert("Your video script draft is ready!");
  } catch (error) {
    videoStatus.textContent = "SCRIPT PREPARED";
    alert("Your script is ready, but saving is unavailable.");
  }

});

// RESTORE PREVIOUS VIDEO PROJECT

function loadVideoProject() {
  try {
    const savedVideo = localStorage.getItem("studiobruhVideoProject");

    if (!savedVideo) return;

    const project = JSON.parse(savedVideo);

    videoConcept.value = project.concept || "";
    videoScript.value = project.script || "";

    previewVideoTitle.textContent =
      project.product ? project.product + " Video" : "Your Video Project";

    previewVideoCreator.textContent = project.creator || "Not selected";
    previewVideoProduct.textContent = project.product || "Not selected";
    previewVideoFormat.textContent = project.format || "Not selected";
    previewVideoDuration.textContent = project.duration || "Not selected";
    previewVideoTone.textContent = project.tone || "Not selected";

    if (project.format) videoFormat.value = project.format;
    if (project.duration) videoDuration.value = project.duration;
    if (project.tone) videoTone.value = project.tone;

    videoStatus.textContent = "PROJECT RESTORED ✓";

  } catch (error) {
    console.error("Could not restore video project:", error);
  }
}

loadVideoProject();
alert("STUDIOBRUH JavaScript loaded!");
console.log("STUDIOBRUH loaded successfully!");
