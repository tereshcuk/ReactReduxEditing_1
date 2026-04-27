// import { nanoid } from 'nanoid';

export interface Service {
    id: string;
    name: string;
    price: number;
}

export type FormField = 'name' | 'price';

export type FormState = {
    name: string;
    price: string;
    editingId: string | null;
    errors: Errors;
};

export interface Errors {    
    name ?: string;
    price ?: string;
}

export interface RootState {
    services: Services;
    form: FormState; // из formReducer initialState
}

export interface Services {
    items: Service[];
}