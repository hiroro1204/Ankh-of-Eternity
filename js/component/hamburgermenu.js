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

  // 定数
  const breakpoint = 768;
  const opacity = {
    visible: "1",
    hidden: "0",
  };

  // スクロール位置を保存するための変数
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
   * @returns {Promise<void>} スクロール位置の復元が完了したら解決するPromise
   */
  const unlockScroll = () => {
    return new Promise((resolve) => {
      const root = document.documentElement;

      // position: fixedを解除
      root.style.overflow = "";
      document.body.style.overflow = "";
      root.style.position = "";
      root.style.top = "";
      root.style.width = "";

      // position: fixedを解除した後に、確実にスクロール位置を復元
      // 次のフレームで実行することで、ブラウザの自動調整を回避
      requestAnimationFrame(() => {
        window.scrollTo(0, scrollPosition);
        resolve();
      });
    });
  };

  /**
   * メニューを開くアニメーション
   */
  const openAnimation = () => {
    // モーダルを開く
    // （CSSでopacity: 0、transition: opacity 0.3s ease-in-outが設定されている）
    menu.showModal();
    menu.style.opacity = opacity.visible;
  };

  /**
   * メニューを閉じるアニメーション
   */
  const closeAnimation = () => {
    return new Promise((resolve) => {
      menu.style.opacity = opacity.hidden;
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
   * @param {Event|null} event - クリックイベント（リンククリック時はこのイベントからターゲット要素を取得）
   */
  const closeMenu = async (event = null) => {
    if (!menu.open) return;

    // リンククリックの場合、hrefからターゲット要素を取得
    let targetElement = null;
    if (event && event.currentTarget && event.currentTarget.tagName === "A") {
      const link = event.currentTarget;
      const href = link.getAttribute("href");

      // アンカーリンク（#で始まる）の場合
      if (href && href.startsWith("#") && href !== "#") {
        event.preventDefault();
        const targetId = href.substring(1);
        targetElement = document.getElementById(targetId);
      }
    }

    // ターゲット要素が指定されている場合、メニューを閉じる前に位置を計算
    let targetPosition = null;
    if (targetElement) {
      // メニューが開いている状態での相対位置を取得
      const rect = targetElement.getBoundingClientRect();
      // 現在のスクロール位置（scrollPosition）に、ビューポートからの相対位置を加算
      targetPosition = scrollPosition + rect.top;
    }

    await closeAnimation();
    menu.close();
    // 閉じた後にスタイルをリセット（次の開くアニメーションのために）
    menu.style.opacity = "";
    await unlockScroll();

    // ターゲット要素が指定されている場合は、復元後にその要素へスクロール
    if (targetElement) {
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  };

  /**
   * 画面幅に応じてメニューを閉じる
   */
  const handleResize = () => {
    if (window.innerWidth >= breakpoint && menu.open) {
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

  // メニュー内のリンクを取得
  const menuLinks = menu.querySelectorAll("a");

  // イベントリスナーの登録
  if (openButton) {
    openButton.addEventListener("click", openMenu);
  }
  if (openButtonFixed) {
    openButtonFixed.addEventListener("click", openMenu);
  }
  closeButton.addEventListener("click", closeMenu);
  menuLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
  window.addEventListener("resize", handleResize);
  document.addEventListener("keydown", handleKeyDown);
};
