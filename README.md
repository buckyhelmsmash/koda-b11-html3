# Smoker's survey

This project is a survey application that collects responses on a questionnaire form, stores them in browser `localStorage`, and displays the submissions on a table page.

The project originally used plain CSS and vanilla DOM methods. This revision replaces custom CSS with Tailwind CSS v4 and replaces vanilla DOM calls with jQuery.

![Preview](preview.gif)

## How the stack evolved

The sections below follow the transition from plain HTML/CSS and native DOM scripting to Tailwind CSS and jQuery.

### 1. Replacing custom CSS with Tailwind CSS

The original project relied on an external `style.css` file. That stylesheet had manual rules for colors, Google Forms-like card containers, radio options, and tables.

The new setup loads Tailwind CSS v4 in the browser through `@tailwindcss/browser@4`. Instead of maintaining separate class files, theme variables sit directly inside a `<style type="text/tailwindcss">` block:

```html
<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
<style type="text/tailwindcss">
  @theme {
    --font-roboto: "Roboto", Arial, sans-serif;

    --color-page: #f0ebf8;
    --color-surface: #ffffff;
    --color-surface-subtle: #f8f9fb;
    --color-surface-hover: #f1f3f4;
    --color-line: #dadce0;
    --color-ink: #202124;
    --color-brand: #673ab7;
    --color-brand-hover: #5e35b1;
  }

  @layer base {
    input[type="radio"],
    input[type="checkbox"] {
      @apply m-0 me-[0.5em] size-4 cursor-pointer accent-brand;
    }

    input[type="text"],
    input[type="number"] {
      @apply w-full border-0 border-b border-line py-2 text-sm outline-none transition-[border-color] duration-200;

      &:focus {
        @apply -mb-px border-b-2 border-brand;
      }
    }

    button[type="submit"] {
      @apply cursor-pointer rounded border-0 bg-brand px-6 py-2.5 font-medium text-surface;

      &:hover {
        @apply bg-brand-hover;
      }
    }
  }
</style>
```

Layout containers now use utility classes directly on HTML elements. The form card uses `mx-auto w-full max-w-[640px] rounded-lg border border-line border-t-[10px] border-t-brand bg-surface p-8`, which produces the card appearance without custom class definitions.

### 2. Handling form submission with jQuery

In the vanilla implementation, form listening used `document.getElementById` and `addEventListener`.

The rewrite imports jQuery 4 and replaces those lookups with jQuery selectors. Because the form ID has an apostrophe (`smoker's-survey`), the selector escapes it with backslashes (`$("#smoker\\'s-survey")`).

`FormData` still reads standard form fields, but it receives the underlying DOM node via `formEl[0]`. Checked checkboxes are selected using jQuery selector syntax `$('input[name="ciggar"]:checked')`:

```javascript
const formEl = $("#smoker\\'s-survey");
formEl.on("submit", function (e) {
  e.preventDefault();

  const form = new FormData(formEl[0]);
  let formData = Object.fromEntries(form.entries());

  const checkedBoxes = $('input[name="ciggar"]:checked');
  const selectedCiggar = Array.from(checkedBoxes).map((box) => box.value);

  formData = { ...formData, ciggar: selectedCiggar };

  setLocalSurveyData(formData);
});
```

### 3. Persisting survey data in local storage

The storage mechanism in `util-script.js` handles data exchange between the form page and the table page.

`localStorage` only accepts strings. The functions `getLocalSurveyData` and `setLocalSurveyData` serialize records to JSON on save and parse them back into objects on read:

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

### 4. Replacing manual DOM construction with jQuery elements

In the initial version, creating rows required a 10-line helper function named `createEl` along with individual `document.createElement`, `setAttribute`, and `textContent` calls for every cell.

With jQuery, `createEl` is deleted. The table generation logic maps each survey response into an array of cell values, wraps each value in a `$("<td>", { text: value })` call, and attaches them to a `$("<tr>")` element:

```javascript
const rows = convertSurveyData(localData).map((data, index) => {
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

tableBody.append(...rows);
```

Joining brand values with `(data.ciggar || []).join(", ")` also removes the manual string concatenation loop used in the vanilla version.
