import sql from "mssql";

let poolPromise: Promise<sql.ConnectionPool> | null = null;

export function isMssqlConfigured(): boolean {
  return Boolean(
    process.env.MSSQL_SERVER &&
      process.env.MSSQL_DATABASE &&
      process.env.MSSQL_USER &&
      process.env.MSSQL_PASSWORD
  );
}

export async function getMssqlPool(): Promise<sql.ConnectionPool> {
  if (!isMssqlConfigured()) {
    throw new Error("SQL Server (MSSQL) environment variables are not configured.");
  }

  if (!poolPromise) {
    const config: sql.config = {
      server: process.env.MSSQL_SERVER!,
      port: Number(process.env.MSSQL_PORT || 1433),
      database: process.env.MSSQL_DATABASE!,
      user: process.env.MSSQL_USER!,
      password: process.env.MSSQL_PASSWORD!,
      options: {
        encrypt: process.env.MSSQL_ENCRYPT === "true",
        trustServerCertificate:
          process.env.MSSQL_TRUST_SERVER_CERTIFICATE !== "false",
      },
      pool: {
        max: 10,
        min: 0,
        idleTimeoutMillis: 30000,
      },
    };

    poolPromise = sql.connect(config).catch((err) => {
      poolPromise = null;
      throw err;
    });
  }

  return poolPromise;
}

export { sql };
