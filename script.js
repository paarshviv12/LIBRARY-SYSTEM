class Book {
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }
}

class Library {
    constructor() {
        this.books = [];
    }

    addBook(title, author) {
        let newBook = new Book(title, author);
        this.books.push(newBook);
    }

    removeBook(index) {
        this.books.splice(index, 1);
    }
}

let myLibrary = new Library();

myLibrary.addBook("The Great Gatsby", "F. Scott Fitzgerald");
myLibrary.addBook("To Kill a Mockingbird", "Harper Lee");
myLibrary.addBook("1984", "George Orwell");

let bookTitleInput = document.querySelector("#book-title");
let bookAuthorInput = document.querySelector("#book-author");
let addBtn = document.querySelector("#add-btn");
let bookList = document.querySelector("#book-list");

function displayBooks() {
    bookList.innerHTML = "";

    for (let i = 0; i < myLibrary.books.length; i++) {
        let book = myLibrary.books[i];

        let bookCard = document.createElement("div");
        bookCard.className = "book-card";
        bookCard.innerHTML =
            "<div class='book-info'>" +
            "<h3>" + book.title + "</h3>" +
            "<p>by " + book.author + "</p>" +
            "</div>" +
            "<button class='btn small danger remove-btn'>Remove</button>";

        let removeBtn = bookCard.querySelector(".remove-btn");
        removeBtn.addEventListener("click", () => {
            myLibrary.removeBook(i);
            displayBooks();
        });

        bookList.appendChild(bookCard);
    }
}

addBtn.addEventListener("click", () => {
    let title = bookTitleInput.value.trim();
    let author = bookAuthorInput.value.trim();

    if (title !== "" && author !== "") {
        myLibrary.addBook(title, author);
        bookTitleInput.value = "";
        bookAuthorInput.value = "";
        displayBooks();
    }
});

displayBooks();
