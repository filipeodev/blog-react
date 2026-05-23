import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

const connectionString = `${process.env.DATABASE_URL}`;

// Função que cria a instância do banco do zero
const prismaClientSingleton = () => {
  const pool = new pg.Pool({ connectionString });
  const adapter = new PrismaPg(pool);
  return new PrismaClient({ adapter });
};

// Declara o tipo global para o TypeScript não reclamar
declare global {
  var prismaGlobal: undefined | ReturnType<typeof prismaClientSingleton>;
}

// Se já existir uma conexão global (em desenvolvimento), usa ela. Se não, cria uma nova.
const db = globalThis.prismaGlobal ?? prismaClientSingleton();

export default db;

// Se NÃO estiver em produção (ou seja, está em desenvolvimento), salva a conexão no escopo global
if (process.env.NODE_ENV !== "production") {
  globalThis.prismaGlobal = db;
}