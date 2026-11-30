import { Keys } from "../constants";

const { Context } = require("@bool-ts/core");

export const AuthState = () => Context(Keys.authState);
