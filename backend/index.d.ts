import { IUser } from "./src/types/user.types";

declare namespace express {
  export interface Request {
    user?: IUser;
  }
}
