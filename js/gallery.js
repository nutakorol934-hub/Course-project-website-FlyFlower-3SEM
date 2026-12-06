const gallery = document.querySelector(".gallery");
const mainImage = gallery.querySelector(".gallery__image");

gallery.onclick = event => {
  const preview = event.target.closest(".gallery__preview");
  if (!preview) return;

  gallery.querySelector('[aria-pressed="true"]').setAttribute("aria-pressed", "false");
  preview.setAttribute("aria-pressed", "true");
  mainImage.src = preview.querySelector("img").src;
  mainImage.alt = preview.getAttribute("aria-label");
};