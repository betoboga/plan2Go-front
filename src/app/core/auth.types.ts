// src/app/core/auth.types.ts
export type LoginPayload = { email: string; password: string };
export type RegisterPayload = { name: string; email: string; password: string };

export type LoginResponse = { token: string; user: { id: string; email: string; name?: string } };
export type RegisterResponse = { id: string; email: string; name: string };
