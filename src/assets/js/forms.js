async function submitApplication(payload) {
  // Replace this mock with a real endpoint integration when the backend is ready.
  return Promise.resolve({ ok: true, payload });
}

async function submitContact(payload) {
  // Replace this mock with a real endpoint integration when the backend is ready.
  return Promise.resolve({ ok: true, payload });
}

(function () {
  function formToPayload(form) {
    return Object.fromEntries(new FormData(form).entries());
  }

  function bindAgreement(form) {
    const agreement = form.querySelector("[name='agreement']");
    const submit = form.querySelector("button[type='submit']");
    if (!agreement || !submit) return;

    const sync = () => {
      submit.disabled = !agreement.checked;
    };
    agreement.addEventListener("change", sync);
    sync();
  }

  const drawer = document.querySelector("[data-application-drawer]");
  const appForm = document.querySelector("[data-application-form]");
  const appType = document.querySelector("[data-application-type]");
  const successState = document.querySelector("[data-success-state]");

  document.querySelectorAll("[data-application-open]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!drawer || !appForm || !appType || !successState) return;
      appType.value = button.dataset.applicationOpen;
      drawer.hidden = false;
      appForm.hidden = false;
      successState.hidden = true;
      appForm.querySelector("input:not([type='hidden'])")?.focus();
    });
  });

  document.querySelectorAll("[data-form-close]").forEach((button) => {
    button.addEventListener("click", () => {
      if (drawer) drawer.hidden = true;
    });
  });

  if (appForm) {
    bindAgreement(appForm);
    appForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const status = appForm.querySelector("[data-form-status]");
      if (!appForm.checkValidity()) {
        appForm.reportValidity();
        if (status) status.textContent = "Please complete the required fields.";
        return;
      }
      const result = await submitApplication(formToPayload(appForm));
      if (result.ok && successState) {
        appForm.reset();
        bindAgreement(appForm);
        appForm.hidden = true;
        successState.hidden = false;
      }
    });
  }

  const contactForm = document.querySelector("[data-contact-form]");
  if (contactForm) {
    bindAgreement(contactForm);
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const status = contactForm.querySelector("[data-form-status]");
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        if (status) status.textContent = "Please complete the required fields.";
        return;
      }
      const result = await submitContact(formToPayload(contactForm));
      if (status && result.ok) {
        contactForm.reset();
        bindAgreement(contactForm);
        status.textContent = document.documentElement.lang === "ko"
          ? "문의가 접수되었습니다."
          : "Your inquiry has been received.";
      }
    });
  }
})();
