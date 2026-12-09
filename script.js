
function addProject() {

    let username = document.getElementById("username").value;
    let project = document.getElementById("project").value;
    let description = document.getElementById("description").value;

    if (username === "" || project === "" || description === "") {
        alert("Please fill all fields!");
        return;
    }

    let post = document.createElement("div");
    post.className = "post";

    post.innerHTML = `
        <h3>${username}</h3>
        <h4>${project}</h4>
        <p>${description}</p>
        <button onclick="likeProject(this)">Like ❤️</button>
        <button onclick="followUser(this)">Follow +</button>
        <span> Likes: 0</span>
    `;

    document.getElementById("posts").prepend(post);

    document.getElementById("username").value = "";
    document.getElementById("project").value = "";
    document.getElementById("description").value = "";
}

function likeProject(button) {
    let likes = button.parentElement.querySelector("span");
    let count = Number(likes.innerText.replace(" Likes: ", ""));
    likes.innerText = " Likes: " + (count + 1);
}

function followUser(button) {
    button.innerText = "Following ✓";
    button.disabled = true;
}
