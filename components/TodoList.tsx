"use client";

import { useState } from "react";
import TodoCard from "./TodoCard";
import AddDialog from "./AddDialog";
import Search from "./Search";
import Filter from "./Filter";
import Pagination from "./Pagination";

export default function TodoList({ todos }: any) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);

  const limit = 6;

  const filteredTodos = todos.filter((todo: any) => {
    const matchSearch = todo.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchStatus =
      status === "all" ||
      (status === "active" && todo.isCompleted) ||
      (status === "inactive" && !todo.isCompleted);

    return matchSearch && matchStatus;
  });

  const count = Math.max(
    1,
    Math.ceil(filteredTodos.length / limit)
  );

  const currentPage = Math.min(page, count);

  const currentTodos = filteredTodos.slice(
    (currentPage - 1) * limit,
    currentPage * limit
  );

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-8">
        <p className="text-sm text-gray-500">
          Workspace / Management
        </p>

        <h1 className="mt-2 text-4xl font-bold">
          Todo Management
        </h1>

        <p className="mt-2 text-gray-500">
          Organize and manage your daily tasks
        </p>
      </div>

      <div className="mb-8 grid grid-cols-3 gap-4">
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-gray-500">Total Tasks</p>
          <h2 className="mt-2 text-3xl font-bold">
            {todos.length}
          </h2>
        </div>

        <div className="rounded-2xl bg-green-50 p-5">
          <p className="text-green-600">Completed</p>
          <h2 className="mt-2 text-3xl font-bold text-green-700">
            {todos.filter((todo: any) => todo.isCompleted).length}
          </h2>
        </div>

        <div className="rounded-2xl bg-orange-50 p-5">
          <p className="text-orange-600">Pending</p>
          <h2 className="mt-2 text-3xl font-bold text-orange-700">
            {todos.filter((todo: any) => !todo.isCompleted).length}
          </h2>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-4">
        <Search
          search={search}
          setSearch={(value: string) => {
            setSearch(value);
            setPage(1);
          }}
        />

        <Filter
          status={status}
          setStatus={(value: string) => {
            setStatus(value);
            setPage(1);
          }}
        />

        <div className="ml-auto">
          <AddDialog />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {currentTodos.map((todo: any) => (
          <TodoCard key={todo.id} todo={todo} />
        ))}
      </div>

      {currentTodos.length === 0 && (
        <p className="py-20 text-center text-gray-500">
          No tasks found
        </p>
      )}

      <Pagination
        page={currentPage}
        count={count}
        setPage={setPage}
      />
    </div>
  );
}