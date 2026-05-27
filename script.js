(function () {
  const btnNo = document.getElementById("btnNo");
  const btnYes = document.querySelector(".btn-yes");
  const successModal = document.getElementById("successModal");
  const closeModalBtn = document.getElementById("closeModalBtn");

  if (!btnNo) return;

  let isFloating = false;

  function openSuccessModal() {
    if (!successModal) return;

    successModal.classList.add("is-visible");
    successModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeSuccessModal() {
    if (!successModal) return;

    successModal.classList.remove("is-visible");
    successModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function getButtonSize() {
    const rect = btnNo.getBoundingClientRect();
    return {
      width: rect.width || btnNo.offsetWidth || 88,
      height: rect.height || btnNo.offsetHeight || 44,
    };
  }

  function moveButton() {
    const { width, height } = getButtonSize();
    const padding = 12;
    const maxX = window.innerWidth - width - padding;
    const maxY = window.innerHeight - height - padding;
    const minX = padding;
    const minY = padding;

    if (!isFloating) {
      btnNo.classList.add("is-floating");
      isFloating = true;
    }

    const x = minX + Math.random() * Math.max(0, maxX - minX);
    const y = minY + Math.random() * Math.max(0, maxY - minY);

    btnNo.style.left = `${x}px`;
    btnNo.style.top = `${y}px`;
  }

  function onTryPress(event) {
    event.preventDefault();
    event.stopPropagation();
    moveButton();
  }

  btnNo.addEventListener("mouseenter", onTryPress);
  btnNo.addEventListener("touchstart", onTryPress, { passive: false });
  btnNo.addEventListener("click", onTryPress);
  btnNo.addEventListener("focus", moveButton);

  window.addEventListener("resize", function () {
    if (isFloating) moveButton();
  });

  if (btnYes) {
    btnYes.addEventListener("click", function () {
      openSuccessModal();
    });
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeSuccessModal);
  }

  if (successModal) {
    successModal.addEventListener("click", function (event) {
      if (event.target === successModal) {
        closeSuccessModal();
      }
    });
  }
})();
