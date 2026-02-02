import bcrypt from "bcrypt";
import { SALT_ROUNDS } from "../../../core/constants/hash.constants";

export const bcryptService = {
  async generateHash(password: string): Promise<string> {
    return await bcrypt.hash(password, SALT_ROUNDS);
  },

  async compareHash(password: string): Promise<boolean> {
    return false;
  },
};
