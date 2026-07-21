import { staticFile } from "remotion";
import { captures, type CaptureName } from "../data/scenes";

export const captureFile = (name: CaptureName) => staticFile(captures[name]);
export const audioFile = (name: string) => staticFile(`audio/${name}`);
