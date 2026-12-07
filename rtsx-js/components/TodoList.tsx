import { useState, useMemo } from "react";
import dayjs from "dayjs";
import { Task, Priority, PRIORITY_LABEL, nextId } from "../lib/types";

interface TodoListProps {
  initial: Task[];
}

export default function TodoList({ initial }: TodoListProps) {
  const [tasks, setTasks] = useState<Task[]>(initial);
  const [title, setTitle] = useState<string>("");
  const [priority, setPriority] = useState<Priority>("medium");

  const remaining = useMemo<number>(() => tasks.filter((t) => !t.done).length, [tasks]);

  const add = (): void => {
    const text = title.trim();
    if (!text) return;
    setTasks([...tasks, { id: nextId(tasks), title: text, done: false, priority, createdAt: Date.now() }]);
    setTitle("");
  };

  const toggle = (id: number): void => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  return (
    <div>
      <div className="demo-row">
        <input value={title} placeholder="مهمة جديدة" onChange={(e) => setTitle(e.target.value)} />
        <select value={priority} onChange={(e) => setPriority(e.target.value as Priority)}>
          {(Object.keys(PRIORITY_LABEL) as Priority[]).map((p) => (
            <option key={p} value={p}>{PRIORITY_LABEL[p]}</option>
          ))}
        </select>
      </div>
      <div className="demo-row">
        <button className="demo-btn" onClick={add}>إضافة</button>
      </div>
      <div style={{ textAlign: "center", margin: "8px 0" }}>المتبقي: {remaining}</div>
      {tasks.map((t) => (
        <div key={t.id} className={"demo-item" + (t.done ? " done" : "")} onClick={() => toggle(t.id)}>
          <span>{t.title}</span>
          <span className="demo-tag">{PRIORITY_LABEL[t.priority]} · {dayjs(t.createdAt).format("HH:mm")}</span>
        </div>
      ))}
    </div>
  );
}
