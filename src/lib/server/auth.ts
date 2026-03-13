import { MOCK_CURRENT_USER } from "@/lib/mock/analyses";

export async function getCurrentUser() {
  // Placeholder para futura integra��o (NextAuth/Clerk/Supabase Auth).
  return MOCK_CURRENT_USER;
}

export async function requireAdmin() {
  const user = await getCurrentUser();
  if (user.role !== "ADMIN") {
    throw new Error("Acesso administrativo necess�rio.");
  }
  return user;
}
