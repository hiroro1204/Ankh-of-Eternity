/**
 * スクロールに応じてヘッダーにis-fixedクラスを追加/削除する
 * Intersection Observerを使用してKVセクションの表示状態を監視
 */
export const initializeScrollHeader = () => {
  const header = document.querySelector(".js-header");
  const kv = document.querySelector(".js-kv");
  const openButtonFixed = document.querySelector(
    ".js-header-menu-open-button-fixed"
  );

  if (!header || !kv) return;

  // KVセクションの位置情報を取得（初期状態の判定に使用）
  const kvRect = kv.getBoundingClientRect();

  // ヘッダーの初期opacity設定
  // KVセクションがビューポート内にある場合のみopacity: 0に設定
  // 注意: kv-animation.jsでビューポート外の場合はopacity: 1が設定されている
  const isInViewport = kvRect.top < window.innerHeight && kvRect.bottom > 0;
  if (isInViewport) {
    gsap.set(header, { opacity: 0 });
  }

  /**
   * is-fixedクラスをフェードアウト付きで削除する
   * 固定時メニューボタンがある場合は、フェードアウトアニメーション後にクラスを削除
   */
  const removeFixedClassWithFade = () => {
    if (openButtonFixed) {
      // ボタンをフェードアウト
      openButtonFixed.style.opacity = "0";
      // transition完了後にis-fixedクラスを削除
      const handleTransitionEnd = (e) => {
        if (e.propertyName === "opacity" && e.target === openButtonFixed) {
          header.classList.remove("is-fixed");
          openButtonFixed.style.opacity = "";
          openButtonFixed.removeEventListener(
            "transitionend",
            handleTransitionEnd
          );
        }
      };
      openButtonFixed.addEventListener("transitionend", handleTransitionEnd, {
        once: true,
      });
    } else {
      // ボタンがない場合は即座にクラスを削除
      header.classList.remove("is-fixed");
    }
  };

  /**
   * Intersection Observerのコールバック関数
   * KVセクションの表示状態に応じてis-fixedクラスを追加/削除
   */
  const handleIntersection = (entries) => {
    const entry = entries[0];

    if (!entry.isIntersecting) {
      // KVセクションがビューポートから完全に出た → ヘッダーを固定表示
      header.classList.add("is-fixed");
    } else {
      // KVセクションがビューポート内に戻った → 固定を解除
      if (header.classList.contains("is-fixed")) {
        removeFixedClassWithFade();
      }
    }
  };

  // Intersection Observerを作成
  const observer = new IntersectionObserver(handleIntersection, {
    root: null,
    rootMargin: "0px",
    threshold: 0,
  });

  // 初期状態の確認
  // ページ読み込み時にKVセクションが既に画面外にある場合は、即座にis-fixedクラスを追加
  if (kvRect.bottom <= 0) {
    header.classList.add("is-fixed");
  }

  // KVセクションの監視を開始
  observer.observe(kv);
};
