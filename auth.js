function register() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!email || !password) {
    alert("Fill all fields");
    return;
  }

  let users = getUsers();

  if (users.find(u => u.email === email)) {
    alert("Email already exists");
    return;
  }

  const newUser = {
    id: Date.now().toString(),
    email,
    password
  };

  users.push(newUser);
  saveUsers(users);

  alert("Registered successfully");
  window.location.href = "index.html";
}

function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  let users = getUsers();

  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    alert("Invalid credentials");
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify(user));
  window.location.href = "dashbord.html";
}
