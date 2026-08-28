//Task 1
// Get references to our elements
const messageElement = document.getElementById('message');
const nameElement = document.getElementById('name');
const updateButton = document.getElementById('update-button');

// Initial content
messageElement.textContent = 'Welcome to our website!';
nameElement.textContent = 'Guest';

// Add event listener to update the content
updateButton.addEventListener('click', function () {
	// Update the message
	messageElement.textContent = 'Thanks for visiting our website!';

	// Update the name
	nameElement.textContent = 'Valued Customer';

	this.textContent = 'Updated'; // Change button text after click

	// Log a message
	console.log('Content updated!');
});
//Put your code for Task 2 below this line

// Get references to our elements
const taskItem = document.getElementById('task-item');
const toggleButton = document.getElementById('toggle-button');
const statusElement = document.getElementById('status-text');

// Add event listener to toggle the complete state
toggleButton.addEventListener('click', function () {
	taskItem.classList.toggle('completed');

	if (taskItem.classList.contains('completed')) {
		statusElement.textContent = 'Status: Completed';
		statusElement.style.color = 'green';
	} else {
		statusElement.textContent = 'Status: Pending';
		statusElement.style.color = 'red';
	}

	console.log('Task state toggled!');
});

// Get references to our elements for Task 3
const profileImage = document.getElementById('profile-image');
const imageCaption = document.getElementById('image-caption');
const imageToggle = document.getElementById('image-toggle');

// Set initial state
let currentImageIndex = 0;
const imageSources = [
	'https://via.placeholder.com/150/FF5733/FFFFFF?text=Image+1',
	'https://via.placeholder.com/150/33FF57/FFFFFF?text=Image+2',
	'https://via.placeholder.com/150/3357FF/FFFFFF?text=Image+3',
];

const borderImage = ['red', 'green', 'blue'];

function updateImage() {
	profileImage.src = imageSources[currentImageIndex];
	profileImage.alt = `Profile Image #${currentImageIndex + 1}`;
	imageCaption.textContent = `This is profile image ${currentImageIndex + 1}`;
	profileImage.style.borderColor = borderImage[currentImageIndex];
}

imageToggle.addEventListener('click', function () {
	currentImageIndex = (currentImageIndex + 1) % imageSources.length;
	updateImage();
	console.log('Image updated!');
});

updateImage(); // Initialize the image on page load
