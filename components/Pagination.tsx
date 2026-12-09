"use client";

import { Pagination as MuiPagination } from "@mui/material";

export default function Pagination({
  page,
  count,
  setPage,
}: any) {
  return (
    <div className="mt-10 flex justify-center">
      <MuiPagination
        count={count}
        page={page}
        onChange={(_, value) => setPage(value)}
        color="primary"
        shape="rounded"
      />
    </div>
  );
}