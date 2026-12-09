"use client";

import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  CircularProgress,
} from "@mui/material";
import { infoAction } from "../actions/actions";

export default function InfoDialog({ id }: any) {
  const [open, setOpen] = useState(false);
  const [todo, setTodo] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleInfo() {
    setOpen(true);
    setLoading(true);
    setTodo(null);
    setError("");

    try {
      const data = await infoAction(id);

      setTodo(data);
    } catch (error) {
      setError(String(error));
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Button
        size="small"
        color="inherit"
        onClick={handleInfo}
      >
        Info
      </Button>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Task Information</DialogTitle>

        <DialogContent>
          {loading && (
            <div className="flex justify-center p-10">
              <CircularProgress />
            </div>
          )}

          {error && (
            <p className="break-words text-red-500">
              {error}
            </p>
          )}

          {todo && (
            <div className="flex flex-col gap-4">
              {todo.images?.map((image: any) => (
                <img
                  key={image.id ?? image.imageName}
                  src={`https://to-dos-api.softclub.tj/images/${image.imageName}`}
                  alt={todo.name}
                  className="h-56 w-full rounded-xl object-cover"
                />
              ))}

              <h2 className="text-2xl font-bold">
                {todo.name}
              </h2>

              <p>ID: {todo.id}</p>

              <p>{todo.description}</p>

              <p
                className={
                  todo.isCompleted
                    ? "font-medium text-green-600"
                    : "font-medium text-orange-600"
                }
              >
                {todo.isCompleted ? "Completed" : "Pending"}
              </p>
            </div>
          )}
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpen(false)}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}