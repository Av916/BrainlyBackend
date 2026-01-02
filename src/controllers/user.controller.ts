import { NextFunction, Request, Response } from "express";
import * as UserService from "../services/user.service";

export const signupHandler = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = await UserService.signup(req.body);
    res.status(201).json({
      message: "User created successfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

export const signinHandler = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const response = await UserService.signin(req.body);
    res.status(200).json({
      message: "User signed in successfully",
      data: response,
    });
  } catch (error) {
    next(error);
  }
};
