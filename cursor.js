(() => {
  const cursor = document.createElement("div");
  cursor.className = "custom-cursor is-hidden";
  cursor.setAttribute("aria-hidden", "true");
  document.body.append(cursor);

  document.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;

    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
    cursor.classList.remove("is-hidden");
    cursor.classList.toggle("is-link", event.target instanceof Element && Boolean(event.target.closest("a")));
  });

  document.addEventListener("pointerleave", () => {
    cursor.classList.add("is-hidden");
  });
})();
