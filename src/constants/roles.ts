import { ValueOf } from '@/lib/types';

export const ROLES = {
   LEARNER: 'learner',
   EDUCATOR: 'educator',
} as const;

export type RoleType = ValueOf<typeof ROLES>;
