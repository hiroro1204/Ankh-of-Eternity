/**
 * KVセクションのアニメーションを初期化
 * ビューポート内にある場合のみ、フェードインとオーバーレイの円形マスクアニメーションを実行
 */
export const initializeKvAnimation = () => {
  // アニメーション定数
  const opacity = {
    hidden: 0,
    visible: 1,
  };
  const yTranslate = {
    initial: 15,
    final: 0,
  };
  const overlayRadius = {
    initial: "0vmax",
    final: "120vmax",
  };
  const duration = {
    copyFadeIn: 0.8,
    overlayExpand: 2.5,
    headerFadeIn: 0.3,
  };
  const timelineOffset = {
    overlayStart: 0.5,
    headerStart: 0.8,
  };

  const kv = document.querySelector(".js-kv");
  const kvOverlay = document.querySelector(".js-kv-overlay");
  const kvCopy = document.querySelector(".top-kv-copy");
  const header = document.querySelector(".js-header");
  const scrolldown = document.querySelector(".js-kv-scrolldown");
  const topInformation = document.querySelector(".js-top-information");

  if (!kv || !kvOverlay || !kvCopy || !header) return;

  // レイアウト確定後にビューポート判定を実行
  // 理由: フッター最下部でリロードした場合、スクロール位置復元前に判定すると誤判定される可能性がある
  requestAnimationFrame(() => {
    // KVセクションがビューポート内にあるか判定
    const kvRect = kv.getBoundingClientRect();
    const isInViewport = kvRect.top < window.innerHeight && kvRect.bottom > 0;

    // ビューポート外の場合はアニメーションをスキップし、初期表示状態を設定
    if (!isInViewport) {
      gsap.set(kvCopy, { opacity: opacity.visible, y: yTranslate.final });
      gsap.set(kvOverlay, { display: "none" });
      gsap.set(header, { opacity: opacity.visible, y: yTranslate.final });
      if (scrolldown) gsap.set(scrolldown, { opacity: opacity.visible });
      if (topInformation)
        gsap.set(topInformation, { opacity: opacity.visible });
      return;
    }

    // アニメーション前の初期状態を設定
    gsap.set(kvCopy, {
      opacity: opacity.hidden,
      y: yTranslate.initial,
    });
    gsap.set(kvOverlay, { "--r": overlayRadius.initial });
    gsap.set(header, {
      opacity: opacity.hidden,
      y: yTranslate.initial,
    });
    if (scrolldown) gsap.set(scrolldown, { opacity: opacity.hidden });
    if (topInformation) gsap.set(topInformation, { opacity: opacity.hidden });

    // アニメーションタイムラインを作成
    const tl = gsap.timeline();

    // 1. KVコピーをフェードイン
    tl.to(kvCopy, {
      opacity: opacity.visible,
      y: yTranslate.final,
      duration: duration.copyFadeIn,
      ease: "power2.out",
    })
      // 2. オーバーレイの円形マスクを拡大
      .to(
        kvOverlay,
        {
          "--r": overlayRadius.final,
          duration: duration.overlayExpand,
          ease: "power2.inOut",
        },
        `-=${timelineOffset.overlayStart}`
      )
      // 3. ヘッダー・スクロールダウン・情報セクションをフェードイン
      .to(
        [header, scrolldown, topInformation],
        {
          opacity: opacity.visible,
          y: yTranslate.final,
          duration: duration.headerFadeIn,
          ease: "power2.out",
        },
        `-=${timelineOffset.headerStart}`
      )
      // 4. アニメーション完了後、オーバーレイを非表示
      .set(kvOverlay, { display: "none" });
  });
};
