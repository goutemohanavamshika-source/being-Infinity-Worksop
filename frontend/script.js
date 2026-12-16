
// John and Jane details for Toggle User
const users = [
    {
        name: "John Doe",
        gender: "Male",
        image: "images/john.webp"
    },
    {
        name: "Jane Doe",
        gender: "Female",
        image: "images/jane.webp"
    }
];

const profiles = document.querySelectorAll(".profile");

profiles.forEach(function(profile) {

    const name = profile.querySelector(".user-name");
    const gender = profile.querySelector(".user-gender");
    const image = profile.querySelector(".user-image");

    const toggleBtn = profile.querySelector(".toggle-btn");
    const randomBtn = profile.querySelector(".random-btn");

    // Update profile details
    function updateProfile(user) {
        name.textContent = user.name;
        gender.textContent = user.gender;
        image.src = user.image;
        image.alt = user.name;
    }

    // Toggle only between John and Jane
    toggleBtn.addEventListener("click", function() {

        const currentUser = users.find(function(user) {
            return user.name === name.textContent;
        });

        const nextUser = currentUser && currentUser.name === "John Doe"
            ? users[1]
            : users[0];

        updateProfile(nextUser);
    });

    // Fetch a completely random person
    randomBtn.addEventListener("click", async function() {

        try {
            const response = await fetch("https://randomuser.me/api/");

            const data = await response.json();

            const person = data.results[0];

            name.textContent = person.name.first + " " + person.name.last;
            gender.textContent = person.gender;
            image.src = person.picture.large;
            image.alt = person.name.first;

        } catch (error) {
            alert("Unable to fetch random user. Please try again.");
            console.log(error);
        }
    });

});
