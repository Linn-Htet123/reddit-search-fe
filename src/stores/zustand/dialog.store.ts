// stores/dialog.store.ts
import { create } from 'zustand';

export type DialogComponent = 'signup' | 'signin' | 'email-verify' | 'on-boarding' | null;

interface DialogState {
   isOpen: boolean;
   component: DialogComponent;
   openDialog: (component: DialogComponent) => void;
   closeDialog: () => void;
   toggleDialog: () => void;
   switchDialog: (component: DialogComponent) => void;
}

export const useDialogStore = create<DialogState>((set) => ({
   isOpen: false,
   component: null,
   openDialog: (component) => set({ isOpen: true, component }),
   closeDialog: () => set({ isOpen: false, component: null }),
   toggleDialog: () =>
      set((state) =>
         state.isOpen ? { isOpen: false, component: null } : { isOpen: true, component: state.component }
      ),

   switchDialog: (component) => set({ component, isOpen: true }),
}));
