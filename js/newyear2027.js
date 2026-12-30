(() => {
  "use strict";
  // 先着10名に達したら true に変更し、同じファイルを再アップロードしてください。
  const campaignClosed = false;
  // 2027年1月7日23:59:59（日本時間）まで。公開日から受付。
  const active = !campaignClosed && Date.now() < Date.parse("2027-01-08T00:00:00+09:00");
  if (!active) return;
  document.querySelectorAll("[data-newyear-show]").forEach(el => {el.hidden = false;});
  document.querySelectorAll("[data-newyear-text]").forEach(el => {el.textContent = el.dataset.newyearText;});
  document.querySelectorAll("[data-newyear-plan]").forEach(el => {
    const plan = el.dataset.newyearPlan;
    const subject = "【2027年お年玉鑑定】" + plan;
    const body = "Sono 様\n\n2027年お年玉鑑定を希望します。\n希望プラン：" + plan + "\nお名前（ニックネーム可）：\nご相談テーマ（任意）：\n\n※先着枠の確認と受付・お支払いのご案内をお願いします。霊眞の購入優待券付きの新春鑑定を希望します。";
    el.href = "mailto:ichi330ko@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  });
})();
