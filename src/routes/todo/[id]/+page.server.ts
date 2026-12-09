import { error, redirect } from '@sveltejs/kit';
import { getTodo, updateTodo } from '#lib/todos.server.js';
import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async ({ locals, params }) => {
  if (!locals.user) redirect(303, '/');
  const todo = await getTodo(locals.user.id, params.id);
  if (!todo) error(404, 'Not found');
  return { todo };
};

export const actions: Actions = {
  save: async ({ request, locals, params }) => {
    if (!locals.user) redirect(303, '/');
    const form = await request.formData();
    const text = String(form.get('text')).trim();
    if (text) await updateTodo(locals.user.id, params.id, { text });
    redirect(303, '/todos'); 
  },

  done: async ({ locals, params }) => {
    if (!locals.user) redirect(303, '/');
    await updateTodo(locals.user.id, params.id, { done: true });
  },

  undo: async ({ locals, params }) => {
    if (!locals.user) redirect(303, '/');
    await updateTodo(locals.user.id, params.id, { done: false });
  }
};