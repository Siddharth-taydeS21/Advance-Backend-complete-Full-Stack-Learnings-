import { layout } from "./layout.js";

export const AllTodos = (todos) => {
    const listItems = `
    ${todos.map(({title, _id, compleated}) => {
        return `
            <li style="text-decoration: ${compleated ? 'line-through' : 'none'};">
                <span>${title}</span>
                <button id="${_id.toString()}" class="delete" style="margin-left: 10px;">Delete</button>
                ${compleated ? '' : `<button id="${_id.toString()}" class="done" style="margin-left: 10px;">Mark as done</button>`}
            </li>
        `
    }).join('')}
    `
    const htmlLayout = layout(listItems, 'To-do App')
    return htmlLayout;
}