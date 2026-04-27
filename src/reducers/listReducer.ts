
// // Управление списком услуг
// export const addService = (name: string, price: number) => ({
//     type: ADD_SERVICE,
//     payload: { id: nanoid(), name, price },
// });

// export const updateService = (id: string, name: string, price: number) => ({
//     type: UPDATE_SERVICE,
//     payload: { id, name, price },
// });

// export const deleteService = (id: string) => ({
//     type: DELETE_SERVICE,
//     payload: { id },
// });

import { nanoid } from 'nanoid';
import { ADD_SERVICE, DELETE_SERVICE, UPDATE_SERVICE } from '../actions/actionTypes';
import type { Service } from '../types'



interface ServiceAction {
    type: string;
    payload: {
        name?: string;
        price?: string;
        id?: string;
    };
}

const initialState: Service[] = [
    { id: nanoid(), name: 'Замена стекла', price: 21000 },
    { id: nanoid(), name: 'Замена дисплея', price: 25000 },
];

export default function servicesListReducer(state = initialState, action: ServiceAction) {
    switch (action.type) {
        case ADD_SERVICE: {
            const { name, price } = action.payload;
            return [
                ...state,
                {
                    id: nanoid(),
                    name: name!,
                    price: Number(price)
                }
            ];
        };

        case DELETE_SERVICE: {
            const { id } = action.payload;
            return state.filter(service => service.id !== id);
        };

        case UPDATE_SERVICE: {
            const new_name = action.payload.name;
            const new_price = action.payload.price;
            const edit_id = action.payload.id;

            return state.map(service => {
                // Если id текущего элемента совпадает с тем, который мы редактируем
                if (service.id === edit_id) {
                    // Возвращаем новый объект с обновленными свойствами
                    return {
                        ...service, // Копируем все старые свойства
                        name: new_name,  // Обновляем имя
                        price: new_price // Обновляем цену
                    };
                }
                // Если id не совпадает, возвращаем элемент без изменений
                return service;
            });
        };

        default:
            return state;
    }
}