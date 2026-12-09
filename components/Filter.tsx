"use client";

import { Select, MenuItem } from "@mui/material";

export default function Filter({
  status,
  setStatus,
}: any) {
  return (
    <Select
      size="small"
      value={status}
      onChange={(e) => setStatus(e.target.value)}
      sx={{
        minWidth: 150,
        backgroundColor: "white",
      }}
    >
      <MenuItem value="all">All Tasks</MenuItem>

      <MenuItem value="active">Completed</MenuItem>

      <MenuItem value="inactive">Pending</MenuItem>
    </Select>
  );
}