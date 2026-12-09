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
import { addAction } from "../actions/actions";

export default function AddDialog() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleAdd(e: any) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    try {
      setLoading(true);
      setError("");

      await addAction(formData);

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
        variant="contained"
        onClick={() => {
          setError("");
          setOpen(true);
        }}
        sx={{
          backgroundColor: "#111827",
          borderRadius: "10px",
          textTransform: "none",
          padding: "10px 20px",
        }}
      >
        + New Task
      </Button>

      <Dialog
        open={open}
        onClose={() => !loading && setOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <form onSubmit={handleAdd}>
          <DialogTitle>Add New Task</DialogTitle>

          <DialogContent>
            <div className="flex flex-col gap-5 pt-3">
              <TextField
                label="Task name"
                name="Name"
                required
                fullWidth
              />

              <TextField
                label="Description"
                name="Description"
                multiline
                rows={4}
                required
                fullWidth
              />

              <input
                type="file"
                name="Images"
                accept="image/*"
                multiple
                className="rounded-lg border border-gray-300 p-3"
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
              {loading ? "Saving..." : "Save"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </>
  );
}