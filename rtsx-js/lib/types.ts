export type Priority = "low" | "medium" | "high";

export interface Task {
  readonly id: number;
  title: string;
  done: boolean;
  priority: Priority;
  createdAt: number;
}

export const PRIORITY_LABEL: Record<Priority, string> = {
  low: "عادية",
  medium: "متوسطة",
  high: "عالية",
};

export function nextId(list: readonly Task[]): number {
  return list.reduce((max, t) => Math.max(max, t.id), 0) + 1;
}
