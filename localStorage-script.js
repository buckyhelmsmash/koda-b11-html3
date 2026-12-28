const getLocalSurveyData =
  JSON.parse(window.localStorage.getItem("survey-data")) || [];

const setLocalSurveyData = (value) => {
  const local = getLocalSurveyData;
  local.push(value);
  const newData = JSON.stringify(local);
  console.log("local", getLocalSurveyData);
  console.log("localnew", newData);

  window.localStorage.setItem("survey-data", newData);
};
