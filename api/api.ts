const API = "https://to-dos-api.softclub.tj/api/todos";

async function request(url: string, options?: RequestInit) {
  const response = await fetch(url, {
    ...options,
    cache: "no-store",
  });

  const text = await response.text();

  if (!response.ok) {
    throw new Error(`${response.status}: ${text}`);
  }

  if (!text) return null;

  const data = JSON.parse(text);

  return data.data ?? data;
}

export async function getTodos() {
  const data = await request(API);

  if (Array.isArray(data)) return data;

  if (Array.isArray(data?.items)) return data.items;

  if (Array.isArray(data?.todos)) return data.todos;

  throw new Error("Unknown API response format");
}

export async function addTodo(formData: FormData) {
  return request(API, {
    method: "POST",
    body: formData,
  });
}

export async function editTodo(formData: FormData) {
  return request(API, {
    method: "PUT",
    body: formData,
  });
}

export async function deleteTodo(id: number) {
  return request(`${API}?id=${id}`, {
    method: "DELETE",
  });
}

export async function getTodoById(id: number) {
  return request(`${API}/${id}`);
}

export async function changeStatus(id: number) {
  return request(`${API}/completed?id=${id}`, {
    method: "PUT",
  });
}