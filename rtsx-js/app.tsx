type Item = { id: number; text: string; done: boolean };

function Counter({ start }: { start: number }) {
  const [n, setN] = React.useState<number>(start);
  return (
    <div style={{ textAlign: "center", margin: "16px 0" }}>
      <div style={{ fontSize: "3rem", fontWeight: 700 }}>{n}</div>
      <button style={btn} onClick={() => setN(n + 1)}>زيادة</button>
      <button style={btn} onClick={() => setN(n - 1)}>نقصان</button>
    </div>
  );
}

function Todo() {
  const [items, setItems] = React.useState<Item[]>([
    { id: 1, text: "تجربة tsx داخل RosTrick", done: true },
    { id: 2, text: "اختبار الترجمة إلى js", done: false },
  ]);
  const [text, setText] = React.useState<string>("");
  const add = () => {
    const t = text.trim();
    if (!t) return;
    setItems([...items, { id: Date.now(), text: t, done: false }]);
    setText("");
  };
  const toggle = (id: number) => setItems(items.map((i) => (i.id === id ? { ...i, done: !i.done } : i)));
  return (
    <div>
      <div style={{ display: "flex", gap: 8 }}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="مهمة جديدة" style={inp} />
        <button style={btn} onClick={add}>إضافة</button>
      </div>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {items.map((i) => (
          <li key={i.id} onClick={() => toggle(i.id)} style={{ padding: 10, borderBottom: "1px solid #ddd", textDecoration: i.done ? "line-through" : "none", opacity: i.done ? 0.5 : 1 }}>
            {i.done ? "✅ " : "⬜ "}{i.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

const btn: React.CSSProperties = { padding: "10px 16px", margin: 4, border: 0, borderRadius: 10, background: "#2f7d4a", color: "#fff", fontSize: "1rem" };
const inp: React.CSSProperties = { flex: 1, padding: 10, borderRadius: 10, border: "1px solid #ccc", fontSize: "1rem" };

function App() {
  return (
    <div style={{ maxWidth: 420, margin: "0 auto", padding: 16, fontFamily: "sans-serif" }}>
      <h2 style={{ textAlign: "center" }}>تجربة tsx</h2>
      <Counter start={0} />
      <Todo />
    </div>
  );
}

function mount() {
  const el = document.getElementById("root");
  if (!el || !window.ReactDOM || !window.React) return false;
  ReactDOM.createRoot(el).render(<App />);
  return true;
}

if (!mount()) {
  const timer = setInterval(() => {
    if (mount()) clearInterval(timer);
  }, 100);
}
