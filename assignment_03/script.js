let subtotal = 0;
subtotalE = document.getElementById('subtotal');

document.addEventListener('click', (a) => {
    item = a.target.closest('.item[data-price]');
    price = Number(item.dataset.price);
    subtotal = subtotal + price;
    subtotalE.textContent = "Subtotal: $" + subtotal.toFixed(2);
} )
