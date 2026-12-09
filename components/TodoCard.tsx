"use client";

import { useState } from "react";
import { Checkbox, Button } from "@mui/material";
import { deleteAction, statusAction } from "../actions/actions";
import EditDialog from "./EditDialog";
import InfoDialog from "./InfoDialog";

export default function TodoCard({ todo }: any) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const image = todo.images?.[0]?.imageName;

  async function handleDelete() {
    if (!confirm("Delete this task?")) return;

    try {
      setLoading(true);
      setError("");
      await deleteAction(todo.id);
    } catch (error) {
      setError(String(error));
    } finally {
      setLoading(false);
    }
  }

  async function handleStatus() {
    try {
      setLoading(true);
      setError("");
      await statusAction(todo.id);
    } catch (error) {
      setError(String(error));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-lg">
      {image ? (
        <img
          src={`https://to-dos-api.softclub.tj/images/${image}`}
          alt={todo.name}
          className="h-48 w-full object-cover"
        />
      ) : (
        <div className="flex h-48 items-center justify-center bg-gray-100 text-gray-400">
          No Image
        </div>
      )}

      <div className="p-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm text-gray-400">
            Task #{todo.id}
          </span>

          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              todo.isCompleted
                ? "bg-green-100 text-green-700"
                : "bg-orange-100 text-orange-700"
            }`}
          >
            {todo.isCompleted ? "Completed" : "Pending"}
          </span>
        </div>

        <h2 className="truncate text-xl font-bold">
          {todo.name}
        </h2>

        <p className="mt-2 min-h-12 text-sm text-gray-500">
          {todo.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between border-t border-gray-100 pt-3">
          <div className="flex items-center">
            <Checkbox
              checked={Boolean(todo.isCompleted)}
              onChange={handleStatus}
              disabled={loading}
              color="success"
            />

            <span className="text-sm text-gray-500">
              Complete
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1">
            <InfoDialog id={todo.id} />

            <EditDialog todo={todo} />

            <Button
              size="small"
              color="error"
              disabled={loading}
              onClick={handleDelete}
            >
              Delete
            </Button>
          </div>
        </div>

        {error && (
          <p className="mt-2 break-words text-sm text-red-500">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}