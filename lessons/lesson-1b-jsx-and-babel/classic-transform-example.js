const createElementCard = React.createElement(
  "section",
  { className: "demo-card" },
  React.createElement("h2", null, "Hello from JSX"),
  React.createElement("p", null, "JSX is a nicer way to describe UI.")
);

const classicObjectPreview = {
  type: createElementCard.type,
  props: createElementCard.props,
};

document.getElementById("classic-object-preview").textContent = JSON.stringify(
  classicObjectPreview,
  null,
  2
);

const classicRoot = ReactDOM.createRoot(
  document.getElementById("classic-output")
);
classicRoot.render(createElementCard);
