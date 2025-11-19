class FormBuilder {
  constructor(containerId, fields) {
    this.container = document.getElementById(containerId);
    this.fields = fields;
    this.formElement = null;
  }

  render() {
    if (!this.container) return;
    const form = document.createElement("form");
    form.id = "dynamic-form";

    this.fields.forEach(field => {
      const wrapper = document.createElement("div");
      const label = document.createElement("label");
      label.textContent = field.label;
      label.htmlFor = field.name;

      const input = document.createElement("input");
      input.type = field.type;
      input.name = field.name;
      input.id = field.name;

      wrapper.appendChild(label);
      wrapper.appendChild(input);
      form.appendChild(wrapper);
    });

    const submitButton = document.createElement("button");
    submitButton.type = "submit";
    submitButton.textContent = "Submit";
    form.appendChild(submitButton);

    form.addEventListener("submit", event => {
      event.preventDefault();
      const data = this.getFormData();
      console.log(data);
    });

    this.container.innerHTML = "";
    this.container.appendChild(form);
    this.formElement = form;
  }

  getFormData() {
    if (!this.formElement) return {};
    const formData = new FormData(this.formElement);
    const result = {};
    this.fields.forEach(field => {
      result[field.name] = formData.get(field.name);
    });
    return result;
  }
}

const fields = [
  { type: "text", label: "Username", name: "username" },
  { type: "email", label: "Email", name: "email" },
  { type: "password", label: "Password", name: "password" }
];

window.addEventListener("DOMContentLoaded", () => {
  const builder = new FormBuilder("form-root", fields);
  builder.render();
  window.dynamicFormBuilder = builder;
});
