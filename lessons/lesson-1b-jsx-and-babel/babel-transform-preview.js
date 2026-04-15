async function buildLessonJsxTransform() {
  const response = await fetch("./jsx-example.jsx");

  if (!response.ok) {
    throw new Error("Could not load jsx-example.jsx");
  }

  const source = await response.text();
  const result = Babel.transform(source, {
    presets: ["react"],
  });

  document.getElementById("babel-transform-output").textContent = result.code;
  return result.code;
}

window.transformLessonJsx = async function () {
  const code = await buildLessonJsxTransform();
  console.log(code);
  return code;
};

buildLessonJsxTransform().catch((error) => {
  document.getElementById("babel-transform-output").textContent =
    `Transformation error: ${error.message}`;
});
