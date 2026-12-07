import { useState } from "react";

interface CounterProps {
  start?: number;
  step?: number;
  onChange?: (value: number) => void;
}

export default function Counter({ start = 0, step = 1, onChange }: CounterProps) {
  const [value, setValue] = useState<number>(start);

  const update = (delta: number): void => {
    const next = value + delta;
    setValue(next);
    if (onChange) onChange(next);
  };

  return (
    <div>
      <div className="demo-counter">{value}</div>
      <div className="demo-row">
        <button className="demo-btn" onClick={() => update(step)}>زيادة</button>
        <button className="demo-btn" onClick={() => update(-step)}>نقصان</button>
      </div>
    </div>
  );
}
