# Interactive Personal Blog Platform

## Description

A client-side blog built with HTML, CSS and JavaScript. You can create, view, edit and delete posts. 
The form checks that both a title and content are entered, and posts are saved in `localStorage` so they are still there after a refresh.

## How to Run

Open `index.html` in a web browser. No installation or server is needed.

## Reflection

I built the project one feature at a time: form validation, saving, displaying, deleting and then editing.

Some challenges I faced:

- **Reading input values:** I first stored the input elements in my post object instead of the typed text. Using `.value` fixed it.

- **Showing posts:**  used `appendChild` to put them on the page.

- **Buttons:** I used event delegation, with one listener on the posts container for both Edit and Delete.

- **Editing:** Submitting needed to know whether to create or update, so I added an `editingId` variable.

- **Delete while editing:** Deleting the post being edited caused a problem on submit, so I reset `editingId` and the form in that case.

## Known Issues

- There is no Cancel button while editing.
- The button still says "Add Post" while editing.
- Delete does not ask for confirmation.
- Posts are listed oldest first.
- The date shows when a post was created, without the time, doesn't show editing time 



