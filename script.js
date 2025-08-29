const inputText = document.getElementById('input-text');
const addButton = document.querySelector('button');
const listContainer = document.getElementById('list-container');


function addTask(){
    if (inputText.value === '') {
        alert("You must write something!");
    }
    else {
        let li = document.createElement('li');
        li.innerHTML = inputText.value;
        listContainer.appendChild(li);
        inputText.value = '';
        let span =document.createElement('span');
        span.innerHTML = 'Delete';
        li.appendChild(span); 
    }
    saveData();
}

listContainer.addEventListener('click', function(e) {
    if (e.target.tagName === 'LI') {
        e.target.classList.toggle('checked');
        saveData();
    } else if (e.target.tagName === 'SPAN') {
        e.target.parentElement.remove();
        saveData();
    }
}, false);


function saveData() {
    localStorage.setItem('tasks', listContainer.innerHTML);
}

function showData() {
    listContainer.innerHTML = localStorage.getItem('tasks');
}   
showData();



const toggle = document.getElementById('toggleDark');
const body = document.querySelector('*');
toggle.addEventListener('click',function() {
    this.classList.toggle('bi-moon-fill');
    if(this.classList.toggle('bi-brightness-high-fill')){
        body.style.background = 'white';
        body.style.color = 'black';
        body.style.transition = 'all 0.5s ease';

    } 
    else {
        body.style.background = 'black';
        body.style.color = 'white';
        body.style.transition = 'all 0.5s ease';
    }
})







