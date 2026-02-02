export type DbOptions = {
  skip: number;
  limit: number;
  sort: Record<string, 1 | -1>;
  filter?: any;
};

export const buildDbQueryOptions = (queryDto: {
  pageNumber: number;
  pageSize: number;
  sortBy: string;
  sortDirection: "asc" | "desc";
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
  let name, login, email;
  if (searchNameTerm) {
    name = { $regex: searchNameTerm, $options: "i" };
  }
  if (searchLoginTerm) {
    login = { $regex: searchLoginTerm, $options: "i" };
  }
  if (searchEmailTerm) {
    email = { $regex: searchEmailTerm, $options: "i" };
  }

  return {
    name,
    login,
    email,
  };
}
