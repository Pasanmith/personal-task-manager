import { useNavigate } from 'react-router-dom';
import { useTaskStore } from '../store/taskStore';
import TaskForm, { type TaskFormValues } from '../components/TaskForm';

export default function AddTaskPage() {
  const addTask = useTaskStore((state) => state.addTask);
  const navigate = useNavigate();

  const handleSave = (values: TaskFormValues) => {
    addTask({ id: Date.now(), ...values, status: 'todo' });
    navigate('/tasks');
  };

  return (
    <section>
      <h1>Add Task</h1>
      <TaskForm submitLabel="Save task" onSubmit={handleSave} />
    </section>
  );
}