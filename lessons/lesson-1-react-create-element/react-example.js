const reactElement = React.createElement(
  "h2",
  { className: "lesson-title" },
  "Hello from React"
);

const reactObjectPreview = {
  type: reactElement.type,
  props: reactElement.props,
};

document.getElementById("react-object-preview").textContent = JSON.stringify(
  reactObjectPreview,
  null,
  2
);

const reactRoot = ReactDOM.createRoot(document.getElementById("react-output"));
reactRoot.render(reactElement);

function App() {
  return React.createElement(
    "section",
    { className: "component-card" },
    React.createElement("h3", { className: "component-title" }, "Hello from App"),
    React.createElement(
      "p",
      null,
      "App is a JavaScript function that returns a React element."
    )
  );
}

const componentElement = React.createElement(App);
const componentObjectPreview = {
  type: componentElement.type.name,
  props: componentElement.props,
};

document.getElementById("component-object-preview").textContent = JSON.stringify(
  componentObjectPreview,
  null,
  2
);

const componentRoot = ReactDOM.createRoot(
  document.getElementById("component-output")
);
componentRoot.render(componentElement);
