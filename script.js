var popupoverlay = document.querySelector(".popup-overlay");
var popupbox = document.querySelector(".popup-box");


var addpop = document.getElementById("addpop");
addpop.addEventListener("click", function() {
    popupoverlay.style.display = "block";
    popupbox.style.display = "block";
});


var cancelpop = document.getElementById("cancel-p");
cancelpop.addEventListener("click", function(event) {
    event.preventDefault();
    popupoverlay.style.display = "none";
    popupbox.style.display = "none";
});


var container = document.querySelector(".container");
var addbook = document.getElementById("add-p");  
var booktitle = document.getElementById("book-title");
var bookauthor = document.getElementById("book-author");
var bookdesc = document.getElementById("book-desc");

addbook.addEventListener("click", function(event) {
    event.preventDefault();
    var div = document.createElement("div");
    div.setAttribute("class", "book");
    div.innerHTML = `
        <h2>${booktitle.value}</h2>
        <h5>${bookauthor.value}</h5>   <!-- FIXED -->
        <p>${bookdesc.value}</p>
        <button onclick="deletebook(event)">Delete</button>
    `;

    container.append(div);
    popupoverlay.style.display = "none";
    popupbox.style.display = "none";

  
    booktitle.value = "";
    bookauthor.value = "";
    bookdesc.value = "";
});


function deletebook(event) {
    event.target.parentElement.remove();
}
