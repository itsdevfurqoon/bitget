const list = document.getElementById("steps");
const error = document.getElementById("error");

/* ---------- image or icon block ---------- */
function buildIcon(step) {
  const box = document.createElement("div");
  box.className = "media media-icon";
  const icon = document.createElement("i");
  icon.className = "fa-solid " + (step.icon || "fa-circle");
  box.appendChild(icon);
  return box;
}

function buildMedia(step) {
  if (!step.image) return buildIcon(step);

  const box = document.createElement("div");
  box.className = "media";

  const img = document.createElement("img");
  img.src = step.image;
  img.alt = step.name;
  img.loading = "lazy";
  // if the image file is missing, show the icon instead
  img.onerror = () => box.replaceWith(buildIcon(step));

  box.appendChild(img);
  return box;
}

/* ---------- copy to clipboard ---------- */
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    // fallback for older browsers
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    ta.remove();
    return ok;
  }
}

/* ---------- referral code box with copy button ---------- */
function buildCode(code) {
  const box = document.createElement("div");
  box.className = "code-box";

  const info = document.createElement("div");
  info.className = "code-info";

  const label = document.createElement("span");
  label.className = "code-label";
  label.textContent = "Referral code";

  const text = document.createElement("span");
  text.className = "code-text";
  text.textContent = code;

  info.append(label, text);

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "copy-btn";
  btn.innerHTML = '<i class="fa-regular fa-copy"></i><span>Copy</span>';

  btn.addEventListener("click", async () => {
    const ok = await copyText(code);
    const icon = btn.querySelector("i");
    const word = btn.querySelector("span");

    icon.className = ok ? "fa-solid fa-check" : "fa-solid fa-xmark";
    word.textContent = ok ? "Copied" : "Failed";
    btn.classList.toggle("copied", ok);

    setTimeout(() => {
      icon.className = "fa-regular fa-copy";
      word.textContent = "Copy";
      btn.classList.remove("copied");
    }, 2000);
  });

  box.append(info, btn);
  return box;
}

/* ---------- link button (WhatsApp) ---------- */
function buildLink(step) {
  const a = document.createElement("a");
  a.className = "wa-btn";
  a.href = step.link;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.innerHTML = '<i class="fa-brands fa-whatsapp"></i><span></span>';
  a.querySelector("span").textContent = step.button || "Open link";
  return a;
}

/* ---------- one step ---------- */
function buildStep(step, index) {
  const li = document.createElement("li");
  li.className = "step";

  // left column: number badge (the line is drawn by css)
  const col = document.createElement("div");
  col.className = "step-col";

  const badge = document.createElement("div");
  badge.className = "badge";
  badge.textContent = index + 1;
  col.appendChild(badge);

  // right column: title, description, then code / image / button
  const card = document.createElement("div");
  card.className = "card";

  const title = document.createElement("h2");
  title.textContent = step.name;

  const desc = document.createElement("p");
  desc.textContent = step.description;

  card.append(title, desc);

  if (step.code) card.appendChild(buildCode(step.code));

  // steps with a link and no image (step 6) skip the image block
  if (step.image || !step.link) card.appendChild(buildMedia(step));

  if (step.link) card.appendChild(buildLink(step));

  li.append(col, card);
  return li;
}

fetch("guide.json")
  .then((res) => {
    if (!res.ok) throw new Error("Bad response");
    return res.json();
  })
  .then((steps) => steps.forEach((s, i) => list.appendChild(buildStep(s, i))))
  .catch(() => {
    error.hidden = false;
  });