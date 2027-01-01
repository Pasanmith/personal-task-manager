import { useEffect } from 'react';
import { useTaskStore } from '../store/taskStore';
import TaskCard from '../components/TaskCard';

export default function TasksPage() {
  const tasks = useTaskStore((state) => state.tasks);
  const isLoading = useTaskStore((state) => state.isLoading);
  const error = useTaskStore((state) => state.error);
  const loadTasks = useTaskStore((state) => state.loadTasks);
  const deleteTask = useTaskStore((state) => state.deleteTask);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(id);
    }
  };

  if (isLoading) {
    return <p role="status">Loading tasks...</p>;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  if (tasks.length === 0) {
    return <p>No tasks yet. Add one to get started.</p>;
  }

  return (
    <section>
      <h1>My Tasks</h1>
      <div className="task-grid">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onDelete={handleDelete} />
        ))}
      </div>
    </section>
  );
}