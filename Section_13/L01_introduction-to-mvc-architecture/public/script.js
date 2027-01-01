const deleteButtons = document.querySelectorAll('.delete');
const markAsDoneButtons = document.querySelectorAll('.done');

deleteButtons.forEach((button) => {
    button.addEventListener('click', async () => {
        const id = button.id;
        await fetch(`http://localhost:4000/todos/${id}`, {
            method: 'DELETE',
        });

        window.location.reload();
    } )
})

markAsDoneButtons.forEach((button) => {
    button.addEventListener('click', async () => {
        const id = button.id;
        await fetch(`http://localhost:4000/todos/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({compleated: true})
        });
        window.location.reload();
    } )
})