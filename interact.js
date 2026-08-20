// Changing the Body Element Background Color
const coloringBtns = document.querySelectorAll('.resize-btns button');

const container = document.querySelector('.container');

const arrColors = ['coloring-body-blue', 'coloring-body-red', 'coloring-body-yellow', 'coloring-body-green'];

coloringBtns.forEach((btn, i) => {
  btn.addEventListener('click', function () {
    return ((color) => {
      document.body.className = color;
    })(arrColors[i])
  })
})

// Add Task to the List
const taskInput = document.querySelector('#new-task');
const addTask = document.querySelector('#add-task');
const taskList = document.querySelector('#task-list');


function taskCommit () {
  let inputText = taskInput.value;
  if (inputText === '') return 
  
  // Create Task Element
  const taskElement = document.createElement('li');
  taskList.append(taskElement);
  taskElement.classList.add('add-animate');

  // Create Input - Checkbox inside Task Element
  const checkbox = document.createElement('input');
  checkbox.setAttribute('type', 'checkbox');
  const randomInt = Math.round(Math.random()*10);
  taskElement.append(checkbox);

  // Create label inside Task Element
  const label = document.createElement('label');
  label.textContent = inputText;
  label.style.textTransform = 'capitalize';
  label.className = 'task-text';
  taskElement.append(label);

  // Create Edit Button
  const editBtn = document.createElement('button');
  editBtn.className = 'edit';
  editBtn.textContent = 'Edit';
  taskElement.append(editBtn);

  // Add Edit Event 
  editBtn.addEventListener('click', () => {
    editBtn.textContent = 'Save';
    label.setAttribute('contenteditable', 'true');
    label.focus();
  })

  // Create Delete Button
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.className = 'delete';
  taskElement.append(deleteBtn);

  // Add Delete Event
  function removeTask () {
    taskElement.classList.add('remove-animate');
    setTimeout(() => {
      taskElement.remove();
    }, 300);
  }
  deleteBtn.addEventListener('click', removeTask);

  // Evacuate Input text
  console.log(inputText);
  taskInput.value = '';
}

addTask.addEventListener('click', taskCommit);



