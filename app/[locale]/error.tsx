"use client";

export default function Error({ error, reset }: any) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-red-600">
        Something went wrong
      </h1>

      <p className="max-w-xl break-words text-center text-gray-600">
        {error.message}
      </p>

      <button
        onClick={() => reset()}
        className="rounded-xl bg-gray-900 px-6 py-3 text-white"
      >
        Try Again
      </button>
    </div>
  );
}