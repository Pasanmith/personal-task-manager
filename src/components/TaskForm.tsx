import { useState, type FormEvent } from 'react';
import type { Priority } from '../types/task';

export interface TaskFormValues {
  title: string;
  description: string;
  priority: Priority;
  dueDate: string;
  category: string;
}

interface TaskFormProps {
  initialValues?: TaskFormValues;
  submitLabel: string;
  onSubmit: (values: TaskFormValues) => void;
}

const emptyValues: TaskFormValues = {
  title: '',
  description: '',
  priority: 'medium',
  dueDate: '',
  category: 'Personal',
};

export default function TaskForm({
  initialValues = emptyValues,
  submitLabel,
  onSubmit,
}: TaskFormProps) {
  const [values, setValues] = useState<TaskFormValues>(initialValues);
  const [submitted, setSubmitted] = useState(false);

  const today = new Date().toISOString().slice(0, 10);

  const updateField = <K extends keyof TaskFormValues>(
    field: K,
    value: TaskFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  // Validation rules
  const trimmedTitle = values.title.trim();
  let titleError = '';
  if (trimmedTitle.length === 0) {
    titleError = 'Title is required.';
  } else if (trimmedTitle.length < 3) {
    titleError = 'Title must be at least 3 characters.';
  }

  let dueDateError = '';
  if (values.dueDate === '') {
    dueDateError = 'Due date is required.';
  } else if (
    values.dueDate < today &&
    values.dueDate !== initialValues?.dueDate
  ) {
    dueDateError = 'Due date cannot be in the past.';
  }

  const isValid = titleError === '' && dueDateError === '';

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    if (!isValid) return;

    onSubmit({
      ...values,
      title: trimmedTitle,
      description: values.description.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          value={values.title}
          onChange={(e) => updateField('title', e.target.value)}
        />
        {submitted && titleError && <p role="alert">{titleError}</p>}
      </div>

      <div>
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={values.description}
          onChange={(e) => updateField('description', e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="priority">Priority</label>
        <select
          id="priority"
          value={values.priority}
          onChange={(e) => updateField('priority', e.target.value as Priority)}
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
          value={values.category}
          onChange={(e) => updateField('category', e.target.value)}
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
          value={values.dueDate}
          onChange={(e) => updateField('dueDate', e.target.value)}
        />
        {submitted && dueDateError && <p role="alert">{dueDateError}</p>}
      </div>

      <button type="submit" disabled={!isValid}>
        {submitLabel}
      </button>
    </form>
  );
}