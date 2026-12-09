"use client";

import { useState } from "react";
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from "@mui/material";
import { editAction } from "../actions/actions";

export default function EditDialog({ todo }: any) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleEdit(e: any) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    try {
      setLoading(true);
      setError("");

      await editAction(formData);

      setOpen(false);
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
        color="primary"
        onClick={() => {
          setError("");
          setOpen(true);
        }}
      >
        Edit
      </Button>

      <Dialog
        open={open}
        onClose={() => !loading && setOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <form onSubmit={handleEdit}>
          <DialogTitle>Edit Task</DialogTitle>

          <DialogContent>
            <div className="flex flex-col gap-5 pt-3">
              <input
                type="hidden"
                name="Id"
                value={todo.id}
              />

              <TextField
                label="Task name"
                name="Name"
                defaultValue={todo.name}
                required
                fullWidth
              />

              <TextField
                label="Description"
                name="Description"
                defaultValue={todo.description}
                multiline
                rows={4}
                required
                fullWidth
              />

              {error && (
                <p className="break-words text-sm text-red-500">
                  {error}
                </p>
              )}
            </div>
          </DialogContent>

          <DialogActions>
            <Button
              onClick={() => setOpen(false)}
              disabled={loading}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              variant="contained"
              disabled={loading}
            >
              {loading ? "Saving..." : "Save Changes"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </>
  );
}