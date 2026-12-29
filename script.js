const formEl = $("#smoker\\'s-survey");
formEl.on("submit", function (e) {
  e.preventDefault();

  const form = new FormData(formEl[0]);
  let formData = Object.fromEntries(form.entries());

  const checkedBoxes = $('input[name="ciggar"]:checked');
  const selectedCiggar = Array.from(checkedBoxes).map((box) => box.value);
  console.log("Selected:", selectedCiggar);

  formData = { ...formData, ciggar: selectedCiggar };

  setLocalSurveyData(formData);

  // this.reset();
  // window.location.href = "table/index.html";
});
