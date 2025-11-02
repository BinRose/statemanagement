import React, { createContext, useReducer } from "react";

type Product = {
  id: string;
  name: string;
  qty: number;
};

type State = {
  products: Product[];
};

type Action =
  | { type: "ADD"; payload: Product }
  | { type: "REMOVE"; payload: string };

const initialState: State = {
  products: [],
};

export const GlobalContext = createContext<{
  state: State;
  dispatch: React.Dispatch<Action>;
}>({
  state: initialState,
  dispatch: () => {},
});

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "ADD":
      return { ...state, products: [...state.products, action.payload] };
    case "REMOVE":
      return {
        ...state,
        products: state.products.filter((p) => p.id !== action.payload),
      };
    default:
      return state;
  }
};

export const GlobalProvider = ({ children }: any) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <GlobalContext.Provider value={{ state, dispatch }}>
      {children}
    </GlobalContext.Provider>
  );
};