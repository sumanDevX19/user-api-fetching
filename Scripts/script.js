const toggleButton = document.getElementById("theme-toggle");
const body = document.body;
const userContainer = document.getElementById("users-container");
const searchInput = document.getElementById("user-search");
const searchBtn = document.getElementById("search-btn");


const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  body.classList.add("dark");
}


toggleButton.addEventListener("click", () => {
  body.classList.toggle("dark");
  localStorage.setItem("theme", body.classList.contains("dark") ? "dark" : "light");
});


async function fetchUsers() {
  try {
    const res = await axios.get("https://jsonplaceholder.typicode.com/users");
    renderUsers(res.data);
  } catch (err) {
    userContainer.innerHTML = "<p>❌ Failed to load users.</p>";
    console.error("Error fetching users:", err);
  }
}


async function fetchUserById(id) {
  try {
    const res = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`);
    renderUsers([res.data]); 
  } catch (err) {
    userContainer.innerHTML = `<p>❌ User with ID ${id} not found.</p>`;
    console.error("Error fetching user by ID:", err);
  }
}


function renderUsers(users) {
  userContainer.innerHTML = ""; // clear old content

  users.forEach(user => {
    const div = document.createElement("div");
    div.classList.add("user-card");

    div.innerHTML = `
      <h3>👤 ${user.name} (${user.username})</h3>
      <p>📧 <strong>Email:</strong> ${user.email}</p>
      <p>📞 <strong>Phone:</strong> ${user.phone}</p>
      
      <p>🏢 <strong>Company:</strong> ${user.company.name}</p>
      <p>🏠 <strong>Address:</strong> ${user.address.street}, ${user.address.city}, ${user.address.zipcode}</p>
    `;

    userContainer.appendChild(div);
  });
}



searchBtn.addEventListener("click", () => {
  const id = parseInt(searchInput.value.trim());

  if (!id || id < 1 || id > 10) {
    fetchUsers(); // load all users if invalid
  } else {
    fetchUserById(id);
  }
});

// Initial load
fetchUsers();
