const formInput = document.getElementById('item-input');
const addBtn = document.querySelector('.btn');
const filter = document.getElementById('filter');
const itemsList = document.getElementById('item-list');
const clearBtn = document.getElementById('clear');

// Utility creators
function createBtn(classes) {
    const btn = document.createElement('button');
    btn.classList = classes;
    return btn;
}

function createIcon(classes) {
    const icon = document.createElement('i');
    icon.classList = classes;
    return icon;
}

// Displaying Stored Items
function displayItems() {
    const items = getItemsFromStorage();
    items.forEach(item => addItemToDOM(item));
}

// Add Item
function addItem(e) {
    e.preventDefault();

    const value = formInput.value.trim();
    if (!value) {
        formInput.value = '';
        return;
    }

    const exists = Array.from(itemsList.querySelectorAll('li')).some(
        item => item.firstChild.nodeValue.trim() === value
    );

    if (exists) {
        alert('Item already exists!');
        formInput.value = '';
        return;
    }

    addItemToLocalStorage(value);
    addItemToDOM(value);
}

// Local Storage
function getItemsFromStorage() {
    const items = localStorage.getItem('items');
    return items ? JSON.parse(items) : [];
}

function addItemToLocalStorage(item) {
    const items = getItemsFromStorage();
    items.push(item);
    localStorage.setItem('items', JSON.stringify(items));
}

// DOM Manipulation
function addItemToDOM(item) {
    const newItem = document.createElement('li');
    const name = document.createTextNode(item);

    const btn = createBtn('remove-item btn-link text-red');
    const icon = createIcon('fa-solid fa-xmark');
    btn.appendChild(icon);

    newItem.appendChild(name);
    newItem.appendChild(btn);

    itemsList.insertBefore(newItem, itemsList.lastElementChild);
    formInput.value = '';
    resetUI();
}

// Remove Item
function removeItem(e) {
    if (e.target.parentNode.classList.contains('remove-item')) {
        let items = getItemsFromStorage();

        items = items.filter(
            item => item !== e.target.parentNode.parentNode.textContent
        );

        if (items.length) {
            localStorage.setItem('items', JSON.stringify(items));
        } else {
            localStorage.removeItem('items');
        }

        e.target.parentNode.parentNode.remove();
        resetUI();
    }
}

// Clear Items
function clearItems() {
    localStorage.removeItem('items');
    itemsList.querySelectorAll('li').forEach(item => item.remove());
    resetUI();
}

// Filter Items
function filterItems(e) {
    const text = e.target.value.toLowerCase();

    itemsList.querySelectorAll('li').forEach(item => {
        const name = item.firstChild.textContent.toLowerCase();
        item.style.display = name.includes(text) ? 'flex' : 'none';
    });
}

// Resetting UI
function resetUI() {
    const hasItems = itemsList.querySelectorAll('li').length > 0;
    filter.style.display = hasItems ? 'block' : 'none';
    clearBtn.style.display = hasItems ? 'block' : 'none';
}

// Init
function init() {
    // Event Listeners
    addBtn.addEventListener('click', addItem);
    itemsList.addEventListener('click', removeItem);
    clearBtn.addEventListener('click', clearItems);
    filter.addEventListener('input', filterItems);

    // Toggle outline on form input
    formInput.addEventListener('focus', e => {
        e.target.style.outline = '1px solid green';
    });
    formInput.addEventListener('blur', e => {
        e.target.style.outline = 'none';
    });

    document.addEventListener('DOMContentLoaded', displayItems);

    resetUI();
}

init();