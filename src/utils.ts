import { Client } from "pg";

export async function getClient() {
  const client = new Client(
    "postgresql://sk015221:6JCjuK3hsHpc@ep-late-star-87960164.ap-southeast-1.aws.neon.tech/todoapp?sslmode=require"
  );
  await client.connect();
  return client;
}
