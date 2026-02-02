import { ObjectId, type WithId } from "mongodb";
import type { Paginator } from "../../../core/types/paginator.type";
import { buildDbQueryOptions } from "../../../core/utils/build-db-query-options";
import { usersCollection } from "../../../db/mongo";
import type { UserDb } from "../types/users.db.type";
import type { UsersQueryInput } from "../types/users.query.type";
import type { UserView } from "../types/users.view.type";
import { mapBlogsToPaginatedView } from "./mappers/users.entity-list-map";

export const usersQueryRepository = {
  async findAll(queryDto: UsersQueryInput): Promise<Paginator<UserView>> {
    const { skip, limit, sort, filter } = buildDbQueryOptions(queryDto);
    const items = await usersCollection
      .find(filter)
      .skip(skip)
      .limit(limit)
      .sort(sort)
      .toArray();

    const totalCount = await usersCollection.countDocuments(filter);

    const blogsListOutput = mapBlogsToPaginatedView(items, {
      pageSize: queryDto.pageSize,
      page: queryDto.pageNumber,
      totalCount,
    });

    return blogsListOutput;
  },

  async findOneById(id: string): Promise<WithId<UserDb> | null> {
    const res = await usersCollection.findOne({ _id: new ObjectId(id) });

    if (!res) {
      return null;
    }

    return res;
  },
};
