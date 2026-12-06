const form = document.querySelector("#signup");
window.dataLayer = window.dataLayer || [];
const fields = [form.elements.name, form.elements.email];
function errorFor(field) {
  if (field.name === "name") return field.value.trim() ? "" : "Enter your name.";
  return field.validity.valid && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())
    ? "" : "Enter a valid email address.";
}
function validate(field) {
  const message = errorFor(field);
  document.getElementById(field.id + "-error").textContent = message;
  field.setAttribute("aria-invalid", String(Boolean(message)));
  return !message;
}
for (const field of fields) {
  field.addEventListener("input", () => {
    if (field.getAttribute("aria-invalid") === "true") validate(field);
  });
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (form.hidden) return;
  const invalid = fields.filter(field => !validate(field));
  if (invalid.length) {
    invalid[0].focus();
    return;
  }
  window.dataLayer.push({event: "generate_lead", plan: "starter"});
  form.hidden = true;
  const status = document.getElementById("success");
  status.textContent = "Thanks for signing up for Starter!";
  status.focus();
});
