const STORAGE_KEY = 'shoppingListItems';
const form = document.getElementById('addItemForm');
const itemNameInput = document.getElementById('itemName');
const itemQuantityInput = document.getElementById('itemQuantity');
const shoppingList = document.getElementById('shoppingList');
const savedCount = document.getElementById('savedCount');
const clearAllButton = document.getElementById('clearAllButton');

function loadItems() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
}

function saveItems(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  updateSummary(items);
}

function updateSummary(items) {
  const count = items.length;
  savedCount.textContent = `${count} item${count === 1 ? '' : 's'} salvos`;
}

function createItemElement(item) {
  const li = document.createElement('li');

  const info = document.createElement('div');
  info.className = 'item-info';
  info.innerHTML = `<strong>${item.name}</strong><span> Quantidade: ${item.quantity}</span>`;

  const removeButton = document.createElement('button');
  removeButton.className = 'btn remove-button';
  removeButton.type = 'button';
  removeButton.textContent = 'Remover';
  removeButton.addEventListener('click', () => removeItem(item.id));

  li.appendChild(info);
  li.appendChild(removeButton);

  return li;
}

function renderList() {
  const items = loadItems();
  shoppingList.innerHTML = '';

  if (items.length === 0) {
    const emptyMessage = document.createElement('li');
    emptyMessage.textContent = 'Sua lista está vazia. Adicione um item acima.';
    emptyMessage.style.color = '#6b7280';
    emptyMessage.style.fontStyle = 'italic';
    shoppingList.appendChild(emptyMessage);
  } else {
    items.forEach((item) => shoppingList.appendChild(createItemElement(item)));
  }

  updateSummary(items);
}

function addItem(name, quantity) {
  const items = loadItems();
  const newItem = {
    id: Date.now().toString(),
    name: name.trim(),
    quantity: Number(quantity),
  };

  items.push(newItem);
  saveItems(items);
  renderList();
}

function removeItem(itemId) {
  const items = loadItems().filter((item) => item.id !== itemId);
  saveItems(items);
  renderList();
}

function clearAllItems() {
  localStorage.removeItem(STORAGE_KEY);
  renderList();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = itemNameInput.value;
  const quantity = itemQuantityInput.value;

  if (!name.trim() || Number(quantity) <= 0) {
    return;
  }

  addItem(name, quantity);
  form.reset();
  itemQuantityInput.value = '1';
  itemNameInput.focus();
});

clearAllButton.addEventListener('click', () => {
  if (confirm('Tem certeza que deseja limpar toda a lista?')) {
    clearAllItems();
  }
});

renderList();
