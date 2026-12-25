import { initProjects } from "./projects.js";
import { initSendConnectionData } from "./form.js";
import { initNavScroller } from "./navigationLinks.js";
import { initLoader } from "./loader.js";
import { initBtnScroller } from "./scrolTop.js";
import {
  initUI,
  learnMoreBtn,
  exploreProjects,
  startConnictions,
} from "./animation.js";
import { initChangeThems } from "./theme.js";
import { closeSideBar, settingsToggleBtn } from "./sidebar.js";
import { initSettings } from "./settings.js";

initLoader();
initProjects();
initSendConnectionData();
initNavScroller();
initBtnScroller();
initUI();
initChangeThems();
closeSideBar();
settingsToggleBtn();
initSettings();
learnMoreBtn();
exploreProjects();
startConnictions();
