function calculateTip() {
	const bill = parseFloat(document.getElementById('bill-amount').value);
	const tip = parseFloat(document.getElementById('tip-percentage').value);
	const total = bill + (bill * tip / 100);
	document.getElementById('total').textContent = "$" + total.toFixed(2);
}

document.getElementById('calculate-btn').addEventListener('click', calculateTip);
