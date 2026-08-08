const form = document.getElementById("userForm");
const message = document.getElementById("message");

form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const dob = document.getElementById("dob").value;
    const email = document.getElementById("email").value;

    const userData = {
        name,
        dob,
        email
    };

    try {

        const response = await fetch("/api/users", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(userData)
        });

        const data = await response.json();

        if (response.ok) {

            message.textContent = "User saved successfully!";

            form.reset();

        } else {

            message.textContent = data.message;

        }

    } catch (error) {

        console.error(error);

        message.textContent = "Something went wrong.";

    }

});