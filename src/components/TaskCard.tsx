import type { Task } from '../types/task';

interface TaskCardProps {
  task: Task;
  onDelete?: (id: number) => void;
}

export default function TaskCard({ task, onDelete }: TaskCardProps) {
  return (
    <article className="task-card">
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <p>
        <strong>Priority:</strong> {task.priority} |{' '}
        <strong>Status:</strong> {task.status}
      </p>
      <p>
        <strong>Due:</strong> {task.dueDate}
      </p>

      {onDelete && (
        <button
          type="button"
          onClick={() => onDelete(task.id)}
          aria-label={`Delete ${task.title}`}
        >
          Delete
        </button>
      )}
    </article>
  );
}