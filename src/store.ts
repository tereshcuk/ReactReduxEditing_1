import { createStore, combineReducers } from 'redux';
import servicesListReducer from './reducers/listReducer';
import serviceFormReducer from './reducers/formReducer';

const rootReducer = combineReducers({
    serviceList: servicesListReducer,
    serviceForm: serviceFormReducer
});

const store = createStore(rootReducer);

export default store;