import type { Task } from '../types/task';

const DATA_URL = '/data/tasks.json';

// Real server එකක් වගේ හැඟීමක් ගන්න, තත්පර 0.5ක් රැඳෙනවා
const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchTasks(): Promise<Task[]> {
  await delay();

  const response = await fetch(DATA_URL);

  if (!response.ok) {
    throw new Error('Tasks load කරන්න බැරි වුණා. නැවත උත්සාහ කරන්න.');
  }

  const data: Task[] = await response.json();
  return data;
}