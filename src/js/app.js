import { topbar } from "./components/Topbar.js";
import { sidebar } from "./components/Sidebar.js";
import { topbarHamburgerMenu } from "./components/Topbar.js";
import { dashboard } from "../../pages/Dashboard.js";
import { projectUI } from "../../pages/Projects.js";
import { myTaskUi } from "../../pages/MyTasks.js";
import { activityUI } from "../../pages/Activity.js";
import { settingsUI } from "../../pages/Settings.js";
import { notFoundPage } from "../../pages/NotFound.js";


renderPageCondition();

window.addEventListener("popstate", () => {
  renderPageCondition();
});

topbar();
sidebar();
topbarHamburgerMenu();


function navigate() {
  const navLinksContainer = document.querySelectorAll(
    ".navLinksContainer li a",
  );
  navLinksContainer.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      history.pushState({}, "", link.getAttribute("href"));
      renderPageCondition();


    });
  });
}

navigate();

function renderPageCondition() {


  switch (location.hash) {
    case "#/dashboard":
      dashboard();
      break;
    case "#/projects":
      projectUI();
      break;
    case "#/my-tasks":
      myTaskUi();
      break;
    case "#/activity":
      activityUI();
      break;
    case "#/settings":
      settingsUI();
      break;
    default: notFoundPage()
      break;
  }
  topbar()
}

