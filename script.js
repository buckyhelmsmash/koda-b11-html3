const formEl = document.getElementById("smoker's-survey");

formEl.addEventListener("submit", (e) => {
  e.preventDefault();

  const form = new FormData(formEl);
  let formData = Object.fromEntries(form.entries());

  const checkedBoxes = document.querySelectorAll(
    'input[name="ciggar"]:checked',
  );
  const selectedCiggar = Array.from(checkedBoxes).map((box) => box.value);
  console.log("Selected:", selectedCiggar);

  formData = { ...formData, ciggar: selectedCiggar };

  setLocalSurveyData(formData);

  e.currentTarget.reset();
  window.location.href = "table/index.html";
});
