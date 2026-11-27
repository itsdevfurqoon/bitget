const list = document.getElementById("steps");
const error = document.getElementById("error");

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

  // right column: title, description, then image
  const card = document.createElement("div");
  card.className = "card";

  const title = document.createElement("h2");
  title.textContent = step.name;

  const desc = document.createElement("p");
  desc.textContent = step.description;

  card.append(title, desc, buildMedia(step));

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