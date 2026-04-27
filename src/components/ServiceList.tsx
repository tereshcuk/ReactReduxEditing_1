
import { useSelector, useDispatch } from 'react-redux';
import {
    deleteService,
    startEditing,
    clearForm,
} from '../actions/actionCreators';
// ... импорт типов
import type { FormState, Service} from '../types'

interface RootState {
    serviceList: Service[];
}

interface RootStateForm {
    serviceForm: FormState;
}

const ServiceList = () => {
    const dispatch = useDispatch();
    const services = useSelector((state: RootState) => state.serviceList); // Массив услуг.
    const formSelector = useSelector((state: RootStateForm) => state.serviceForm);

    const handleEdit = (services: Service) => {
        dispatch(startEditing(services));
    };

    const handleDelete = (id: string) => {
        dispatch(deleteService(id));

        // Если удаляем редактируемую услугу - очищаем форму.        
        if (formSelector.editingId === id) {
            dispatch(clearForm());
        }
    };

    return (
        <>
            <h3>Список услуг ({services.length})</h3>            
            <ul>
                {services.map((service) => (
                    <li key={service.id}>

                        {service.name} - {service.price} ₽

                        {/* Кнопка "Редактировать" */}
                        <button onClick={() => handleEdit(service)}>
                            ✎
                        </button>

                        {/* Кнопка "Удалить" */}
                        <button onClick={() => handleDelete(service.id)}>
                             ✕
                        </button>

                    </li>
                ))}
            </ul>
        </>
    );
};

export default ServiceList;