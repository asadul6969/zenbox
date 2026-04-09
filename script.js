function search() {
  let q = document.getElementById("search").value;
  window.open("https://www.google.com/search?q=" + q);
}

function showSection(id) {
  document.querySelectorAll(".section").forEach(s => s.style.display = "none");
  document.getElementById(id).style.display = "block";
}

function addPost() {
  let title = document.getElementById("title").value;
  let content = document.getElementById("content").value;
  let video = document.getElementById("video").value;

  let postHTML = `
    <div class="post">
      <h3>${title}</h3>
      <p>${content}</p>
      ${video ? `<iframe width="300" src="${video.replace("watch?v=","embed/")}" frameborder="0"></iframe>` : ""}
    </div>
  `;

  document.getElementById("posts").innerHTML += postHTML;

  savePost(postHTML);
}

function savePost(post) {
  let data = localStorage.getItem("posts") || "";
  localStorage.setItem("posts", data + post);
}

window.onload = function() {
  document.getElementById("posts").innerHTML = localStorage.getItem("posts") || "";
};