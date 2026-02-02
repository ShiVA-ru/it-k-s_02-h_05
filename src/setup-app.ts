import express, { type Express } from "express";
import { RouterPath } from "./core/constants/router.constants";
import { HttpStatus } from "./core/types/http-statuses.types";
import { blogsRouter } from "./features/blogs/routers/blogs.router";
import { postsRouter } from "./features/posts/routers/posts.router";
import { usersRouter } from "./features/users/routers/users.router";
import { testingRouter } from "./testing/testing.router";

export const setupApp = (app: Express) => {
  app.use(express.json());

  // основной роут
  app.get("/", (req, res) => {
    res.status(HttpStatus.Ok).send("Hello world!");
  });

  app.use(RouterPath.blogs, blogsRouter);
  app.use(RouterPath.posts, postsRouter);
  app.use(RouterPath.testing, testingRouter);
  app.use(RouterPath.users, usersRouter);

  return app;
};
