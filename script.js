/**
 * 
 * DOm
 * use js/ts to interact with HTMl documents
 * 
 * a scenario: you want to create a new movie 
 * 
 */

document.addEventListener('DOMContentLoaded', function() {
    const list = document.querySelector("#movie-list ul");
    const forms = document.forms; // all the forms

    // delete movies
    list.addEventListener("click", function(e) {
        if (e.target.className === 'delete') {
            const li = e.target.parentElement;
            li.parentNode.removeChild(li);
        }
    });

    // add movie
    const addMovieForm = forms['add-movie'];
    addMovieForm.addEventListener("submit", function(event) {
        event.preventDefault();

        // Get the input value correctly
        const value = addMovieForm.querySelector('input[type="text"]').value.trim();
        console.log(value);
        
        if (!value) {
            alert("Please enter a movie name!");
            console.log("Please enter a movie name!");
            return;
        }

        // create elements
        const li = document.createElement("li");
        const movieName = document.createElement('span');
        const deleteBtn = document.createElement('span');

        // adding content
        movieName.textContent = value;
        deleteBtn.textContent = 'delete';

        // adding classes
        movieName.classList.add('name');
        deleteBtn.classList.add('delete');

        // append to DOM
        li.appendChild(movieName);
        li.appendChild(deleteBtn);
        list.appendChild(li);

        // Clear the input field after adding
        addMovieForm.querySelector('input[type="text"]').value = '';
    });
});