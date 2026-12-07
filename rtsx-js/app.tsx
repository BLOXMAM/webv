import { createRoot } from "react-dom/client";
import Counter from "./components/Counter";
import TodoList from "./components/TodoList";
import { Task } from "./lib/types";
import "./styles/main.css";

const initialTasks: Task[] = [
  { id: 1, title: "تجربة import داخل RosTrick", done: true, priority: "high", createdAt: Date.now() },
  { id: 2, title: "تجربة الأنواع", done: false, priority: "medium", createdAt: Date.now() },
];

function App() {
  return (
    <div className="demo-card">
      <h2>تجربة tsx كاملة</h2>
      <Counter start={5} step={2} />
      <TodoList initial={initialTasks} />
    </div>
  );
}

const rootEl = document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(<App />);
}
