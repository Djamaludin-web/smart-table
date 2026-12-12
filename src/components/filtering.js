import {createComparison, defaultRules} from "../lib/compare.js";

export function initFiltering(elements, indexes) {
    // #4.1 — заполняем выпадающие списки
    Object.keys(indexes).forEach(elementName => {
        elements[elementName].append(
            ...Object.values(indexes[elementName]).map(name => {
                const option = document.createElement('option');

                option.value = name;
                option.textContent = name;

                return option;
            })
        );
    });

    // #4.3 — создаём компаратор
    const compare = createComparison(defaultRules);

    return (data, state, action) => {
        // #4.2 — обрабатываем очистку поля
        if (action && action.name === 'clear') {
            const input = action.parentElement.querySelector('input');

            input.value = '';
            state[action.dataset.field] = '';
        }

        // #4.5 — фильтруем данные
        return data.filter(row => compare(row, state));
    };
}
