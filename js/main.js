var contactName = document.querySelector(".ContactName");
var contactNumber = document.querySelector(".ContactNumber");
var contactEmail = document.querySelector(".ContactEmail");
var contactAddress = document.querySelector(".ContactAddress");
var contactGroup = document.querySelector(".ContactGroup");
var contactNotes = document.querySelector(".ContactNotes");
var addBtn = document.querySelector(".Save")
var contacts = document.querySelector(".contacts");
var search = document.querySelector(".search");
var update = document.querySelector(".update");
var updatedIndex = 0;
// var editBtn = document.querySelectorAll(".edit-div");
// var deleteBtn = document.querySelectorAll(".delete-div");
var contactList = [];
if (localStorage.getItem("contactList") != null) {
    contactList = JSON.parse(localStorage.getItem("contactList"));
    displayAllContacts(contactList);
}
addBtn.addEventListener("click", function () {
    var arr = contactName.value.split(" ");
    // console.log(arr);
    var firstLatter0 = arr[0][0];
    // console.log(firstLatter0); 
    var firstLatter1 = arr[1][0];
    // console.log(firstLatter1); 
    // console.log(firstLatters); 
    var contact = {
        name: contactName.value,
        number: contactNumber.value,
        email: contactEmail.value,
        address: contactAddress.value,
        group: contactGroup.value,
        notes: contactNotes.value,
        firstLatters: (firstLatter0.toUpperCase() + firstLatter1),
    }
    contactList.push(contact);
    // console.log(contact);
    // console.log(contactList);
    localStorage.setItem("contactList", JSON.stringify(contactList));
    displayLastContact(contact)
    clearForm();
})
function displayLastContact(contact) {
    var item = `<div class="col-md-6 mb-4">
                            <div class="contact-card">
                                <header class="d-flex gap-3">
                                    <div class="name-div d-flex align-items-center justify-content-center inter-600 text-white" style="background:linear-gradient(to right bottom, oklch(0.715 0.143 215.221) 0%, oklch(0.546 0.245 262.881) 100%);">
                                        ${contact.firstLatters}
                                    </div>
                                    <div class="pt-1">
                                        <h3 class="m-0 inter-600">${contact.name}</h3>
                                        <div class="phone-div mt-1 d-flex align-items-center gap-2">
                                            <div class="phone-icon d-flex justify-content-center align-items-center">
                                                <i class="fa-solid fa-phone"></i>
                                            </div>
                                            <p class="m-0 inter-400">${contact.number}</p>
                                        </div>
                                    </div>
                                </header>
                                <div class="body">
                                    <div class="email mb-2 d-flex gap-2">
                                        <div class="icon-div d-flex align-items-center justify-content-center">
                                            <i class="fa-solid fa-envelope"></i>
                                        </div>
                                        <p class="m-0 align-self-center">${contact.email}</p>
                                    </div> 
                                    <div class="address mb-2 d-flex gap-2">
                                        <div class="icon-div d-flex align-items-center justify-content-center">
                                            <i class="fa-solid fa-location-dot"></i>
                                        </div>
                                        <p class="m-0 align-self-center">${contact.address}</p>
                                    </div> 
                                    <div class="group">
                                        <span class="py-1 px-2 inter-500">${contact.group}</span>
                                    </div>
                                </div>
                                <footer class="d-flex justify-content-between">
                                    <div class="d-flex gap-1">
                                        <button class="phone-div icon-div d-flex justify-content-center align-items-center border-0">
                                            <i class="fa fa-solid fa-phone"></i>
                                        </button>
                                        <button class="email-div icon-div d-flex justify-content-center align-items-center border-0">
                                            <i class="fa fa-solid fa-envelope"></i>
                                        </button>
                                    </div>
                                    <div class="d-flex gap-1">
                                        <button class="Favorites-div icon-div d-flex justify-content-center align-items-center border-0">
                                            <i class="fa-regular fa-star"></i>
                                        </button>
                                        <button class="Emergency-div icon-div d-flex justify-content-center align-items-center border-0">
                                            <i class="fa-regular fa-heart"></i>
                                        </button>
                                        <button data-bs-toggle="modal" data-bs-target="#staticBackdrop" onclick="editContact(${contactList.length - 1})" class="edit-div icon-div d-flex justify-content-center align-items-center border-0">
                                            <i class="fa-solid fa-pen"></i>
                                        </button>
                                        <button onclick="deleteContact(${contactList.length - 1})" class="delete-div icon-div d-flex justify-content-center align-items-center border-0">
                                            <i class="fa-solid fa-trash"></i>
                                        </button>
                                    </div>
                                </footer>
                            </div>
                        </div>`;
    contacts.innerHTML += item;
}
function displayAllContacts(list) {
    var container = "";
    for (var i = 0; i < list.length; i++) {
        container += `<div class="col-md-6 mb-4">
                            <div class="contact-card">
                                <header class="d-flex gap-3">
                                    <div class="name-div d-flex align-items-center justify-content-center inter-600 text-white" style="background:linear-gradient(to right bottom, oklch(0.715 0.143 215.221) 0%, oklch(0.546 0.245 262.881) 100%);">
                                        ${list[i].firstLatters}
                                    </div>
                                    <div class="pt-1">
                                        <h3 class="m-0 inter-600">${list[i].name}</h3>
                                        <div class="phone-div mt-1 d-flex align-items-center gap-2">
                                            <div class="phone-icon d-flex justify-content-center align-items-center">
                                                <i class="fa-solid fa-phone"></i>
                                            </div>
                                            <p class="m-0 inter-400">${list[i].number}</p>
                                        </div>
                                    </div>
                                </header>
                                <div class="body">
                                    <div class="email mb-2 d-flex gap-2">
                                        <div class="icon-div d-flex align-items-center justify-content-center">
                                            <i class="fa-solid fa-envelope"></i>
                                        </div>
                                        <p class="m-0 align-self-center">${list[i].email}</p>
                                    </div> 
                                    <div class="address mb-2 d-flex gap-2">
                                        <div class="icon-div d-flex align-items-center justify-content-center">
                                            <i class="fa-solid fa-location-dot"></i>
                                        </div>
                                        <p class="m-0 align-self-center">${list[i].address}</p>
                                    </div> 
                                    <div class="group">
                                        <span class="py-1 px-2 inter-500">${list[i].group}</span>
                                    </div>
                                </div>
                                <footer class="d-flex justify-content-between">
                                    <div class="d-flex gap-1">
                                        <button class="phone-div icon-div d-flex justify-content-center align-items-center border-0">
                                            <i class="fa fa-solid fa-phone"></i>
                                        </button>
                                        <button class="email-div icon-div d-flex justify-content-center align-items-center border-0">
                                            <i class="fa fa-solid fa-envelope"></i>
                                        </button>
                                    </div>
                                    <div class="d-flex gap-1">
                                        <button class="Favorites-div icon-div d-flex justify-content-center align-items-center border-0">
                                            <i class="fa-regular fa-star"></i>
                                        </button>
                                        <button class="Emergency-div icon-div d-flex justify-content-center align-items-center border-0">
                                            <i class="fa-regular fa-heart"></i>
                                        </button>
                                        <button data-bs-toggle="modal" data-bs-target="#staticBackdrop" onclick="editContact(${i})" class="edit-div icon-div d-flex justify-content-center align-items-center border-0">
                                            <i class="fa-solid fa-pen"></i>
                                        </button>
                                        <button onclick="deleteContact(${i})" class="delete-div icon-div d-flex justify-content-center align-items-center border-0">
                                            <i class="fa-solid fa-trash"></i>
                                        </button>
                                    </div>
                                </footer>
                            </div>
                        </div>`;
    }
    contacts.innerHTML = container;
}
// deleteBtn.addEventListener("click", function(){
//     var index = deleteBtn.getAttribute("data-index")
//     console.log(index);
// })
function deleteContact(index) {
    contactList.splice(index, 1);
    localStorage.setItem("contactList", JSON.stringify(contactList))
    displayAllContacts(contactList);
}
// console.log(contactList[1].name.toLowerCase().inclouds(search.value.toLowerCase()));

search.addEventListener("input", function () {
    searchList = [];
    for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].name.toLowerCase().includes(search.value.toLowerCase()) ||
            contactList[i].number.toLowerCase().includes(search.value.toLowerCase()) ||
            contactList[i].email.toLowerCase().includes(search.value.toLowerCase())) {
            searchList.push(contactList[i]);
        }
    }
    displayAllContacts(searchList);
})

function clearForm() {
    contactName.value = '';
    contactNumber.value = '';
    contactEmail.value = '';
    contactAddress.value = '';
    contactGroup.value = '';
    contactNotes.value = '';
}

function editContact(index){
    contactName.value = contactList[index].name;
    contactNumber.value = contactList[index].number;
    contactEmail.value = contactList[index].email;
    contactAddress.value = contactList[index].address;
    contactGroup.value = contactList[index].group;
    contactNotes.value = contactList[index].notes;

    addBtn.classList.replace('d-block' , 'd-none');
    update.classList.replace('d-none' , 'd-block');

    updatedIndex = index;
}
contactList
update.addEventListener("click" , function(){
    contactList[updatedIndex].name = contactName.value;
    contactList[updatedIndex].number = contactNumber.value;
    contactList[updatedIndex].email = contactEmail.value;
    contactList[updatedIndex].address = contactAddress.value;
    contactList[updatedIndex].group = contactGroup.value;
    contactList[updatedIndex].notes= contactNotes.value;
    localStorage.setItem("contactList" , JSON.stringify("contactList"));
    update.classList.replace('d-block' , 'd-none');
    addBtn.classList.replace('d-none' , 'd-block');
    displayAllContacts(contactList);
    clearForm();
})