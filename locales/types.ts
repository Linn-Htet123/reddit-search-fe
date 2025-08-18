import en from "./en";
import my from "./my";

type LocalesType = keyof typeof en;

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const _check: typeof en = my;

export type { LocalesType };
