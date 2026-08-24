(function () {
  const flow = document.querySelector("[data-application-flow]");
  if (!flow) return;
  const typeButtons = document.querySelectorAll("[data-application-start]");
  const forms = document.querySelectorAll("[data-application-form]");
  const title = document.querySelector("[data-flow-title]");
  const status = document.querySelector("[data-application-status]");
  const success = document.querySelector("[data-application-success]");
  let activeForm = null;
  let step = 0;

  function update() {
    if (!activeForm) return;
    const steps = [...activeForm.querySelectorAll("[data-step]")];
    const dots = activeForm.querySelectorAll("[data-step-dot]");
    steps.forEach((panel, index) => panel.hidden = index !== step);
    dots.forEach((dot, index) => dot.classList.toggle("is-active", index <= step));
    activeForm.querySelector("[data-back]").disabled = step === 0;
    activeForm.querySelector("[data-next]").hidden = step === steps.length - 1;
    activeForm.querySelector("[data-submit]").hidden = step !== steps.length - 1;
  }

  function currentFields() {
    return [...activeForm.querySelectorAll("[data-step]")][step].querySelectorAll("input, select, textarea");
  }

  function validStep() {
    for (const field of currentFields()) {
      if (!field.checkValidity()) {
        field.reportValidity();
        return false;
      }
    }
    return true;
  }

  function start(type) {
    flow.hidden = false;
    success.hidden = true;
    forms.forEach((form) => form.hidden = form.dataset.applicationForm !== type);
    activeForm = document.querySelector(`[data-application-form="${type}"]`);
    step = 0;
    if (title) title.textContent = activeForm.dataset.title;
    update();
    flow.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  typeButtons.forEach((button) => button.addEventListener("click", () => start(button.dataset.applicationStart)));
  forms.forEach((form) => {
    form.querySelector("[data-next]")?.addEventListener("click", () => {
      if (!validStep()) return;
      step += 1;
      update();
    });
    form.querySelector("[data-back]")?.addEventListener("click", () => {
      step -= 1;
      update();
    });
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!validStep() || !form.checkValidity()) {
        form.reportValidity();
        if (status) status.textContent = document.documentElement.lang === "ko" ? "필수 항목을 확인해 주세요." : "Please complete the required fields.";
        return;
      }
      const result = await submitApplication(Object.fromEntries(new FormData(form).entries()));
      if (result.ok) {
        form.reset();
        flow.hidden = true;
        success.hidden = false;
        status.textContent = "";
      }
    });
  });

  const requested = new URLSearchParams(window.location.search).get("type");
  if (requested && document.querySelector(`[data-application-start="${requested}"]`)) start(requested);
})();
