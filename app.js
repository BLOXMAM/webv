function Counter({
  start
}) {
  const [n, setN] = React.useState(start);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      margin: "16px 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "3rem",
      fontWeight: 700
    }
  }, n), /*#__PURE__*/React.createElement("button", {
    style: btn,
    onClick: () => setN(n + 1)
  }, "\u0632\u064A\u0627\u062F\u0629"), /*#__PURE__*/React.createElement("button", {
    style: btn,
    onClick: () => setN(n - 1)
  }, "\u0646\u0642\u0635\u0627\u0646"));
}
function Todo() {
  const [items, setItems] = React.useState([{
    id: 1,
    text: "تجربة tsx داخل RosTrick",
    done: true
  }, {
    id: 2,
    text: "اختبار الترجمة إلى js",
    done: false
  }]);
  const [text, setText] = React.useState("");
  const add = () => {
    const t = text.trim();
    if (!t) return;
    setItems([...items, {
      id: Date.now(),
      text: t,
      done: false
    }]);
    setText("");
  };
  const toggle = id => setItems(items.map(i => i.id === id ? {
    ...i,
    done: !i.done
  } : i));
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: text,
    onChange: e => setText(e.target.value),
    placeholder: "\u0645\u0647\u0645\u0629 \u062C\u062F\u064A\u062F\u0629",
    style: inp
  }), /*#__PURE__*/React.createElement("button", {
    style: btn,
    onClick: add
  }, "\u0625\u0636\u0627\u0641\u0629")), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      padding: 0
    }
  }, items.map(i => /*#__PURE__*/React.createElement("li", {
    key: i.id,
    onClick: () => toggle(i.id),
    style: {
      padding: 10,
      borderBottom: "1px solid #ddd",
      textDecoration: i.done ? "line-through" : "none",
      opacity: i.done ? 0.5 : 1
    }
  }, i.done ? "✅ " : "⬜ ", i.text))));
}
const btn = {
  padding: "10px 16px",
  margin: 4,
  border: 0,
  borderRadius: 10,
  background: "#2f7d4a",
  color: "#fff",
  fontSize: "1rem"
};
const inp = {
  flex: 1,
  padding: 10,
  borderRadius: 10,
  border: "1px solid #ccc",
  fontSize: "1rem"
};
function App() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 420,
      margin: "0 auto",
      padding: 16,
      fontFamily: "sans-serif"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      textAlign: "center"
    }
  }, "\u062A\u062C\u0631\u0628\u0629 tsx"), /*#__PURE__*/React.createElement(Counter, {
    start: 0
  }), /*#__PURE__*/React.createElement(Todo, null));
}
function mount() {
  const el = document.getElementById("root");
  if (!el || !window.ReactDOM || !window.React) return false;
  ReactDOM.createRoot(el).render(/*#__PURE__*/React.createElement(App, null));
  return true;
}
if (!mount()) {
  const timer = setInterval(() => {
    if (mount()) clearInterval(timer);
  }, 100);
}