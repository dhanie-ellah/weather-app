import { createStore } from "redux";
import { unitReducer } from './reducer'

export const store = createStore(unitReducer);