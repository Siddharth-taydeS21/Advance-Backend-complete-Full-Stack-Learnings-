export function layout(children, title) {
    const html = `
    <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>${title}</title>
            <link rel="stylesheet" href="style.css">
            <script src="script.js" defer></script>
        </head>
        <body>
        <form action="/todos" method="POST">
            <label for="title">To-do name:</label>
            <input type="text" id="todo-name" name="title" required />

            <button type="submit">Add To-do</button>
        </form>
            ${children}
        </body>
    </html>
    `
    return html
}