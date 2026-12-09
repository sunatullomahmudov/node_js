"use client";

import { TextField } from "@mui/material";

export default function Search({
  search,
  setSearch,
}: any) {
  return (
    <TextField
      placeholder="Search tasks..."
      size="small"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      sx={{
        backgroundColor: "white",
        width: 280,
      }}
    />
  );
}