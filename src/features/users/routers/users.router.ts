import { Router } from "express";
import { superAdminGuardMiddleware } from "../../../auth/middlewares/super-admin.guard.middleware";
import { inputValidationResultMiddleware } from "../../../core/middlewares/validation/input-validation-result.middleware";
import { idValidation } from "../../../core/middlewares/validation/params-id-validation.middleware";
import { userInputDtoValidation } from "../validation/users.input-dto.validation.middleware";
import { paginationSortingSearchValidation } from "../validation/users.query.validation.middleware";
import { getUserListHandler } from "./handlers/users.get-list.handler";

export const usersRouter = Router();

usersRouter.use(superAdminGuardMiddleware);

usersRouter
  .post(
    "/",
    userInputDtoValidation,
    inputValidationResultMiddleware,
    createBlogHandler,
  )
  .get(
    "/",
    paginationSortingSearchValidation,
    inputValidationResultMiddleware,
    getUserListHandler,
  )

  .get("/:id", idValidation, inputValidationResultMiddleware, getBlogHandler)

  .delete(
    "/:id",
    idValidation,
    inputValidationResultMiddleware,
    deleteBlogHandler,
  );
