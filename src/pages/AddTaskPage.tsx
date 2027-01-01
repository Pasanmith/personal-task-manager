import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTaskStore } from '../store/taskStore';
import type { Priority } from '../types/task';

export default function AddTaskPage() {
  const addTask = useTaskStore((state) => state.addTask);
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [dueDate, setDueDate] = useState('');
  const [category, setCategory] = useState('Personal');
  const [submitted, setSubmitted] = useState(false);

  const today = new Date().toISOString().slice(0, 10);

  // Validation rules
  let titleError = '';
  if (title.trim().length === 0) {
    titleError = 'Title is required.';
  } else if (title.trim().length < 3) {
    titleError = 'Title must be at least 3 characters.';
  }

  let dueDateError = '';
  if (dueDate === '') {
    dueDateError = 'Due date is required.';
  } else if (dueDate < today) {
    dueDateError = 'Due date cannot be in the past.';
  }

  const isValid = titleError === '' && dueDateError === '';

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    if (!isValid) return;

    addTask({
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      priority,
      status: 'todo',
      dueDate,
      category,
    });
    navigate('/tasks');
  };

  return (
    <section>
      <h1>Add Task</h1>
      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          {submitted && titleError && <p role="alert">{titleError}</p>}
        </div>

        <div>
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div>
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Study">Study</option>
            <option value="Personal">Personal</option>
            <option value="Work">Work</option>
          </select>
        </div>

        <div>
          <label htmlFor="dueDate">Due date</label>
          <input
            id="dueDate"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
          {submitted && dueDateError && <p role="alert">{dueDateError}</p>}
        </div>

        <button type="submit" disabled={!isValid}>
          Save task
        </button>
      </form>
    </section>
  );
}