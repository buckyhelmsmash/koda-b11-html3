const getLocalSurveyData = () =>
  JSON.parse(window.localStorage.getItem("survey-data")) || [];

const setLocalSurveyData = (value) => {
  const local = getLocalSurveyData();
  local.push(value);
  const newData = JSON.stringify(local);

  window.localStorage.setItem("survey-data", newData);
};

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
