const posts = [
  {
    title: "How AI Is Changing Software",
    excerpt: "AI is transforming how we build products...",
    content: "AI is reshaping software development, automation, copilots, smarter testing, and intelligent design tools...",
    img: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg"
  },
  {
    title: "Design Systems for Modern Teams",
    excerpt: "How scalable UI improves product velocity...",
    content: "Design systems help teams build consistent, scalable interfaces faster across products...",
    img: "https://images.pexels.com/photos/4145190/pexels-photo-4145190.jpeg"
  },
  {
    title: "Future of Work",
    excerpt: "Remote work, AI tools, and evolving careers...",
    content: "Work culture is shifting rapidly with automation, remote teams, and new skill demands worldwide...",
    img: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg"
  }
];

const grid = document.getElementById("blogGrid");
const modal = new bootstrap.Modal(document.getElementById("blogModal"));
const toast = new bootstrap.Toast(document.getElementById("toast"));

posts.forEach((post, i) => {
  const col = document.createElement("div");
  col.className = "col-md-4";

  col.innerHTML = `
    <div class="card h-100 shadow-sm border-0 rounded-4 overflow-hidden">
      <img src="${post.img}" class="card-img-top">
      <div class="card-body d-flex flex-column">
        <h5>${post.title}</h5>
        <p class="text-muted">${post.excerpt}</p>
        <button class="btn btn-outline-dark mt-auto" onclick="openPost(${i})">Read More</button>
      </div>
    </div>
  `;

  grid.appendChild(col);
});

function openPost(index) {
  const post = posts[index];

  document.getElementById("blogTitle").textContent = post.title;
  document.getElementById("blogImage").src = post.img;
  document.getElementById("blogContent").textContent = post.content;

  modal.show();
}

function sendMessage(e) {
  e.preventDefault();
  document.querySelector("#toast .toast-body").textContent = "Message sent!";
  toast.show();
}

function login(e) {
  e.preventDefault();
  document.querySelector("#toast .toast-body").textContent = "Login successful!";
  toast.show();
}

function signup(e) {
  e.preventDefault();
  document.querySelector("#toast .toast-body").textContent = "Signup successful!";
  toast.show();
}
