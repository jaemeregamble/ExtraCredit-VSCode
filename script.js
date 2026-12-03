const detailsButton = document.querySelector("#details-button");
const details = document.querySelector("#details");

// J1: Select the form, name input, email input, event dropdown,
// and message paragraph. Use meaningful variable names.

// J2: Correct the event type below so the button responds to a click.
detailsButton.addEventListener("change", function() {
    // J3: Write an if/else statement that checks details.hidden.
    // If hidden, show the paragraph and change the button text to Hide event details.
    // Otherwise, hide the paragraph and change the text to Show event details.
    // Use the hidden property (true or false) and textContent.
});

// J4: Write a submit event listener for the form.
// Inside its callback, complete J5-J9:
// J5: Prevent the default form submission.
// J6: Retrieve the name, email and selected event values.
//     Use trim() on the name and email to remove surrounding whitespace.
// J7: Check whether any of the three values are empty.
//     If so, display an appropriate error message.
// J8: Otherwise, check whether the email is invalid.
//     Hint: the email input's validity.valid property is true for a valid format.
//     Display an appropriate error message if invalid.
// J9: Otherwise, display a personalized confirmation using the name and event.
//     Use textContent for all messages. Close the listener correctly.
