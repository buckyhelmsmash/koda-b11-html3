const getLocalSurveyData = () =>
  JSON.parse(window.localStorage.getItem("survey-data")) || [];

const setLocalSurveyData = (value) => {
  const local = getLocalSurveyData();
  local.push(value);
  const newData = JSON.stringify(local);

  window.localStorage.setItem("survey-data", newData);
};
