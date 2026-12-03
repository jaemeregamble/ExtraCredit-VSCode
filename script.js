const detailsButton = document.querySelector("#details-button");
const details = document.querySelector("#details");

// J1: Select the form, name input, email input, event dropdown,
// and message paragraph. Use meaningful variable names.
const interestForm = document.querySelector("#interest-form");
const nameInput = document.querySelector("#student-name");
const emailInput = document.querySelector("#student-email");
const eventSelect = document.querySelector("#event");
const messageParagraph = document.querySelector("#message");

// J2: Correct the event type below so the button responds to a click.
detailsButton.addEventListener("click", function () {
  // J3: Write an if/else statement that checks details.hidden.
  // If hidden, show the paragraph and change the button text to Hide event details.
  // Otherwise, hide the paragraph and change the text to Show event details.
  // Use the hidden property (true or false) and textContent.
  if (details.hidden) {
    details.hidden = false;
    detailsButton.textContent = "Hide event details";
  } else {
    details.hidden = true;
    detailsButton.textContent = "Show event details";
  }
});

// J4: Write a submit event listener for the form.
interestForm.addEventListener("submit", function (event) {
  // Inside its callback, complete J5-J9:
  // J5: Prevent the default form submission.
  event.preventDefault();

  // J6: Retrieve the name, email and selected event values.
  // Use trim() on the name and email to remove surrounding whitespace.
  const studentName = nameInput.value.trim();
  const studentEmail = emailInput.value.trim();
  const selectedEvent = eventSelect.value;

  // J7: Check whether any of the three values are empty.
  // If so, display an appropriate error message.
  if (!studentName || !studentEmail || !selectedEvent) {
    messageParagraph.textContent = "Please fill out your name, email, and select an event.";
    return;
  }

  // J8: Otherwise, check whether the email is invalid.
  // Hint: the email input's validity.valid property is true for a valid format.
  // Display an appropriate error message if invalid.
  if (!emailInput.validity.valid) {
    messageParagraph.textContent = "Please enter a valid email address.";
    return;
  }

  // J9: Otherwise, display a personalized confirmation using the name and event.
  // Use textContent for all messages. Close the listener correctly.
  messageParagraph.textContent = `Thanks, ${studentName}! You expressed interest in ${selectedEvent}.`;
});