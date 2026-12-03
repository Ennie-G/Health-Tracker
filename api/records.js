import { neon } from "@neondatabase/serverless";

async function sql() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not configured");
  }
  return neon(process.env.DATABASE_URL);
}

async function ensureTable(client) {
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

function json(response, status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" }
  });
}

export default async function handler(request) {
  try {
    const client = await sql();
    await ensureTable(client);
    const url = new URL(request.url);

    if (request.method === "GET") {
      const rows = await client`
        SELECT * FROM screening_records
        ORDER BY screening_date DESC, created_at DESC
      `;
      return json(null, 200, rows.map(mapRecord));
    }

    if (request.method === "POST") {
      const record = await request.json();
      const required = ["name", "date", "gender", "sys", "dia", "weight", "height", "sugar", "temp", "bmi"];
      if (!record || required.some((key) => record[key] === undefined || record[key] === null || record[key] === "")) {
        return json(null, 400, { error: "Missing required record fields" });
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
      return json(null, 201, mapRecord(rows[0]));
    }

    if (request.method === "DELETE") {
      const id = url.searchParams.get("id");
      if (!id) return json(null, 400, { error: "Record id is required" });
      await client`DELETE FROM screening_records WHERE id = ${id}::UUID`;
      return json(null, 200, { deleted: true });
    }

    return json(null, 405, { error: "Method not allowed" });
  } catch (error) {
    console.error(error);
    return json(null, 500, { error: error.message || "Database request failed" });
  }
}
