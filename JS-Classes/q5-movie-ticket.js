const ticketForm = document.getElementById("ticket-form");
const ticketNameInput = document.getElementById("ticket-name");
const ticketEmailInput = document.getElementById("ticket-email");
const ticketSeatsInput = document.getElementById("ticket-seats");
const ticketNameError = document.getElementById("ticket-name-error");
const ticketEmailError = document.getElementById("ticket-email-error");
const ticketSeatsError = document.getElementById("ticket-seats-error");
const ticketResult = document.getElementById("ticket-result");

const ticketNameRegex = /^[A-Za-z\s]+$/;
const ticketEmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const seatsRegex = /^(10|[1-9])$/;

const setTicketValidity = (input, errorElement, isValid, message) => {
  if (isValid) {
    input.style.borderColor = "green";
    errorElement.textContent = "";
  } else {
    input.style.borderColor = "red";
    errorElement.textContent = message;
  }
};

if (ticketForm) {
  ticketForm.addEventListener("submit", event => {
    event.preventDefault();

    const nameValue = ticketNameInput.value.trim();
    const emailValue = ticketEmailInput.value.trim();
    const seatsValue = ticketSeatsInput.value.trim();

    const isNameValid = ticketNameRegex.test(nameValue);
    const isEmailValid = ticketEmailRegex.test(emailValue);
    const isSeatsValid = seatsRegex.test(seatsValue);

    setTicketValidity(ticketNameInput, ticketNameError, isNameValid, "Name must contain alphabets only.");
    setTicketValidity(ticketEmailInput, ticketEmailError, isEmailValid, "Enter a valid email address.");
    setTicketValidity(ticketSeatsInput, ticketSeatsError, isSeatsValid, "Seats must be between 1 and 10.");

    if (isNameValid && isEmailValid && isSeatsValid) {
      const booking = {
        name: nameValue,
        email: emailValue,
        seats: Number(seatsValue)
      };
      if (ticketResult) {
        ticketResult.textContent = `Ticket booked for ${booking.name} (${booking.email}), Seats: ${booking.seats}`;
      }
    }
  });
}
