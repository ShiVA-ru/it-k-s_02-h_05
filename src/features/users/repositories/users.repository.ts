import { ObjectId } from "mongodb";
import { usersCollection } from "../../../db/mongo";
import type { UserDb } from "../types/users.db.type";

export const usersRepository = {
  async create(dto: UserDb): Promise<string> {
    const result = await usersCollection.insertOne(dto);

    return result.insertedId.toString();
  },

  async deleteById(id: string): Promise<boolean> {
    const deleteResult = await usersCollection.deleteOne({
      _id: new ObjectId(id),
    });

    if (deleteResult.deletedCount < 1) {
      return false;
    }

    return true;
  },
};
