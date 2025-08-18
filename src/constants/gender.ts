import { ValueOf } from "@/lib/types";

export const GENDER = {
   MALE: "male",
   FEMALE: "female",
} as const;

export type GenderType = ValueOf<typeof GENDER>;
