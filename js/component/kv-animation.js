/**
 * KVセクションのアニメーションを初期化
 * ビューポート内にある場合のみ、フェードインとオーバーレイの円形マスクアニメーションを実行
 */
export const initializeKvAnimation = () => {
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
      gsap.set(kvCopy, { opacity: 1, y: 0 });
      gsap.set(kvOverlay, { display: "none" });
      gsap.set(header, { opacity: 1, y: 0 });
      if (scrolldown) gsap.set(scrolldown, { opacity: 1 });
      if (topInformation) gsap.set(topInformation, { opacity: 1 });
      return;
    }

    // アニメーション前の初期状態を設定
    gsap.set(kvCopy, { opacity: 0, y: 15 });
    gsap.set(kvOverlay, { "--r": "0vmax" }); // 円形マスクの半径を0（完全に黒）に設定
    gsap.set(header, { opacity: 0, y: 15 });
    if (scrolldown) gsap.set(scrolldown, { opacity: 0 });
    if (topInformation) gsap.set(topInformation, { opacity: 0 });

    // アニメーションタイムラインを作成
    const tl = gsap.timeline();

    // 1. KVコピーをフェードイン（0.8秒）
    tl.to(kvCopy, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power2.out",
    })
      // 2. オーバーレイの円形マスクを拡大（2.5秒、0.5秒前から開始）
      // 半径120vmaxで四隅まで抜ける状態になる
      .to(
        kvOverlay,
        {
          "--r": "120vmax",
          duration: 2.5,
          ease: "power2.inOut",
        },
        "-=0.5"
      )
      // 3. ヘッダー・スクロールダウン・情報セクションをフェードイン（0.3秒、0.8秒前から開始）
      .to(
        [header, scrolldown, topInformation],
        {
          opacity: 1,
          y: 0,
          duration: 0.3,
          ease: "power2.out",
        },
        "-=0.8"
      )
      // 4. アニメーション完了後、オーバーレイを非表示
      .set(kvOverlay, { display: "none" });
  });
};
