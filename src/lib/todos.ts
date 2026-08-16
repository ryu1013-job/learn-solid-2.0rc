import { delay } from './delay';

export type Todo = {
  id: string;
  title: string;
  completed: boolean;
  pending?: boolean;
};

let todos: Todo[] = [
  { id: '1', title: 'Read the Solid 2.0 RC post', completed: true },
  { id: '2', title: 'Try async createMemo', completed: false },
  { id: '3', title: 'Wire an optimistic action', completed: false },
];

export async function listTodos(): Promise<Todo[]> {
  await delay(350);
  return todos.map((todo) => ({ ...todo }));
}

export async function addTodo(title: string): Promise<Todo> {
  await delay(600);
  const todo: Todo = {
    id: crypto.randomUUID(),
    title,
    completed: false,
  };
  todos = [...todos, todo];
  return { ...todo };
}

export async function toggleTodo(id: string, completed: boolean): Promise<void> {
  await delay(500);
  if (titleFails(id)) {
    throw new Error('simulated failure');
  }
  todos = todos.map((todo) => (todo.id === id ? { ...todo, completed } : todo));
}

function titleFails(id: string) {
  const todo = todos.find((item) => item.id === id);
  return todo?.title.toLowerCase().includes('fail');
}
