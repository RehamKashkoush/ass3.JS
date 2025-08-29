var BookmarkerNameInput = document.getElementById("BookmarkerName");
var url = document.getElementById("WebsiteURL");
var indexSite = document.getElementById("index");
var nameSite = document.getElementById("name");
var visitBtn = document.getElementById("visit");
var deleteBtn = document.getElementById("delete");

var BookmarkList = [];

if (localStorage.getItem("BookmarkList") != null) {
    BookmarkList = JSON.parse(localStorage.getItem("BookmarkList"));

    displayBookmarker();

    console.log(BookmarkList);
}

function addBookmarker() {
    var isNameValid = validateName();
    var isURLValid = validateURL();

    if (isNameValid && isURLValid) {
        var Bookmarker = {
            name: BookmarkerNameInput.value,
            url: url.value,
        };

        BookmarkList.push(Bookmarker);

        localStorage.setItem("BookmarkList", JSON.stringify(BookmarkList));

        clearForm();
        displayBookmarker();
        console.log(BookmarkList);
    } else {
        alertMessage();
    }
}

function clearForm() {
    BookmarkerNameInput.value = "";
    url.value = "";
}

function displayBookmarker() {
    var box = "";

    for (var i = 0; i < BookmarkList.length; i++) {
        box += `
        
                <tr>
                    <th id="index">${i + 1}</th>
                    <th id="name">${BookmarkList[i].name}</th>


                    <th><a href="${
                      BookmarkList[i].url
                    }" target="_blank" class="btn btn-danger text-white">
                    <i class="fa-solid fa-eye pe-2"></i> Visit</a></th>


                        <th><button onclick="deleteBookmarker(${i})" class="btn btn-danger text-white">
  <i class="fa-solid fa-trash-can"></i> Delete
</button></th>
            
        `;
    }

    document.getElementById("tableBody").innerHTML = box;
}

function deleteBookmarker(index) {
    BookmarkList.splice(index, 1);
    localStorage.setItem("BookmarkList", JSON.stringify(BookmarkList));
    displayBookmarker();
}

function validateName() {
    var regex = /^[A-Z][a-z]{2,20}$/;

    if (regex.test(BookmarkerNameInput.value)) {
        BookmarkerNameInput.classList.remove("is-invalid");
        BookmarkerNameInput.classList.add("is-valid");

        return true;
    } else {
        BookmarkerNameInput.classList.remove("is-valid");
        BookmarkerNameInput.classList.add("is-invalid");

        return false;
    }
}

function validateURL() {
    var regex =
        /^(https?:\/\/)?(www\.)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(:\d+)?(\/[^\s]*)?(\?[^\s]*)?(#[^\s]*)?$/;

    if (regex.test(url.value)) {
        url.classList.remove("is-invalid");
        url.classList.add("is-valid");

        return true;
    } else {
        url.classList.remove("is-valid");
        url.classList.add("is-invalid");

        return false;
    }
}

function alertMessage() {
    Swal.fire({
        title: "Site Name or URL is not valid",
        html: `
    <ul style="text-align: left;">
      <li>Site name must start with a capital letter and be 3–20 characters long</li>
      <li>Site URL must be a valid format like https://example.com</li>
    </ul>
  `,
        icon: "warning",
    });
}