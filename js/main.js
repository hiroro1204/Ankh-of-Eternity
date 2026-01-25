// Component imports
import { initializeHamburgerMenu } from "./component/hamburgermenu.js";
import { initializeKvAnimation } from "./component/kv-animation.js";
import { initializeScrollHeader } from "./component/scroll-header.js";

// Utility imports
import { switchViewport } from "./utility/switch-viewport.js";

// 全てのコンポーネントを初期化
initializeHamburgerMenu();
initializeKvAnimation();
initializeScrollHeader();

// 画面の幅に応じてビューポートの設定を切り替え
switchViewport();
window.addEventListener("resize", switchViewport);
