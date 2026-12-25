(() => {
  const page = document.querySelector("[data-gallery]");
  if (!page) return;

  const type = page.dataset.gallery;
  const works = type === "3d" ? threeDWorks : twoDWorks;
  const grid = document.getElementById("artwork-grid");
  const dialog = document.getElementById("artwork-dialog");
  const dialogImage = document.getElementById("dialog-image");
  const dialogCaption = document.getElementById("dialog-caption");
  let currentIndex = 0;

  const makeText = (tag, className, value) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    el.textContent = value || "Details to be added";
    return el;
  };

  function captionFor(work, includeDescription = true) {
    const wrap = document.createElement("div");
    wrap.className = "artwork-details";
    wrap.append(makeText("h2", "artwork-title", work.title || "Untitled"));
    const metadata = [work.year, work.medium, work.dimensions].filter(Boolean).join(" · ");
    if (metadata) wrap.append(makeText("p", "artwork-meta", metadata));
    if (includeDescription && work.description) wrap.append(makeText("p", "artwork-description", work.description));
    return wrap;
  }

  function openArtwork(index) {
    currentIndex = index;
    const work = works[index];
    dialogImage.src = work.image;
    dialogImage.alt = work.title || "Artwork by Bruce Ekblad";
    dialogCaption.replaceChildren(captionFor(work, true));
    dialog.showModal();
  }

  if (!works.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.innerHTML = '<p class="eyebrow">PORTFOLIO IN PROGRESS</p><h2>Artwork will appear here.</h2><p>Add images and artwork details in <code>artworks.js</code>, then upload the image files into <code>assets/images/</code>.</p>';
    grid.append(empty);
  } else {
    works.forEach((work, index) => {
      const card = document.createElement("article");
      card.className = "artwork-card";
      const button = document.createElement("button");
      button.className = "artwork-open";
      button.type = "button";
      button.setAttribute("aria-label", `View ${work.title || "artwork"} enlarged`);
      const imageFrame = document.createElement("span");
      imageFrame.className = "artwork-image-frame";
      const image = document.createElement("img");
      image.src = work.image;
      image.alt = work.title || "Artwork by Bruce Ekblad";
      image.loading = "lazy";
      imageFrame.append(image);
      button.append(imageFrame);
      button.addEventListener("click", () => openArtwork(index));
      card.append(button, captionFor(work, true));
      grid.append(card);
    });
  }

  dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.querySelector(".dialog-prev").addEventListener("click", () => openArtwork((currentIndex - 1 + works.length) % works.length));
  dialog.querySelector(".dialog-next").addEventListener("click", () => openArtwork((currentIndex + 1) % works.length));
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("keydown", event => {
    if (event.key === "ArrowRight" && works.length > 1) openArtwork((currentIndex + 1) % works.length);
    if (event.key === "ArrowLeft" && works.length > 1) openArtwork((currentIndex - 1 + works.length) % works.length);
  });
  if (works.length < 2) {
    dialog.querySelector(".dialog-prev").hidden = true;
    dialog.querySelector(".dialog-next").hidden = true;
  }
})();
