

var bookmarkNameinput = document.getElementById('bookmarkName');
var bookmarkURLinput = document.getElementById('bookmarkURL');
var TBody = document.getElementById('TBody');
var isValid = document.getElementById('invalid');
var BoxModel = document.querySelector('.box-info');
var siteList;
if(localStorage.getItem('siteList') != null) {
    siteList = JSON.parse(localStorage.getItem('siteList'));
    DisplaySite();
}
else {
    siteList = [];
}

function AddData() {
    if(bookmarkNameinput.classList.contains('is-valid') && bookmarkURLinput.classList.contains('is-valid')) {
        var site = {
        name : bookmarkNameinput.value,
        url : bookmarkURLinput.value.trim(),
    }

    siteList.push(site);
    localStorage.setItem('siteList', JSON.stringify(siteList));
    console.log(siteList);
    clearForm();
    DisplaySite();
    }

    else {
    BoxModel.classList.remove('d-none');
    }

}


function DisplaySite() {
    var display_site = ``;
    for (var i = 0; i < siteList.length; i++) {
        display_site += `
            <tr>
                <td>${i+1}</td>
                <td>${siteList[i].name}</td>
                <td><button onclick="visit (${i})" class="btnVisit" data-index="0">
                        <i class="fa-solid fa-eye pe-2"></i>Visit
                    </button>
                </td>
                <td>
                    
                        <button onclick="Delete(${i})" class="btnDelete pe-2" data-index="0">
                        <i class="fa-solid fa-trash-can"></i>
                        Delete
                        </button>
                    
                </td>
            </tr>
        `
    }

    TBody.innerHTML = display_site;
    
}

function clearForm() {
    bookmarkNameinput.value = null;
    bookmarkURLinput.value = null;
}

// visti

function visit (urlIndex) {
    window.open(siteList[urlIndex].url , '_blank');
}

// delete 

function Delete(deleteIndex) {
    siteList.splice(deleteIndex, 1);
    localStorage.setItem('siteList', JSON.stringify(siteList));
    DisplaySite();
}


// validation


function validateForm(element) {
    var regex = {
        bookmarkName : /^\w{3,}(\s+\w+)*$/,
        bookmarkURL : /^(https?:\/\/)?(w{3}\.)?\w+\.\w{2,}\/?(:\d{2,5})?(\/\w+)*$/,
    }

    if(regex[element.id].test(element.value)) {
        element.classList.add('is-valid');
        element.classList.remove('is-invalid');
        
    }
    else {
        element.classList.remove('is-valid');
        element.classList.add('is-invalid');
        
    }
}


// close

function closeModel () {
    BoxModel.classList.add('d-none');
}

console.log ()