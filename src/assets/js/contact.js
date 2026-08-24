(function () {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;
  const buttons = document.querySelectorAll("[data-contact-type]");
  const inquiry = form.querySelector("[name='inquiryType']");
  const status = form.querySelector("[data-form-status]");
  const success = document.querySelector("[data-contact-success]");
  const aliases = {
    conference: "Conference / Forum",
    forum: "Conference / Forum",
    sponsorship: "Sponsorship",
    invitation: "Invitation",
    partnership: "Partnership",
    media: "Media",
    general: "General"
  };

  function setType(value) {
    if (!inquiry) return;
    inquiry.value = value;
    buttons.forEach((button) => button.classList.toggle("is-active", button.dataset.contactType === value));
  }

  buttons.forEach((button) => button.addEventListener("click", () => setType(button.dataset.contactType)));
  const requested = new URLSearchParams(window.location.search).get("type");
  if (requested) setType(aliases[requested.toLowerCase()] || requested);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      if (status) status.textContent = document.documentElement.lang === "ko" ? "필수 항목을 확인해 주세요." : "Please complete the required fields.";
      return;
    }
    const result = await submitContact(Object.fromEntries(new FormData(form).entries()));
    if (result.ok) {
      form.reset();
      if (success) success.hidden = false;
      if (status) status.textContent = "";
    }
  });
})();
