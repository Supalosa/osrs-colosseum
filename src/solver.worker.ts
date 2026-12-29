import type { Problem } from "./solver/solver";
import { runSolve } from "./runSolve";

self.onmessage = ({ data }: MessageEvent<Problem>) => self.postMessage(runSolve(data));
