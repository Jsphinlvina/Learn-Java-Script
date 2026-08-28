/**
 * TaskMaster - A simple todo list application
 *
 * This JavaScript file contains the functionality for the TaskMaster app.
 * It allows users to create, mark complete, and delete tasks.
 */

// Global variables for application state
var tasks = [];
var currentFilter = 'all';

// Global variables for DOM elements
var taskForm;
var taskInput;
var taskPriority;
var taskDate;
var taskList;
var itemsLeft;
var filterButtons;

/**
 * Updates the document title with task count
 */
function updateDocumentTitle() {
	document.title = 'TaskMaster - ' + tasks.length + ' Tasks';
}

/**
 * Updates the displayed task count
 */
function updateTaskCount() {
	itemsLeft.textContent = tasks.length;
	updateDocumentTitle();
}

/**
 * Validates task description
 * @param {string} description - The task description to validate
 * @returns {boolean} - Whether the description is valid
 */
function isValidTaskDescription(description) {
	return description !== '' && description.length >= 3;
}

/**
 * Creates a new task object
 * @param {string} description - The task description
 * @param {string} priority - The task priority
 * @param {string} date - The due date
 * @returns {Object} - The new task object
 */
function createTaskObject(description, priority, date) {
	return {
		id: Date.now(),
		description: description,
		priority: priority,
		date: date,
		completed: false,
	};
}

/**
 * Renders a single task element
 * @param {Object} taskData - The task data object
 * @returns {HTMLElement} - The created task list item
 */
function renderTaskElement(taskData) {
	// Create the list item element
	var li = document.createElement('li');
	li.className = 'task-item';

	// Add the priority class
	li.classList.add('task-item-' + taskData.priority);

	// Create and add the checkbox
	var checkbox = document.createElement('input');
	checkbox.type = 'checkbox';
	checkbox.className = 'task-checkbox';
	li.appendChild(checkbox);

	// Create and add the content container
	var content = document.createElement('div');
	content.className = 'task-content';

	// Add task title
	var title = document.createElement('p');
	title.className = 'task-text';
	title.textContent = taskData.description;
	content.appendChild(title);

	// Add task details
	var details = document.createElement('small');
	details.className = 'task-details';
	details.textContent =
		'Priority: ' + taskData.priority + ' | Due: ' + taskData.date;
	content.appendChild(details);

	// Add content to the list item
	li.appendChild(content);

	// Add delete button
	var deleteBtn = document.createElement('button');
	deleteBtn.className = 'delete-btn';
	deleteBtn.textContent = 'Delete';
	li.appendChild(deleteBtn);

	return li;
}

/**
 * Renders all tasks in the tasks array
 */
function renderTasks() {
	// Clear existing tasks from the DOM
	taskList.innerHTML = '';

	// Render each task
	for (var i = 0; i < tasks.length; i++) {
		var taskElement = renderTaskElement(tasks[i]);
		taskList.appendChild(taskElement);
	}

	// Update task count
	updateTaskCount();
}

/**
 * Handle filter button clicks
 * @param {Event} e - The click event
 */
function handleFilterClick(e) {
	// Check if a filter button was clicked
	if (e.target.classList.contains('filter-btn')) {
		// Get the filter type from the data-filter attribute
		var filterType = e.target.getAttribute('data-filter');

		// Update the current filter
		currentFilter = filterType;

		// Update the active class on filter buttons
		for (var i = 0; i < filterButtons.length; i++) {
			filterButtons[i].classList.remove('active');
		}
		e.target.classList.add('active');

		console.log('Filter changed to:', filterType);

		// We'll implement actual filtering in a future lab
	}
}

/**
 * Handle task form submission
 * @param {Event} e - The form submission event
 */
function handleFormSubmit(e) {
	e.preventDefault();

	// Get form data
	var description = taskInput.value.trim();
	var priority = taskPriority.value;
	var date = taskDate.value;

	// Validate description
	if (!isValidTaskDescription(description)) {
		alert('Please enter a task description (at least 3 characters)');
		taskInput.focus();
		return;
	}

	// Create new task object
	var newTask = createTaskObject(description, priority, date);

	// Add to tasks array
	tasks.push(newTask);

	// Render all tasks
	renderTasks();

	console.log('Task added:', newTask);
	console.log('Total tasks:', tasks.length);

	// Reset form
	taskForm.reset();
}

/**
 * Initialize the application
 */
function initApp() {
	console.log('Initializing Task Manager app');

	// Select form elements
	taskForm = document.getElementById('task-form');
	taskInput = document.getElementById('task-input');
	taskPriority = document.getElementById('task-priority');
	taskDate = document.getElementById('task-date');

	// Select task list elements
	taskList = document.getElementById('task-list');
	itemsLeft = document.getElementById('items-left');

	// Select all filter buttons
	filterButtons = document.querySelectorAll('.filter-btn');

	// Add event listeners
	taskForm.addEventListener('submit', handleFormSubmit);
	document.querySelector('nav').addEventListener('click', handleFilterClick);

	// Render tasks (will be empty initially)
	renderTasks();

	// Update the document title
	updateDocumentTitle();

	console.log('Task Manager app initialized');
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);
