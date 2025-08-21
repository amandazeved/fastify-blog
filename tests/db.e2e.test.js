import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { setupTestServer, teardownTestServer } from "./setup.js";

let app;

describe("Database E2E Tests", () => {
    
    beforeAll(async () => {
      ({ app } = await setupTestServer());
    });
    
    afterAll(async () => {
      await teardownTestServer();
    });
    

    it("deve conectar ao banco", async () => {
        const client = await app.pg.connect();
        try {
            const { rows } = await client.query("SELECT current_database() as db");
            expect(rows[0].db).toBe("postgres_test");
        } finally {
            client.release();
        }
    });

  it("deve conectar ao banco e executar SELECT 1", async () => {
    const client = await app.pg.connect();
    const { rows } = await client.query("SELECT 1 as ok");
    client.release();

    expect(rows[0].ok).toBe(1);
  });

  it("rota /health deve retornar status ok e db true", async () => {
    const res = await app.inject({ method: "GET", url: "/health" });
    const body = res.json();

    expect(res.statusCode).toBe(200);
    expect(body.status).toBe("ok");
    expect(body.db).toBe(true);
  });

  it("tabela users deve existir", async () => {
    const { rows } = await app.pg.query(`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public' AND table_name='users'
    `);

    expect(rows.length).toBe(1);
  });

  it("tabela posts deve existir", async () => {
    const { rows } = await app.pg.query(`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public' AND table_name='posts'
    `);

    expect(rows.length).toBe(1);
  });

});