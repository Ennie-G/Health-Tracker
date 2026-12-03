import { neon } from "@neondatabase/serverless";

async function sql() {
  const connectionString =
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.POSTGRES_PRISMA_URL ||
    process.env.NEON_DATABASE_URL;

  if (!connectionString) {
    throw new Error("Neon connection variable is not configured");
  }
  return neon(connectionString);
}

async function ensureTable(client) {
  await client`CREATE EXTENSION IF NOT EXISTS pgcrypto`;
  await client`
    CREATE TABLE IF NOT EXISTS screening_records (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name TEXT NOT NULL,
      screening_date DATE NOT NULL,
      gender TEXT NOT NULL,
      systolic INTEGER NOT NULL,
      diastolic INTEGER NOT NULL,
      weight NUMERIC(6,1) NOT NULL,
      height NUMERIC(6,1) NOT NULL,
      blood_sugar NUMERIC(5,1) NOT NULL,
      temperature NUMERIC(4,1) NOT NULL,
      bmi NUMERIC(5,1) NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
}

function mapRecord(row) {
  return {
    id: row.id,
    name: row.name,
    date: row.screening_date,
    gender: row.gender,
    sys: Number(row.systolic),
    dia: Number(row.diastolic),
    weight: Number(row.weight),
    height: Number(row.height),
    sugar: Number(row.blood_sugar),
    temp: Number(row.temperature),
    bmi: Number(row.bmi)
  };
}

export default async function handler(req, res) {
  try {
    res.setHeader("Content-Type", "application/json");
    const client = await sql();
    await ensureTable(client);

    if (req.method === "GET") {
      const rows = await client`
        SELECT * FROM screening_records
        ORDER BY screening_date DESC, created_at DESC
      `;
      return res.status(200).json(rows.map(mapRecord));
    }

    if (req.method === "POST") {
      const record = req.body;
      const required = ["name", "date", "gender", "sys", "dia", "weight", "height", "sugar", "temp", "bmi"];
      if (!record || required.some((key) => record[key] === undefined || record[key] === null || record[key] === "")) {
        return res.status(400).json({ error: "Missing required record fields" });
      }

      const rows = await client`
        INSERT INTO screening_records (
          name, screening_date, gender, systolic, diastolic,
          weight, height, blood_sugar, temperature, bmi
        ) VALUES (
          ${String(record.name).trim()},
          ${String(record.date)},
          ${String(record.gender)},
          ${Number(record.sys)},
          ${Number(record.dia)},
          ${Number(record.weight)},
          ${Number(record.height)},
          ${Number(record.sugar)},
          ${Number(record.temp)},
          ${Number(record.bmi)}
        )
        RETURNING *
      `;
      return res.status(201).json(mapRecord(rows[0]));
    }

    if (req.method === "DELETE") {
      const id = req.query?.id;
      if (!id) return res.status(400).json({ error: "Record id is required" });
      await client`DELETE FROM screening_records WHERE id = ${id}::UUID`;
      return res.status(200).json({ deleted: true });
    }

    res.setHeader("Allow", "GET, POST, DELETE");
    return res.status(405).json({ error: "Method not allowed" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: error.message || "Database request failed" });
  }
}
