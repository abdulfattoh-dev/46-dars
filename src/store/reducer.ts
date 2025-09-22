import type { IData } from "@/types";

export interface IState {
    students: IData[]
    student: IData | null
    editingStudent: IData | null
}

type ITypes = "CREATE" | "UPDATE" | "DELETE" | "FORM" | "EDIT";

export interface IAction {
    type: ITypes;
    payload?: any;
}

export const initialState: IState = {
    students: [],
    student: null,
    editingStudent: null
};

export const reducer = (state: IState, action: IAction) => {
    switch (action.type) {
        case "FORM":
            return { ...state, student: action.payload }
        case "CREATE":
            return { ...state, students: [...state.students, action.payload] }
        case "EDIT":
            return { ...state, editingStudent: action.payload }
        case "UPDATE":
            return { ...state, students: state.students.map((student) => student.id == action.payload.id ? action.payload : student) }
        case "DELETE":
            return { ...state, students: state.students.filter((student) => student.id != action.payload) }
        default:
            return state
    }
};
