// react image
// const { createElement } = require("react")

function showReact() {
    let div = document.getElementById("react-div");
    let b = document.createElement("h5");
    b.innerText = "React";
    b.id = "react-text"; 
    b.style.textAlign="center"
    b.style.marginTop="-3px"
    div.appendChild(b);
}


function hideReact() {
    let text = document.getElementById("react-text");
    if (text) {
        text.remove(); // remove the element when mouse leaves
    }
}


// html image

function showHtml() {
    let div = document.getElementById("react-html");
    let b = document.createElement("h5");
    b.innerText = "HTML";
    b.id = "react-text"; 
    b.style.textAlign="center"
    b.style.marginTop="-5px"
    div.appendChild(b);
}


function hideHtml() {
    let text = document.getElementById("react-text");
    if (text) {
        text.remove(); // remove the element when mouse leaves
    }
}


// css image

function showcss() {
    let div = document.getElementById("react-CSS");
    let b = document.createElement("h5");
    b.innerText = "CSS";
    b.id = "react-text"; 
    b.style.textAlign="center"
    b.style.marginTop="-3px"
    div.appendChild(b);
}


function hidecss() {
    let text = document.getElementById("react-text");
    if (text) {
        text.remove(); // remove the element when mouse leaves
    }
}

// bootstrap

function showboot() {
    let div = document.getElementById("react-bootstrap");
    let b = document.createElement("h5");
    b.innerText = "Bootstrap";
    b.id = "react-text"; 
    b.style.textAlign="center"
    b.style.marginTop="1px"
    div.appendChild(b);
}


function hideboot() {
    let text = document.getElementById("react-text");
    if (text) {
        text.remove(); // remove the element when mouse leaves
    }
}

// image js

function showjs() {
    let div = document.getElementById("react-js");
    let b = document.createElement("h5");
    b.innerText = "JS";
    b.id = "react-text"; 
    b.style.textAlign="center"
    b.style.marginTop="1px"
    div.appendChild(b);
}


function hidejs() {
    let text = document.getElementById("react-text");
    if (text) {
        text.remove(); // remove the element when mouse leaves
    }
}

// nodejs

function shownode() {
    let div = document.getElementById("react-nodejs");
    let b = document.createElement("h5");
    b.innerText = "Node.Js";
    b.id = "react-text"; 
    b.style.textAlign="center"
    b.style.marginTop="1px"
    div.appendChild(b);
}


function hidenode() {
    let text = document.getElementById("react-text");
    if (text) {
        text.remove(); // remove the element when mouse leaves
    }
}

// image python


function showpy() {
    let div = document.getElementById("react-py");
    let b = document.createElement("h5");
    b.innerText = "Python";
    b.id = "react-text"; 
    b.style.textAlign="center"
    b.style.marginTop="-2px"
    div.appendChild(b);
}


function hidepy() {
    let text = document.getElementById("react-text");
    if (text) {
        text.remove(); // remove the element when mouse leaves
    }
}

// express

function showexp() {
    let div = document.getElementById("react-exp");
    let b = document.createElement("h5");
    b.innerText = "express.js";
    b.id = "react-text"; 
    b.style.textAlign="center"
    b.style.marginTop="-6px"
    div.appendChild(b);
}


function hideexp() {
    let text = document.getElementById("react-text");
    if (text) {
        text.remove(); // remove the element when mouse leaves
    }
}

// monogdb

function showmongo() {
    let div = document.getElementById("react-mongo");
    let b = document.createElement("h5");
    b.innerText = "mongodb";
    b.id = "react-text"; 
    b.style.textAlign="center"
    div.append(b);
}


function hidemongo() {
    let text = document.getElementById("react-text");
    if (text) {
        text.remove(); // remove the element when mouse leaves
    }
}



// dark and light mode

const modeToggle = document.getElementById("modeToggle");

modeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        modeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        modeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
});