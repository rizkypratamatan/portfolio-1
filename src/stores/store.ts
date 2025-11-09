import {PopupStatus} from "@/types/enums/PopupStatus";
import {create, StoreApi, UseBoundStore} from "zustand";


interface State {
    dark: boolean;

    setDark: (dark: boolean) => void;

    popupStatus: PopupStatus;

    popupOpen: boolean;

    showPopup: (open: boolean, status: PopupStatus) => void;
}


export const useStore: UseBoundStore<StoreApi<State>> = create<State>((set) => ({
    dark: true,
    setDark: (dark: boolean) => set(() => ({dark: dark})),
    popupStatus: PopupStatus.Failed,
    popupOpen: false,
    showPopup: (open: boolean, status: PopupStatus) => set(() => ({popupOpen: open, popupStatus: status}))
}));
