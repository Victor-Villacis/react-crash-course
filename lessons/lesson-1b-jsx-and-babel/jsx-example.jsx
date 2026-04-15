const jsxCard = (
  <section className="demo-card">
    <h2>Hello from JSX</h2>
    <p>JSX is a nicer way to describe UI.</p>
  </section>
);

const jsxObjectPreview = {
  type: jsxCard.type,
  props: jsxCard.props,
};

document.getElementById("jsx-object-preview").textContent = JSON.stringify(
  jsxObjectPreview,
  null,
  2
);

const jsxRoot = ReactDOM.createRoot(document.getElementById("jsx-output"));
jsxRoot.render(jsxCard);
