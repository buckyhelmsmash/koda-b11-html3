const tableBody = document.getElementById("table-body");
const localData = getLocalSurveyData();

console.log(localData);

const genderMap = {
  male: "Laki-laki",
  female: "Perempuan",
};

const smokerMap = {
  yes: "Ya",
  no: "Tidak",
};

const ciggarMap = {
  "ciggar-gg": "Gudang Garam",
  "ciggar-ls": "Lucky Strike",
  "ciggar-mb": "Marlboro",
  "ciggar-es": "Esse",
};

function convertSurveyData(data) {
  return data.map((bio) => ({
    ...bio,
    gender: genderMap[bio.gender] ?? bio.gender,
    smoker: smokerMap[bio.smoker] ?? bio.smoker,
    ciggar: bio.ciggar.map((brand) => ciggarMap[brand] ?? brand),
  }));
}

convertSurveyData(localData).forEach((data, index) => {
  const tr = createEl("tr");

  const noTd = createEl("td", {}, index + 1);
  const nameTd = createEl("td", {}, data.name || "");
  const ageTd = createEl("td", {}, data.age || "");
  const genderTd = createEl("td", {}, data.gender || "");
  const smokerTd = createEl("td", {}, data.smoker || "");

  const ciggarsTd = createEl("td");
  const ciggars = data.ciggar || [];
  let ciggarDisplay = "";
  ciggars.forEach((ciggar, index) => {
    ciggarDisplay += ciggar + (index === ciggars.length - 1 ? "" : ", ");
  });
  ciggarsTd.textContent = ciggarDisplay;

  tr.append(noTd, nameTd, ageTd, genderTd, smokerTd, ciggarsTd);
  tableBody.append(tr);
});
