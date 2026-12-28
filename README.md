# Smoker's survey

This project is a survey application built with HTML, CSS, and vanilla JavaScript. It collects responses through a questionnaire form and saves them in browser `localStorage`. A separate table page then reads that stored data and renders every submission dynamically.

![Preview](preview.gif)

## How the data flows

The project uses `localStorage` to pass data between two HTML pages. Here is how each step works.

### 1. Intercepting the submit event and gathering inputs

When the user submits the form, `e.preventDefault()` stops the browser from doing a default page reload.

The script uses `FormData` to extract the single-value fields: name, age, gender, and smoker status. Checkboxes need separate handling because a user can select multiple cigarette brands. `querySelectorAll` grabs all checked boxes, and `Array.from().map()` collects their values into an array.

```javascript
formEl.addEventListener("submit", (e) => {
  e.preventDefault();

  const form = new FormData(formEl);
  let formData = Object.fromEntries(form.entries());

  const checkedBoxes = document.querySelectorAll(
    'input[name="ciggar"]:checked',
  );
  const selectedCiggar = Array.from(checkedBoxes).map((box) => box.value);

  formData = { ...formData, ciggar: selectedCiggar };

  setLocalSurveyData(formData);

  e.currentTarget.reset();
  window.location.href = "table/index.html";
});
```

### 2. Saving data to local storage

Browser `localStorage` only stores strings. To persist objects and arrays, the data must be serialized to JSON before writing, and parsed back to JavaScript objects when reading.

The helper function `getLocalSurveyData` reads the key `"survey-data"` from `localStorage` and parses it. If no data exists yet, it returns an empty array. The function `setLocalSurveyData` pulls the existing list, pushes the new response object, and saves the updated list back as a JSON string.

```javascript
const getLocalSurveyData = () =>
  JSON.parse(window.localStorage.getItem("survey-data")) || [];

const setLocalSurveyData = (value) => {
  const local = getLocalSurveyData();
  local.push(value);
  const newData = JSON.stringify(local);

  window.localStorage.setItem("survey-data", newData);
};
```

After saving the entry, the form resets and redirects the browser to `table/index.html`.

### 3. Loading saved entries on the table page

When `table/index.html` loads, it runs `table-script.js`. The script calls `getLocalSurveyData()` to retrieve all stored survey records from `localStorage`.

```javascript
const tableBody = document.getElementById("table-body");
const localData = getLocalSurveyData();
```

### 4. Converting raw form values into display labels

The form stores compact identifiers such as `"male"`, `"yes"`, and `"ciggar-gg"`. The table needs readable text for display.

Lookup objects map each stored code to its display label. The function `convertSurveyData` loops through the records and replaces the raw keys with their text equivalents.

```javascript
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
```

### 5. Building table rows dynamically

The script iterates over each converted record and builds table cells using a DOM helper function called `createEl`.

The helper sets attributes and text content on a new element:

```javascript
function createEl(tag, attrs = {}, text = "") {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    el.setAttribute(key, value);
  }
  if (text) {
    el.textContent = text;
  }
  return el;
}
```

The rendering loop creates a row for each entry, joins multiple cigarette brands with commas, and appends the row to `<tbody>`:

```javascript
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
```
