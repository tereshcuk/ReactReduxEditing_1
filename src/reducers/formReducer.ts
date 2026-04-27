import { SET_FORM_FIELD, START_EDITING, CANCEL_EDITING, CLEAR_FORM, SET_VALIDATION_ERROR } from '../actions/actionTypes';
import type { Service, FormState, FormField } from '../types'

interface ServiceFormAction {
    type: string;
    payload: {
        field: FormField;
        value?: string;
        // error?: string;
        editingId?: FormField;
    };
}

interface ServicesFormAction {
    type: string;
    payload: {
        service: Service;
    };
}

interface ServiceErrorAction {
    type: string;
    payload: {
        field: FormField;
        error?: string;
    };
}

const initialState: FormState = {
    name: '',
    price: '',
    editingId: null,
    errors: {
        name: '',
        price: '',
    },
};

type Actions = ServiceFormAction | ServiceErrorAction | ServicesFormAction;


export default function serviceFormReducer(state = initialState, action: Actions) {

    switch (action.type) {
        case SET_FORM_FIELD: {
            const { field, value } = (action as ServiceFormAction).payload;
            return { ...state, [field]: value };
        };
        case START_EDITING: {
            const { name, price, id } = (action as ServicesFormAction).payload.service;
            return { ...state, name, price, editingId: id };
        };

        case CANCEL_EDITING:
            return { ...state, name: '', price: '', editingId: null };

        case CLEAR_FORM:
            return { ...state, name: '', price: '', editingId: null };

        case SET_VALIDATION_ERROR: {
            const payload = (action as ServiceErrorAction).payload;

            const copiedErrors = { ...state.errors };
            copiedErrors[payload.field] = payload.error
            return {
                ...state, errors: copiedErrors
            };
        };

        default:
            return state;
    }
}