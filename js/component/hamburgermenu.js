/**
 * ハンバーガーメニュー
 */
export const initializeHamburgerMenu = () => {
  const menu = document.querySelector(".js-header-menu");
  const openButton = document.querySelector(".js-header-menu-open-button");
  const openButtonFixed = document.querySelector(
    ".js-header-menu-open-button-fixed"
  );
  const closeButton = document.querySelector(".js-header-menu-close-button");

  if (!menu || !closeButton || (!openButton && !openButtonFixed)) return;

  const BREAKPOINT = 768;
  let scrollPosition = 0;

  /**
   * スクロール位置を保存して固定する
   */
  const lockScroll = () => {
    scrollPosition = window.scrollY || window.pageYOffset;
    const root = document.documentElement;

    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    root.style.position = "fixed";
    root.style.top = `-${scrollPosition}px`;
    root.style.width = "100%";
  };

  /**
   * スクロール位置を復元する
   */
  const unlockScroll = () => {
    const root = document.documentElement;

    root.style.overflow = "";
    document.body.style.overflow = "";
    root.style.position = "";
    root.style.top = "";
    root.style.width = "";

    window.scrollTo(0, scrollPosition);
  };

  /**
   * メニューを開くアニメーション
   */
  const openAnimation = () => {
    // モーダルを開く
    // （CSSでopacity: 0、transition: opacity 0.3s ease-in-outが設定されている）
    menu.showModal();
    menu.style.opacity = "1";
  };

  /**
   * メニューを閉じるアニメーション
   */
  const closeAnimation = () => {
    return new Promise((resolve) => {
      menu.style.opacity = "0";
      // transitionendイベントが発生するまでPromiseを待機し、アニメーション完了時にresolveを呼び出す
      menu.addEventListener("transitionend", resolve, { once: true });
    });
  };

  /**
   * メニューを開く
   */
  const openMenu = () => {
    lockScroll();
    openAnimation();
  };

  /**
   * メニューを閉じる
   */
  const closeMenu = async () => {
    if (!menu.open) return;

    await closeAnimation();
    menu.close();
    // 閉じた後にスタイルをリセット（次の開くアニメーションのために）
    menu.style.opacity = "";
    unlockScroll();
  };

  /**
   * 画面幅に応じてメニューを閉じる
   */
  const handleResize = () => {
    if (window.innerWidth >= BREAKPOINT && menu.open) {
      closeMenu();
    }
  };

  /**
   * エスケープキーでメニューを閉じる
   */
  const handleKeyDown = (event) => {
    if (event.key === "Escape" && menu.open) {
      event.preventDefault();
      closeMenu();
    }
  };

  // イベントリスナーの登録
  if (openButton) {
    openButton.addEventListener("click", openMenu);
  }
  if (openButtonFixed) {
    openButtonFixed.addEventListener("click", openMenu);
  }
  closeButton.addEventListener("click", closeMenu);
  window.addEventListener("resize", handleResize);
  document.addEventListener("keydown", handleKeyDown);
};
