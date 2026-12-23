
const list = document.getElementById("infi-list");

// Add 10 list items by default
for (let i = 1; i <= 10; i++) {
    const li = document.createElement("li");
    li.textContent = `List Item ${i}`;
    list.appendChild(li);
}

let count = 10;
let isLoading = false;

// Detect when user reaches the end
window.addEventListener("scroll", function () {

    if (
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 10
        && !isLoading
    ) {
        isLoading = true;

        // Add 2 new list items
        for (let i = 1; i <= 2; i++) {
            count++;

            const li = document.createElement("li");
            li.textContent = `List Item ${count}`;

            list.appendChild(li);
        }

        isLoading = false;
    }

});
