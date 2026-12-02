import { useReducer } from 'react';
import { Task } from '../types/Task';

type State = {
  tasks: Task[];
};

type Action =
  | { type: 'ADD_TASK'; id: number; text: string }
  | { type: 'TOGGLE_TASK'; id: number }
  | { type: 'REMOVE_TASK'; id: number };

const initialState: State = {
  tasks: [],
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'ADD_TASK':
      return {
        ...state,
        tasks: [...state.tasks, { id: action.id, text: action.text, completed: 0 }],
      };
    case 'TOGGLE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.id
            ? { ...task, completed: task.completed ? 0 : 1 }
            : task
        ),
      };
    case 'REMOVE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.id),
      };
    default:
      return state;
  }
};

export default function useTodos() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const addTask = (text: string) => {
    dispatch({ type: 'ADD_TASK', id: Date.now(), text });
  };

  const toggleTask = (id: number) => {
    dispatch({ type: 'TOGGLE_TASK', id });
  };

  const removeTask = (id: number) => {
    dispatch({ type: 'REMOVE_TASK', id });
  };

  return {
    tasks: state.tasks,
    addTask,
    toggleTask,
    removeTask,
  };
}