const itemForm = document.getElementById("itemForm");
const menuList = document.getElementById("menuList");

const cafeName = document.getElementById("cafeName");
const tagline = document.getElementById("tagline");

const previewCafeName = document.getElementById("previewCafeName");
const previewTagline = document.getElementById("previewTagline");

const statusText = document.getElementById("status");
const printBtn = document.getElementById("printBtn");


// LOAD SAVED MENU
let items = JSON.parse(localStorage.getItem("cafeMenuItems")) || [];


// SAVE MENU
function saveMenu() {
    localStorage.setItem("cafeMenuItems", JSON.stringify(items));
}


// DISPLAY MENU
function renderMenu() {

    previewCafeName.textContent = cafeName.value.trim() || "My Cafe";
    previewTagline.textContent = tagline.value.trim() || "Welcome to our cafe";

    menuList.innerHTML = "";

    if (items.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty";
        emptyMessage.textContent =
            "Your menu is waiting for its first delicious item.";

        menuList.appendChild(emptyMessage);

        return;
    }

    // GET UNIQUE CATEGORIES
    const categories = [...new Set(items.map(item => item.category))];

    categories.forEach(category => {

        const heading = document.createElement("h3");

        heading.className = "category-title";
        heading.textContent = category;

        menuList.appendChild(heading);

        items.forEach((item, index) => {

            if (item.category !== category) return;

            // MENU ITEM ROW
            const row = document.createElement("div");
            row.className = "menu-item";

            // ITEM DETAILS
            const details = document.createElement("div");

            const name = document.createElement("div");
            name.className = "item-name";
            name.textContent = item.name;

            const description = document.createElement("p");
            description.className = "item-description";
            description.textContent = item.description;

            details.append(name, description);

            // PRICE
            const right = document.createElement("div");
            right.className = "item-price";

            right.appendChild(
                document.createTextNode(`₹${item.price}`)
            );

            // REMOVE BUTTON
            const remove = document.createElement("button");

            remove.className = "remove-btn";
            remove.type = "button";
            remove.textContent = "Remove";

            remove.setAttribute(
                "aria-label",
                `Remove ${item.name}`
            );

            remove.addEventListener("click", () => {

                items.splice(index, 1);

                saveMenu();
                renderMenu();

                statusText.textContent = "Item removed successfully.";
            });

            right.appendChild(remove);

            row.append(details, right);

            menuList.appendChild(row);

        });

    });

}


// ADD NEW MENU ITEM
itemForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("itemName").value.trim();

    const category = document.getElementById("category").value;

    const price = Number(document.getElementById("price").value);

    const description =
        document.getElementById("description").value.trim();


    // VALIDATION
    if (!name || !Number.isFinite(price) || price < 0) {

        statusText.textContent =
            "Please enter a valid item name and price.";

        return;
    }


    // ADD ITEM TO ARRAY
    const newItem = {
        name: name,
        category: category,
        price: price,
        description: description
    };

    items.push(newItem);


    // SAVE AND UPDATE PREVIEW
    saveMenu();
    renderMenu();

    itemForm.reset();

    statusText.textContent = "Your item was added successfully!";

});


// UPDATE CAFE NAME
cafeName.addEventListener("input", renderMenu);


// UPDATE TAGLINE
tagline.addEventListener("input", renderMenu);


// PRINT / SAVE AS PDF
printBtn.addEventListener("click", function () {
    window.print();
});


// SHOW SAVED MENU WHEN PAGE LOADS
renderMenu();