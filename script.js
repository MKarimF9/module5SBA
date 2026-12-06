// ----- DOM elements -----
const form = document.getElementById("post-form");
const titleInput = document.getElementById("post-title");
const contentInput = document.getElementById("post-content");
const titleError = document.getElementById("title-error");
const contentError = document.getElementById("content-error");
const submitBtn = document.getElementById("submit-btn");
const formHeading = document.getElementById("form-heading");
const postsContainer = document.getElementById("posts-container");



// Load saved posts from localStorage, or start with an empty array
let allPosts = JSON.parse(localStorage.getItem("posts")) || [];
let editingId = null; // tracks the post i am editing 


 
// Save all posts to localStorage as a string
function savePosts(){
    localStorage.setItem("posts", JSON.stringify(allPosts));
}

// Runs when the form is submitted
form.addEventListener('submit', (event) => {
    // Stop the page from reloading
    event.preventDefault();

    // Clear old error messages
    titleError.textContent =''
    contentError.textContent =''

    // Title is required
    if (titleInput.value.trim() === '') {
        titleError.textContent = 'Please enter a title.';
        titleInput.focus();
        return;
    }

    // Content is required
    if (contentInput.value.trim() === '') {
        contentError.textContent = 'Please enter a content.';
        contentInput.focus();
        return;
    }


    //if i am not editing any post, add them normally 
    if (editingId===null){
        
    // Build a post object from the form values
    const newPost = {
        id: Date.now(),
        title: titleInput.value,
        content: contentInput.value,
        timestamp: new Date().toLocaleDateString()
    }

    // Add it to the list, save, and clear the form
    allPosts.push(newPost)
    // otherwise find the post that is being edited
    // update the new title and content
    }else{
            const post= allPosts.find(post => post.id=== editingId)
            post.title = titleInput.value
            
            post.content = contentInput.value

            editingId =null
    }

    //save to local storage 
    savePosts()
    //show them live 
    showPosts()
    form.reset()

    
})
// localStorage.clear()

// Display every post on the page
function showPosts(){
    // Empty the container so posts aren't duplicated
    postsContainer.innerHTML=''

    //loop through my 
    allPosts.forEach(post => {
        // Create the elements for one post
        const postDiv = document.createElement('div');
        const titleEl = document.createElement('h3');
        const contentEl = document.createElement('p');

        const deleteBtn = document.createElement('button')
        const editBtn = document.createElement('button')


        // show date
        const dateEl = document.createElement('small')
        dateEl.textContent = post.timestamp
        postDiv.appendChild(dateEl)


        deleteBtn.textContent = 'delete post'
        deleteBtn.dataset.id = post.id

        editBtn.textContent = 'edit post'
        editBtn.dataset.id = post.id

        //Give postDiv the class post
        //delete button to delete-btn
        //edit button to edit-btn

        postDiv.classList.add('post');
        deleteBtn.classList.add('delete-btn')
        editBtn.classList.add('edit-btn')
        // Fill in the title and content
        titleEl.textContent = post.title
        
        contentEl.textContent = post.content
        postDiv.appendChild(titleEl)
        postDiv.appendChild(contentEl)
        postDiv.appendChild(deleteBtn)
        postDiv.appendChild(editBtn)

        // need to show the post on the page using append child 
        postsContainer.appendChild(postDiv)



    });

}


showPosts()



//event listener for delete and edit button 

postsContainer.addEventListener('click', (event)=> {
    
    if(event.target.classList.contains('delete-btn')){
        const id = Number(event.target.dataset.id);
        for (let i = 0; i< allPosts.length; i++){
            if (allPosts[i].id===id){
                allPosts.splice(i,1)
                savePosts()
                showPosts()
                if (editingId === id) { // prevent editing and deleting at the same time error 

                    editingId = null;
                    // clear the form
                    form.reset()
                }
            }
        }
    }

    //if the edit button is pressed, find the post id
    // set the editingid to the post id 
    // put the content back into the form 
    if(event.target.classList.contains('edit-btn')){
        const id = Number(event.target.dataset.id);
        const post= allPosts.find(post => post.id=== id)
        titleInput.value = post.title
        contentInput.value = post.content
        editingId = id;
    }
})
