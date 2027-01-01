import type { Task } from '../types/task';

interface TaskCardProps {
  task: Task;
}

export default function TaskCard({ task }: TaskCardProps) {
  return (
    <article className="task-card">
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <p>
        <strong>Priority:</strong> {task.priority} | <strong>Status:</strong> {task.status}
      </p>
      <p>
        <strong>Due:</strong> {task.dueDate}
      </p>
    </article>
  );
}