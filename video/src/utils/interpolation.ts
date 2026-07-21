import { Easing, interpolate } from "remotion";

export const cinematic = Easing.bezier(0.16, 1, 0.3, 1);
export const fade = (frame: number, duration: number, fadeFrames = 18) => interpolate(frame, [0, fadeFrames, duration - fadeFrames, duration], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: cinematic });
export const reveal = (frame: number, start = 0, duration = 24) => interpolate(frame, [start, start + duration], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: cinematic });
