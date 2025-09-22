import React, { createContext, useContext, useReducer, type ReactNode } from 'react'
import { initialState, reducer, type IAction, type IState } from './reducer'

interface IValue {
    state: IState;
    dispatch: React.Dispatch<IAction>;
}

const Context = createContext<IValue>({
    state: initialState,
    dispatch: () => undefined
})

const ContextProvider = ({ children }: { children: ReactNode }) => {
    const [state, dispatch] = useReducer(reducer, initialState)
    const value: IValue = { state, dispatch }
    return (
        <Context.Provider value={value}>
            {children}
        </Context.Provider>
    )
}

export default React.memo(ContextProvider)

export const useStateValue = (): IValue => useContext(Context)