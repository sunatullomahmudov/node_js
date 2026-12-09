import { getTodos } from "../../api/api";
import TodoList from "../../components/TodoList";

export default async function Home() {
  const todos = await getTodos();

  return (
    <main className="min-h-screen bg-gray-50 p-5 text-gray-900 md:p-10">
      <TodoList todos={todos} />
    </main>
  );
}