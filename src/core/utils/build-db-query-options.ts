import type { SortDirection } from "../types/sort-direction.type";

export type DbOptions = {
  skip: number;
  limit: number;
  sort: Record<string, 1 | -1>;
  filter?: any;
};

type SearchParams = { $regex: string; $options: string };

type SearchRequest = {
  name?: SearchParams;
  login?: SearchParams;
  email?: SearchParams;
};

export const buildDbQueryOptions = (queryDto: {
  pageNumber: number;
  pageSize: number;
  sortBy: string;
  sortDirection: SortDirection;
  searchNameTerm?: string;
  searchLoginTerm?: string;
  searchEmailTerm?: string;
}): DbOptions => {
  const skip = (queryDto.pageNumber - 1) * queryDto.pageSize;
  const limit = queryDto.pageSize;
  const sort: Record<string, 1 | -1> = {
    [queryDto.sortBy]: queryDto.sortDirection === "asc" ? 1 : -1,
  };
  const filter = createSearchRequest(
    queryDto.searchNameTerm,
    queryDto.searchLoginTerm,
    queryDto.searchEmailTerm,
  );

  return { skip, limit, sort, filter };
};

function createSearchRequest(
  searchNameTerm?: string,
  searchLoginTerm?: string,
  searchEmailTerm?: string,
) {
  const filter: SearchRequest = {};
  if (searchNameTerm) {
    filter.name = { $regex: searchNameTerm, $options: "i" };
  }
  if (searchLoginTerm) {
    filter.login = { $regex: searchLoginTerm, $options: "i" };
  }
  if (searchEmailTerm) {
    filter.email = { $regex: searchEmailTerm, $options: "i" };
  }

  return filter;
}
