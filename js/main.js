// Component imports
import { initializeAccordion } from "./component/accordion.js";
import { initializeDropdownMenu } from "./component/dropdownmenu.js";
import { initializeHamburgerMenu } from "./component/hamburgermenu.js";
import { initializeKvAnimation } from "./component/kv-animation.js";
import { initializeModal } from "./component/modal.js";
import { initializeScrollHeader } from "./component/scroll-header.js";
import { initializeTabMenu } from "./component/tabmenu.js";

// Utility imports
import { switchViewport } from "./utility/switch-viewport.js";

// 全てのコンポーネントを初期化
initializeAccordion();
initializeDropdownMenu();
initializeHamburgerMenu();
initializeKvAnimation();
initializeModal();
initializeScrollHeader();
initializeTabMenu();

// 画面の幅に応じてビューポートの設定を切り替え
switchViewport();
window.addEventListener("resize", switchViewport);
