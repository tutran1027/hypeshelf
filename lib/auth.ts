import { auth, currentUser } from "@clerk/nextjs/server";
import type { UserRole } from "@/types/recommendations";

// TODO: add role-based access control - maybe use clerk metadata or convex table
export async function getCurrentUserId(): Promise<string | null> {
  const { userId } = await auth();
  return userId;
}

export async function isAuthenticated(): Promise<boolean> {
  const userId = await getCurrentUserId();
  return userId !== null;
}

// TODO: get user role - check publicMetadata?.role or query convex
export async function getUserRole(): Promise<UserRole | null> {
  const user = await currentUser();
  if (!user) return null;
  return "user"; // placeholder for now
}

// TODO: admin check
export async function isAdmin(): Promise<boolean> {
  const role = await getUserRole();
  return role === "admin";
}
