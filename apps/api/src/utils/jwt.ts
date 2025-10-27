import jwt from "jsonwebtoken";
const SECRET = process.env.JWT_SECRET!;
export const signJwt = (payload: object) => jwt.sign(payload, SECRET, { expiresIn: "1h" });
export const verifyJwt = <T>(token: string): T | null => {
  try { return jwt.verify(token, SECRET) as T; } catch { return null; }
};
