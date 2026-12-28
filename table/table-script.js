const tableBody = document.getElementById("table-body");
const localData = getLocalSurveyData();

localData.forEach((data, index) => {
  const tr = createEl("tr");

  const noTd = createEl("td", {}, index + 1);
  const nameTd = createEl("td", {}, data.name || "");
  const ageTd = createEl("td", {}, data.age || "");
  const genderTd = createEl("td", {}, data.gender || "");
  const smokerTd = createEl("td", {}, data.smoker || "");

  const ciggarsTd = createEl("td");
  const ciggars = data.ciggar || [];
  let ciggarDisplay = "";
  ciggars.forEach((ciggar) => {
    ciggarDisplay += ciggar + ", ";
  });
  ciggarsTd.textContent = ciggarDisplay;

  tr.append(noTd, nameTd, ageTd, genderTd, smokerTd, ciggarsTd);
  tableBody.append(tr);
});
