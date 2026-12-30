import { app, initializeDataStores } from '../backend/server/index.js';

export default async function handler(req, res) {
  await initializeDataStores();
  return app(req, res);
}
