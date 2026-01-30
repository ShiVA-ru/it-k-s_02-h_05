import { query } from "express-validator";
import { SortDirection } from "../../../core/types/sort-direction.type";
import { PostSortFields } from "../types/posts.sort-field.type";
import { defaultFilter } from "../constants/posts.default-filter.constants";

const sortDirectionValues = Object.values(SortDirection);
const allowedSortFields = Object.values(PostSortFields);

const pageNumberValidation = query("pageNumber")
  .default(defaultFilter.pageNumber)
  .isInt({ min: 1 })
  .withMessage("Page number must be a positive integer")
  .toInt();

const pageSizeValidation = query("pageSize")
  .default(defaultFilter.pageSize)
  .isInt({ min: 1, max: 100 })
  .withMessage("Page size must be between 1 and 100")
  .toInt();

const sortByValidation = query("sortBy")
  .default(defaultFilter.sortBy)
  .isIn(allowedSortFields)
  .withMessage(
    `Invalid sort field. Allowed values: ${allowedSortFields.join(", ")}`,
  );

const sortDirectionValidation = query("sortDirection")
  .default(defaultFilter.sortDirection)
  .isIn(sortDirectionValues)
  .withMessage(
    `Sort direction must be one of: ${sortDirectionValues.join(", ")}`,
  );

export const paginationSortingValidation = [
  pageNumberValidation,
  pageSizeValidation,
  sortByValidation,
  sortDirectionValidation,
];
