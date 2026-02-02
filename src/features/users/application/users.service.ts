import { bcryptService } from "../../auth/application/bcrypt.service";
import { usersRepository } from "../repositories/users.repository";
import type { UserDb } from "../types/users.db.type";
import type { UserInput } from "../types/users.input.type";

export const usersService = {
  async create(dto: UserInput): Promise<string> {
    const { login, password, email } = dto;

    const passwordHash = await bcryptService.generateHash(password);
    console.log(passwordHash);

    const newEntity: UserDb = {
      login,
      email,
      password: passwordHash,
      createdAt: new Date().toISOString(),
    };

    return usersRepository.create(newEntity);
  },

  async deleteById(id: string): Promise<boolean> {
    return await usersRepository.deleteById(id);
  },
};
