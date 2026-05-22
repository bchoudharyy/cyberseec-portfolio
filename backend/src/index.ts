import { connectDb } from './utils/db';
import { PORT } from './config';
import app from './app';

const start = async () => {
  await connectDb();
  app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
  });
};

start().catch((error) => {
  console.error('Server failed to start', error);
  process.exit(1);
});
