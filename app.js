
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

console.log("STUDIOBRUH loaded successfully!");
