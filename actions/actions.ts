"use server";

import {
  addTodo,
  editTodo,
  deleteTodo,
  changeStatus,
  getTodoById,
} from "../api/api";

import { revalidatePath } from "next/cache";

export async function addAction(formData: FormData) {
  await addTodo(formData);
  revalidatePath("/[locale]", "page");
}

export async function editAction(formData: FormData) {
  await editTodo(formData);
  revalidatePath("/[locale]", "page");
}

export async function deleteAction(id: number) {
  await deleteTodo(id);
  revalidatePath("/[locale]", "page");
}

export async function statusAction(id: number) {
  await changeStatus(id);
  revalidatePath("/[locale]", "page");
}

export async function infoAction(id: number) {
  return await getTodoById(id);
}