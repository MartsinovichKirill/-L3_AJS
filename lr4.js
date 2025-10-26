function getPostsCallback(callback) {
  fetch(`https://jsonplaceholder.typicode.com/posts`)
    .then((response) => response.json())
    .then((data) => {
      const sorted = data.sort((a, b) => b.title.length - a.title.length);
      callback(null, sorted);
    })
    .catch((error) => callback(error, null));
}

function getCommentsCallback(callback) {
  fetch(`https://jsonplaceholder.typicode.com/comments`)
    .then((response) => response.json())
    .then((data) => {
      const sorted = data.sort((a, b) => a.name.localeCompare(b.name));
      callback(null, sorted);
    })
    .catch((error) => callback(error, null));
}

function getUsersPromise() {
  return fetch(`https://jsonplaceholder.typicode.com/users`)
    .then((response) => response.json())
    .then((data) =>
      data.map(({ id, name, username, email, phone }) => ({
        id,
        name,
        username,
        email,
        phone,
      }))
    );
}

function getTodosPromise() {
  return fetch(`https://jsonplaceholder.typicode.com/todos`)
    .then((response) => response.json())
    .then((data) => data.filter((todo) => !todo.completed));
}

async function getPostsAsync() {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts`);
  const data = await res.json();
  return data.sort((a, b) => b.title.length - a.title.length);
}
async function getCommentsAsync() {
  const res = await fetch(`https://jsonplaceholder.typicode.com/comments`);
  const data = await res.json();
  return data.sort((a, b) => a.name.localeCompare(b.name));
}
async function getUsersAsync() {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users`);
  const data = await res.json();
  return data.map(({ id, name, username, email, phone }) => ({
    id,
    name,
    username,
    email,
    phone,
  }));
}
async function getTodosAsync() {
  const res = await fetch(`https://jsonplaceholder.typicode.com/todos`);
  const data = await res.json();
  return data.filter((todo) => !todo.completed);
}

getPostsCallback((err, data) => {
  if (err) console.error(err);
  else console.log('Posts (callback):', data.slice(0, 3));
});
getCommentsCallback((err, data) => {
  if (err) console.error(err);
  else console.log('Comments (callback):', data.slice(0, 3));
});
getUsersPromise()
  .then((users) => console.log('Users (promise):', users.slice(0, 3)))
  .catch((err) => console.error(err));
getTodosPromise()
  .then((todos) => console.log('Todos (promise, completed=false):', todos.slice(0, 5)))
  .catch((err) => console.error(err));

(async () => {
  try {
    const postsAsync = await getPostsAsync();
    console.log('Posts (async):', postsAsync.slice(0, 3));
    const commentsAsync = await getCommentsAsync();
    console.log('Comments (async):', commentsAsync.slice(0, 3));
    const usersAsync = await getUsersAsync();
    console.log('Users (async):', usersAsync.slice(0, 3));
    const todosAsync = await getTodosAsync();
    console.log('Todos (async, completed=false):', todosAsync.slice(0, 5));
  } catch (err) {
    console.error('Async/await error:', err);
  }
})();
