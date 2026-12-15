# Smoker's Survey

A smoking survey page built using HTML with five questions, a Submit button,  a Reset button, and link to the Survey Data Page displayed in Table.


## Home Page

![Form preview](index.png)

### Form contents

- Name, using a text input.
- Age, using a number input.
- Gender, with two radio buttons.
- Smoker status, with two radio buttons.
- Cigarette brands tried, with four checkboxes.

### Implementation

- Using `label` with a `for` attribute that matches the input `id`, so clicking the label text also selects the input.
- Grouping radio buttons and checkboxes that share the same `name`.
- Adding `role="radiogroup"` and `role="group"` with `aria-labelledby` for screen readers.
- Using `type="submit"` and `type="reset"` on form buttons.
- Hyperlink to access the Survey Data Page


## Table Page

![Form preview](table/index.png)

### Table Contents

- Five Column that present's the data collected in Form Home Page, consists of:
  -  Name
  - Age
  - Gender
  - Smoker
  - Ciggar Brand tried.
