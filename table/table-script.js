const tableBody = document.getElementById("table-body");
const localData = getLocalSurveyData();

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

const rows = convertSurveyData(localData).map((data, index) => {
  console.log("converted", data);
  const cells = [
    index + 1,
    data.name || "",
    data.age || "",
    data.gender || "",
    data.smoker || "",
    (data.ciggar || []).join(", "),
  ];

  return $("<tr>").append(
    cells.map((value) => $("<td>", { text: value })[0]),
  )[0];
});
console.log("rows", rows);
tableBody.append(...rows);
