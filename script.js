document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const deadlineInput = document.getElementById('deadline-input');
    const addTaskButton = document.getElementById('add-task');
    const taskList = document.getElementById('task-list');
    const emptyImage = document.getElementById('empty-image');
    const form = document.getElementById('todo-form');

    
    const addTask = (taskText, deadline) => {
        const li = document.createElement('li');
        const taskContent = document.createElement('div');
        taskContent.classList.add('task-content');

        taskContent.innerHTML = `
            <span>${taskText} (Due: ${deadline})</span>
            <button class="delete-btn"><i class="fa-solid fa-trash"></i></button>
        `;
        
        li.appendChild(taskContent);
        
        li.addEventListener('click', () => {
            li.classList.toggle('completed');
        });

    
        const deleteButton = li.querySelector('.delete-btn');
        deleteButton.addEventListener('click', (e) => {
            e.stopPropagation();
            li.remove();
            checkEmpty();
        });

        taskList.appendChild(li);
        checkEmpty();
    };


    const checkEmpty = () => {
        if (taskList.children.length === 0) {
            emptyImage.style.display = 'block';
        } else {
            emptyImage.style.display = 'none';
        }
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const taskText = taskInput.value.trim();
        const deadline = deadlineInput.value.trim();

        if (taskText && deadline) {
            addTask(taskText, deadline);
            taskInput.value = '';  
            deadlineInput.value = '';
        }
    });
});