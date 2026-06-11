import * as fs from "fs";
import * as path from "path";

// --- Types ---

interface Todo {
  id: number;
  text: string;
  done: boolean;
  createdAt: string;
}

// --- Data file path ---

const DATA_FILE = path.join(__dirname, "..", "todos.json");

// --- Helpers ---

function loadTodos(): Todo[] {
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(raw) as Todo[];
  } catch {
    return [];
  }
}

function saveTodos(todos: Todo[]): void {
  fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2), "utf-8");
}

function getNextId(todos: Todo[]): number {
  if (todos.length === 0) return 1;
  return Math.max(...todos.map((t) => t.id)) + 1;
}

// --- Commands ---

function add(text: string): void {
  const todos = loadTodos();
  const todo: Todo = {
    id: getNextId(todos),
    text,
    done: false,
    createdAt: new Date().toISOString(),
  };
  todos.push(todo);
  saveTodos(todos);
  console.log(`Added todo: "${text}" (id: ${todo.id})`);
}

function list(): void {
  const todos = loadTodos();
  if (todos.length === 0) {
    console.log("No todos yet.");
    return;
  }
  for (const t of todos) {
    const status = t.done ? "[✓]" : "[ ]";
    console.log(`${status} ${t.id}: ${t.text}`);
  }
}

function markDone(idStr: string): void {
  const id = parseInt(idStr, 10);
  if (isNaN(id)) {
    console.error("Invalid id. Usage: todo done <id>");
    process.exit(1);
  }

  const todos = loadTodos();
  const todo = todos.find((t) => t.id === id);
  if (!todo) {
    console.error(`Todo with id ${id} not found.`);
    process.exit(1);
  }

  todo.done = true;
  saveTodos(todos);
  console.log(`Marked todo ${id} as done.`);
}

function deleteTodo(idStr: string): void {
  const id = parseInt(idStr, 10);
  if (isNaN(id)) {
    console.error("Invalid id. Usage: todo delete <id>");
    process.exit(1);
  }

  let todos = loadTodos();
  const idx = todos.findIndex((t) => t.id === id);
  if (idx === -1) {
    console.error(`Todo with id ${id} not found.`);
    process.exit(1);
  }

  const removed = todos.splice(idx, 1)[0];
  saveTodos(todos);
  console.log(`Deleted todo ${id}: "${removed.text}"`);
}

function clearAll(): void {
  saveTodos([]);
  console.log("Cleared all todos.");
}

// --- Main ---

function main(): void {
  const args = process.argv.slice(2);
  const command = args[0];

  switch (command) {
    case "add":
      if (!args[1]) {
        console.error("Usage: todo add <text>");
        process.exit(1);
      }
      add(args.slice(1).join(" "));
      break;

    case "list":
      list();
      break;

    case "done":
      if (!args[1]) {
        console.error("Usage: todo done <id>");
        process.exit(1);
      }
      markDone(args[1]);
      break;

    case "delete":
      if (!args[1]) {
        console.error("Usage: todo delete <id>");
        process.exit(1);
      }
      deleteTodo(args[1]);
      break;

    case "clear":
      clearAll();
      break;

    default:
      console.log(
        `Usage:
  todo add <text>     Add a new todo
  todo list           List all todos
  todo done <id>      Mark a todo as done
  todo delete <id>    Delete a todo
  todo clear          Clear all todos`
      );
      break;
  }
}

main();
