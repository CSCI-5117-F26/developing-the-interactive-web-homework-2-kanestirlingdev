import { redirect } from '@sveltejs/kit';
import { listTodos, createTodo, updateTodo } from '#lib/todos.server.js';
import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
  if (!locals.user) redirect(303, '/');
  return { todos: await listTodos(locals.user.id, false) };
};

export const actions: Actions = {
  create: async ({ request, locals }) => {
    if (!locals.user) redirect(303, '/');
    const form = await request.formData();
    const text = String(form.get('text')).trim();
    if (text) await createTodo(locals.user.id, text);
  },

  done: async ({ request, locals }) => {
    if (!locals.user) redirect(303, '/');
    const form = await request.formData();
    await updateTodo(locals.user.id, String(form.get('id')), { done: true });
  }
};