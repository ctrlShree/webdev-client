"use client";
import { useEffect, useState } from "react";
import * as client from "./client";
import type { Todo } from "./client";

export default function Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("Learn Mongoose");
  const [selected, setSelected] = useState<Todo | null>(null);
  const [error, setError] = useState("");

  const run = async (action: () => Promise<void>) => {
    setError("");
    try {
      await action();
    } catch {
      setError("Request failed. Is Express running and connected to Mongo?");
    }
  };

  const findAll = () => run(async () => setTodos(await client.fetchTodos()));
  const findCompleted = () =>
    run(async () => setTodos(await client.fetchCompletedTodos()));
  const findById = (todoId: string) =>
    run(async () => setSelected(await client.fetchTodoById(todoId)));
  const create = () =>
    run(async () => {
      const todo = await client.createTodo({ title, completed: false });
      setTodos([...todos, todo]);
    });
  const toggle = (todo: Todo) =>
    run(async () => {
      const saved = await client.updateTodo({ ...todo, completed: !todo.completed });
      setTodos(todos.map((t) => (t._id === saved._id ? saved : t)));
      if (selected?._id === saved._id) setSelected(saved);
    });
  const remove = (todoId: string) =>
    run(async () => {
      await client.deleteTodo(todoId);
      setTodos(todos.filter((t) => t._id !== todoId));
      if (selected?._id === todoId) setSelected(null);
    });

  useEffect(() => {
    void findAll();
    
  }, []);

  return (
    <div id="wd-lab6-todos" className="mb-6">
      <h3 className="text-xl font-semibold">Lab 6 todos (Mongoose CRUD)</h3>
      <div className="my-2 flex flex-wrap gap-2">
        <button type="button" id="wd-lab6-find-all-todos" onClick={findAll}
          className="rounded bg-neutral-200 px-3 py-1.5 text-sm">
          Find all
        </button>
        <button type="button" id="wd-lab6-find-completed-todos" onClick={findCompleted}
          className="rounded bg-neutral-200 px-3 py-1.5 text-sm">
          Find completed
        </button>
      </div>
      <div className="mb-2 flex flex-wrap gap-2">
        <input
          id="wd-lab6-todo-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-64 rounded border border-neutral-300 px-2 py-1"
        />
        <button type="button" id="wd-lab6-create-todo" onClick={create}
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white">
          Create
        </button>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <ul className="max-w-xl divide-y divide-neutral-200 rounded border border-neutral-200">
        {todos.map((todo) => (
          <li key={todo._id} className="flex items-center gap-2 px-3 py-2">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggle(todo)}
            />
            <span
              onClick={() => findById(todo._id)}
              className={"flex-1 cursor-pointer " + (todo.completed ? "text-neutral-500 line-through" : "")}
            >
              {todo.title}
            </span>
            <button type="button" onClick={() => remove(todo._id)}
              className="rounded bg-red-600 px-2 py-1 text-xs text-white">
              Delete
            </button>
          </li>
        ))}
        {todos.length === 0 && (
          <li className="px-3 py-2 text-sm text-neutral-500">No todos.</li>
        )}
      </ul>
      {selected && (
        <pre className="mt-2 max-w-xl overflow-x-auto rounded bg-neutral-100 p-2 text-xs">
          {JSON.stringify(selected, null, 2)}
        </pre>
      )}
    </div>
  );
}