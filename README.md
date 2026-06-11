# todo-cli

A simple CLI todo app written in TypeScript.

## Usage

```bash
# Build
npm run build

# Add a todo
node dist/index.js add "Buy milk"

# List todos
node dist/index.js list

# Mark a todo as done
node dist/index.js done 1

# Delete a todo
node dist/index.js delete 1

# Clear all todos
node dist/index.js clear
```

Todos are persisted in `todos.json` in the project root.

## Project structure

```
.
├── package.json
├── tsconfig.json
├── README.md
├── src/
│   └── index.ts
└── todos.json (auto-generated)
```
