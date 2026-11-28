javascript:(() => {
  const APP_URL = "https://github.com/recakir35/araba.git/";

  function extractModelFromPage() {
    // ACV ilan detayındaki "2023 Volkswagen Jetta" başlığını bulmaya çalışır
    const candidates = Array.from(document.querySelectorAll("h1, h2, h3, div, span"));
    const yearMakeModelRegex = /^(19\d{2}|20\d{2})\s+([A-Za-z0-9\-]+)\s+(.+)$/;

    for (const el of candidates) {
      if (el.children.length > 0) continue;
      const txt = (el.textContent || "").trim().replace(/\s+/g, " ");
      const match = txt.match(yearMakeModelRegex);
      if (match && txt.length < 80) {
        const fullTitle = txt;
        const rest = match[3].trim();
        // Model kısmını al (örn: "Jetta" veya "Grand Cherokee" -> ilk 1-2 kelime; gerekirse formdan düzenlenir)
        const parts = rest.split(" ");
        const twoWordModels = ["grand cherokee", "range rover", "land cruiser", "model 3", "model y", "model s", "model x", "f-150", "f-250", "f-350"];
        const firstTwo = parts.slice(0, 2).join(" ");
        const model = twoWordModels.includes(firstTwo.toLowerCase()) ? firstTwo : parts[0];
        return { fullTitle, model };
      }
    }
    return { fullTitle: document.title, model: "" };
  }

  const existing = document.getElementById("acv-model-checker-modal");
  if (existing) existing.remove();

  const { fullTitle, model } = extractModelFromPage();

  const backdrop = document.createElement("div");
  backdrop.id = "acv-model-checker-modal";
  backdrop.style.cssText = `
    position: fixed; inset: 0; background: rgba(15, 23, 42, 0.65);
    z-index: 2147483647; display: flex; align-items: center; justify-content: center;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  `;

  const box = document.createElement("div");
  box.style.cssText = `
    width: 92%; max-width: 780px; height: 82vh; background: #0f172a;
    border: 1px solid #334155; border-radius: 14px; overflow: hidden;
    display: flex; flex-direction: column; box-shadow: 0 20px 50px rgba(0,0,0,0.5);
  `;

  const header = document.createElement("div");
  header.style.cssText = `
    display: flex; align-items: center; justify-content: space-between;
    padding: 10px 14px; background: #1e293b; color: #f8fafc; font-size: 13px;
    border-bottom: 1px solid #334155;
  `;
  header.innerHTML = `<span><b>Model Kontrol</b> — Algılanan: <code>${model || "Bulunamadı"}</code></span>`;

  const closeBtn = document.createElement("button");
  closeBtn.textContent = "✕ Kapat";
  closeBtn.style.cssText = `
    background: #ef4444; color: #fff; border: none; border-radius: 6px;
    padding: 5px 10px; cursor: pointer; font-weight: 600; font-size: 12px;
  `;
  closeBtn.onclick = () => backdrop.remove();

  header.appendChild(closeBtn);

  const iframe = document.createElement("iframe");
  const targetUrl = new URL(APP_URL);
  if (model) targetUrl.searchParams.set("model", model);
  if (fullTitle) targetUrl.searchParams.set("raw", fullTitle);
  iframe.src = targetUrl.toString();
  iframe.style.cssText = "width: 100%; height: 100%; border: none; background: #0f172a;";

  box.appendChild(header);
  box.appendChild(iframe);
  backdrop.appendChild(box);
  document.body.appendChild(backdrop);
})();