import type { Response } from "express";
import type { validationErrorType } from "../../../../core/types/errors.types";
import { HttpStatus } from "../../../../core/types/http-statuses.types";
import type { RequestWithBody } from "../../../../core/types/request.types";
import type { UserInput } from "../../types/users.input.type";
import type { UserView } from "../../types/users.view.type";
import { usersService } from "../../application/users.service";
import { usersQueryRepository } from "../../repositories/users.query.repository";

export async function createUserHandler(
  req: RequestWithBody<UserInput>,
  res: Response<UserView | validationErrorType>,
) {
  try {
    const insertedId = await usersService.create(req.body);

    const createdEntity = await usersQueryRepository.findOneById(insertedId);

    if (!createdEntity) {
      return res.sendStatus(HttpStatus.NotFound);
    }

    res.status(HttpStatus.Created).json(mapEntityToViewModel(createdEntity));
  } catch (error) {
    console.error(error);
    res.sendStatus(HttpStatus.InternalServerError);
  }
}
