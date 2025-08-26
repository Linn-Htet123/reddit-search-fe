// stores/dialog.store.ts
import { create } from 'zustand';

export type DialogComponent = 'signup' | 'signin' | 'email-verify' | 'on-boarding' | null;

interface DialogState {
   isOpen: boolean;
   component: DialogComponent;
   openDialog: (component: DialogComponent) => void;
   closeDialog: () => void;
   switchDialog: (component: DialogComponent) => void;
}

export const useDialogStore = create<DialogState>((set) => ({
   isOpen: false,
   component: null,
   openDialog: (component) => set({ isOpen: true, component }),
   closeDialog: () => set({ isOpen: false, component: null }),
   switchDialog: (component) => set({ component }), // keep open, just switch
}));
