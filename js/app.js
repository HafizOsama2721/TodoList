// app.js
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname;

    if (currentPage.includes('index.html')) {
        const registrationForm = document.getElementById('registrationForm');
        registrationForm.addEventListener('submit', registerUser);
    } else if (currentPage.includes('login.html')) {
        const loginForm = document.getElementById('loginForm');
        loginForm.addEventListener('submit', loginUser);
    } else if (currentPage.includes('todo.html')) {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (!currentUser) {
            window.location.href = 'login.html';
            return;
        }
        const todoForm = document.getElementById('todoForm');
        todoForm.addEventListener('submit', addTodo);
        loadTodos(currentUser.uid);
    }
});

function registerUser(event) {
    event.preventDefault();
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const users = JSON.parse(localStorage.getItem('users')) || [];

    if (users.some(user => user.email === email)) {
        document.getElementById('regNotification').innerText = 'User already exists';
        return;
    }

    const newUser = {
        email: email,
        password: password,
        uid: generateUID(),
        status: 'active',
        createdAt: new Date()
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    document.getElementById('regNotification').innerText = 'User registered successfully';

    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1000);  // Redirect to login page after 1 second
}

function loginUser(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const users = JSON.parse(localStorage.getItem('users')) || [];

    const user = users.find(user => user.email === email && user.password === password);
    if (!user) {
        document.getElementById('loginNotification').innerText = 'Invalid email or password';
        return;
    }

    localStorage.setItem('currentUser', JSON.stringify(user));
    window.location.href = 'todo.html';
}

function addTodo(event) {
    event.preventDefault();
    const title = document.getElementById('todoTitle').value;
    const description = document.getElementById('todoDescription').value;
    const date = document.getElementById('todoDate').value;
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));

    const newTodo = {
        title: title,
        description: description,
        date: date,
        id: generateUID(),
        status: 'pending',
        createdAt: new Date(),
        user_id: currentUser.uid
    };

    const todos = JSON.parse(localStorage.getItem('todos')) || [];
    todos.push(newTodo);
    localStorage.setItem('todos', JSON.stringify(todos));

    loadTodos(currentUser.uid);
}

function loadTodos(uid) {
    const todos = JSON.parse(localStorage.getItem('todos')) || [];
    const userTodos = todos.filter(todo => todo.user_id === uid);

    const todoList = document.getElementById('todoList');
    todoList.innerHTML = '';

    userTodos.forEach(todo => {
        const todoItem = document.createElement('li');
        todoItem.innerText = `${todo.title} - ${todo.description} - ${todo.date}`;
        todoList.appendChild(todoItem);
    });
}

function generateUID() {
    return 'xxxx-xxxx-xxxx'.replace(/[x]/g, () => (Math.random() * 36 | 0).toString(36));
}
