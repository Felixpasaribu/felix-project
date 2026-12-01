class Search {
    constructor(data) {
        this.data = data;
    }

    equal(text, keyword) {
        return text.toLowerCase().indexOf(keyword.toLowerCase()) !== -1;
    }

    byTitle(keyword) {
        for (let i = 0; i < this.data.length; i++) {
            const book = this.data[i];
            let title = book.querySelector(".title").innerText;
            if (this.equal(title, keyword)) {
                this.data[i].style.display = "";
            } else {
                this.data[i].style.display = "none";
            }
        }
    }

    byAuthor(keyword) {
        for (let i = 0; i < this.data.length; i++) {
            const book = this.data[i];
            let author = book.querySelector(".author").innerText;
            if (this.equal(author, keyword)) {
                this.data[i].style.display = "";
            } else {
                this.data[i].style.display = "none";
            }
        }
    }

    byPublisher(keyword) {
        for (let i = 0; i < this.data.length; i++) {
            const book = this.data[i];
            let publisher = book.querySelector(".publisher").innerText;
            if (this.equal(publisher, keyword)) {
                this.data[i].style.display = "";
            } else {
                this.data[i].style.display = "none";
            }
        }
    }

    byTitleAndYear(keyword, year) {
        for (let i = 0; i < this.data.length; i++) {
            const book = this.data[i];
            let title = book.querySelector(".title").innerText;
            let bookYear = book.querySelector(".year").innerText;
            if (this.equal(title, keyword) && this.equal(bookYear, year)) {
                this.data[i].style.display = "";
            } else {
                this.data[i].style.display = "none";
            }
        }
    }
}

let keyword = document.querySelector("#keyword");
let year = document.querySelector("#year");
let filters = document.querySelectorAll('input[name="filter"]');

const search = () => {
    let books = document.querySelectorAll(".book");
    let activeFilter = document.querySelector('input[name="filter"]:checked').value;
    let searchObj = new Search(books);

    if (activeFilter === "title") {
        searchObj.byTitle(keyword.value);
    } else if (activeFilter === "author") {
        searchObj.byAuthor(keyword.value);
    } else if (activeFilter === "publisher") {
        searchObj.byPublisher(keyword.value);
    } else if (activeFilter === "title_year") {
        searchObj.byTitleAndYear(keyword.value, year.value);
    }
};

keyword.addEventListener("keyup", search);
year.addEventListener("keyup", search);

for (let i = 0; i < filters.length; i++) {
    filters[i].addEventListener("change", search);
}
