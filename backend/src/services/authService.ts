import { users } from "../data/users";
import type { User } from "../types";

export const authService = {
  login(email: string, password: string): Omit<User, "password"> | null {
    const user = users.find((item) => item.email === email && item.password === password);
    if (!user) return null;
    const { password: _, ...safeUser } = user;
    return safeUser;
  },
};

