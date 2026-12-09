import { ObjectId } from 'mongodb';
import { db } from './mongo';

const todos = db.collection('todos');
todos.createIndex({ userId: 1 }); 

export async function listTodos(userId: string, done: boolean) {
  const docs = await todos.find({ userId, done }).sort({ _id: -1 }).toArray(); 
  return docs.map((t) => ({ id: t._id.toString(), text: t.text as string }));
}

export async function getTodo(userId: string, id: string) {
  if (!ObjectId.isValid(id)) return null;
  const t = await todos.findOne({ _id: new ObjectId(id), userId });
  return t ? { id: t._id.toString(), text: t.text as string, done: t.done as boolean } : null;
}

export async function createTodo(userId: string, text: string) {
  await todos.insertOne({ userId, text, done: false });
}

export async function updateTodo(userId: string, id: string, changes: { text?: string; done?: boolean }) {
  if (!ObjectId.isValid(id)) return;
  await todos.updateOne({ _id: new ObjectId(id), userId }, { $set: changes });
}