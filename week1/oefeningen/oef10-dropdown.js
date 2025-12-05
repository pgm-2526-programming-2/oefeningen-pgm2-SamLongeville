const dropdownMenu = {
  label: "Dropdown",
  items: [
    "Item 1",
    "Item 2",
    {
      label: "Submenu 1",
      items: [
        "Subitem 1.1",
        "Subitem 1.2",
        {
          label: "Sub-submenu 1",
          items: ["Sub-subitem 1.1", "Sub-subitem 1.2", "Sub-subitem 1.3"],
        },
      ],
    },
    "Item 3",
    {
      label: "Submenu 2",
      items: ["Subitem 2.1", "Subitem 2.2"],
    },
  ],
};

function displayItem(menu) {
    const ul = document.createElement("ul");

    menu.items.forEach(item => {
        const li = document.createElement("li");

        if (typeof item === "string") {
            li.textContent = item;
        } else {
            li.textContent = item.label;

            li.appendChild(displayItem(item));
        }

        ul.appendChild
     });

     return ul
}



const dropdownContainer = document.getElementById("dropdown-container");
dropdownContainer.appendChild(generateDropdownHTML(dropdownMenu));