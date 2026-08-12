let imgBox = document.getElementById('imgBox');
let qrCode = document.getElementById('qrCode');
let qrInput = document.getElementById('qrInput');

function generateQRCode() {
	if (qrInput.value.trim() === '') {
		alert('Please enter a valid input');
		return;
	} else {
		qrCode.src =
			'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=' +
			qrInput.value;
		imgBox.classList.add('show');
	}
}
