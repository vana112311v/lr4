function getPostsWithCallback(callback) {
  fetch('https://jsonplaceholder.typicode.com/posts')
    .then(response => response.json())
    .then(data => {
      const sorted = data.sort((a, b) => b.title.length - a.title.length);
      callback(null, sorted);
    })
    .catch(err => callback(err));
}

function getCommentsWithCallback(callback) {
  fetch('https://jsonplaceholder.typicode.com/comments')
    .then(response => response.json())
    .then(data => {
      const sorted = data.sort((a, b) => a.name.localeCompare(b.name));
      callback(null, sorted);
    })
    .catch(err => callback(err));
}

function getUsersWithPromise() {
  return fetch('https://jsonplaceholder.typicode.com/users')
    .then(res => res.json())
    .then(data =>
      data.map(({ id, name, username, email, phone }) => ({
        id, name, username, email, phone
      }))
    );
}

function getTodosWithPromise() {
  return fetch('https://jsonplaceholder.typicode.com/todos')
    .then(res => res.json())
    .then(data => data.filter(todo => !todo.completed));
}

async function getPostsAsync() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  const data = await res.json();
  return data.sort((a, b) => b.title.length - a.title.length);
}

async function getCommentsAsync() {
  const res = await fetch('https://jsonplaceholder.typicode.com/comments');
  const data = await res.json();
  return data.sort((a, b) => a.name.localeCompare(b.name));
}

async function getUsersAsync() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  const data = await res.json();
  return data.map(({ id, name, username, email, phone }) => ({
    id, name, username, email, phone
  }));
}

async function getTodosAsync() {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos');
  const data = await res.json();
  return data.filter(todo => !todo.completed);
}

console.log('--- CALLBACKS ---');

getPostsWithCallback((err, posts) => {
  if (err) console.error(err);
  else console.log('Posts sorted by title length ↓', posts.slice(0, 3));
});

getCommentsWithCallback((err, comments) => {
  if (err) console.error(err);
  else console.log('Comments sorted by author name ↓', comments.slice(0, 3));
});

console.log('--- PROMISES ---');

getUsersWithPromise().then(users => {
  console.log('Users (filtered fields):', users.slice(0, 3));
});

getTodosWithPromise().then(todos => {
  console.log('Todos (only falsy completed):', todos.slice(0, 3));
});

console.log('--- ASYNC/AWAIT ---');

(async () => {
  const posts = await getPostsAsync();
  const comments = await getCommentsAsync();
  const users = await getUsersAsync();
  const todos = await getTodosAsync();

  console.log('Posts (async):', posts.slice(0, 3));
  console.log('Comments (async):', comments.slice(0, 3));
  console.log('Users (async):', users.slice(0, 3));
  console.log('Todos (async):', todos.slice(0, 3));
})();