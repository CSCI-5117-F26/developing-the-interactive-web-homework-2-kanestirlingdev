import { db } from '#lib/mongo';

export async function load() {
  const count = await db.collection('test').countDocuments();
  console.log('Mongo connected! test docs:', count);
  return {};
}