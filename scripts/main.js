const listItems = document.querySelectorAll("li");
const image = document.querySelector("img");

function toggle_done(e) {
    if (!e.target.className) {
        e.target.className = "done";
    } else {
        e.target.className = "";
    }
}

listItems.forEach((item) => {
    item.addEventListener("click", toggle_done)
});

image.addEventListener("click", () => {
    const source = image.getAttribute("src");
    if (source === "images/flowerpower.jpg") {
        image.setAttribute("src", "images/powerandmeowy.jpg");
    } else {
        image.setAttribute("src", "images/flowerpower.jpg");
    }
});

let my_button = document.querySelector("button");
let my_heading = document.querySelector("h1");

function set_user_name() {
    const name = prompt("please enter your name");
    if (!name) {
        set_user_name();
    } else {
        localStorage.setItem("name", name);
        my_heading.textContent = `hi ${name}, welcome to power!!!`;
    }
}

if (!localStorage.getItem("name")) {
    set_user_name();
} else {
    const stored_name = localStorage.getItem("name");
    my_heading.textContent = `hi ${stored_name}, welcome to power!!!`;
}

my_button.addEventListener("click", () => {
    set_user_name();
});