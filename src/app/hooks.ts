import { useDispatch, useSelector } from "react-redux";
import type { TypedUseSelectorHook } from "react-redux";
import type { AppDispath, RootState } from "./store";

export const useAppDispatch = () => useDispatch<AppDispath>();

export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
