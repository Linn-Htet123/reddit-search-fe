import { ValueOf } from "@/lib/types";

export const ROLES = {
   LEARNER: "learner",
   EDUCATOR: "educator",
   ADMIN: "admin",
   MODERATOR: "moderator",
} as const;

export type RoleType = ValueOf<typeof ROLES>;
