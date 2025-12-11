const addTodoBtn = document.getElementById('add-todo-btn');
const todoFormModal = document.getElementById('todo-form-modal');
const closeFormBtn = document.getElementById('close-form-btn'); 
const submitTaskBtn = document.getElementById('submit-task-btn');
const completedBtn = document.getElementById('completed-btn');
const deleteAllBtn = document.getElementById('delete-all-btn'); 

const completedModal = document.getElementById('completed-modal');
const closeCompletedBtn = document.getElementById('close-completed-btn');

const taskTextarea = document.getElementById('task-textarea');
const taskDate = document.getElementById('task-date');
const taskPriority = document.getElementById('task-priority');

const filterDateInput = document.getElementById('filter-date');
const resetFilterBtn = document.getElementById('reset-filter-btn');

const taskListTodo = document.getElementById('task-list-todo');
const taskListDoneModal = document.getElementById('task-list-done-modal'); 

function showTime() {
    const date = new Date();
    const options = { 
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit',
        hour12: false 
    };
    
    let formattedDateTime = date.toLocaleDateString('id-ID', options); 

    formattedDateTime = formattedDateTime.replace('pukul', '').trim();
    formattedDateTime = formattedDateTime.replace(/\./g, ':'); 

    document.getElementById("current-time").innerHTML = formattedDateTime;
}

showTime(); 
setInterval(showTime, 1000); 



function openModal() {
    todoFormModal.classList.add('visible');
}

function closeModal() {
    todoFormModal.classList.remove('visible');
    taskTextarea.value = '';
    taskDate.value = '';
    taskPriority.value = 'Medium';
}

function openCompletedModal() {
    taskListDoneModal.innerHTML = '';

    const completedTasks = document.querySelectorAll('#task-list-todo .task-item.checked');

    if (completedTasks.length === 0) {
        taskListDoneModal.innerHTML = '<li style="list-style: none; padding: 10px; color: #6c757d;">Tidak ada tugas yang selesai.</li>';
    } else {
        completedTasks.forEach(task => {
            const clonedTask = task.cloneNode(true); 
            
            clonedTask.querySelector('.delete-btn')?.remove();
            clonedTask.querySelector('.task-checkbox')?.remove(); 
            clonedTask.classList.remove('checked'); 
            
            taskListDoneModal.appendChild(clonedTask);
        });
    }

    completedModal.classList.add('visible');
}

function closeCompletedModal() {
    completedModal.classList.remove('visible');
}

function addTask() {
    const taskText = taskTextarea.value.trim();
    const deadline = taskDate.value; 
    const priority = taskPriority.value; 

    if (taskText === "") {
        alert("Tugas tidak boleh kosong!");
        return;
    }

    const listItem = document.createElement('li');
    listItem.classList.add('task-item', `priority-${priority.toLowerCase()}`);
    
    listItem.dataset.status = 'todo'; 
    listItem.dataset.deadline = deadline;

    listItem.innerHTML = `
        <div class="task-left-section">
            <input type="checkbox" class="task-checkbox">
            
            <div class="task-details">
                <span class="task-text">${taskText}</span>
                
                <span class="task-deadline">
                    Deadline: ${deadline || 'Tidak Ada'}
                </span>
            </div>
        </div>
        
        <div class="task-right-section">
            <span class="task-priority">${priority}</span>
            
            <button class="delete-btn">Hapus</button>
        </div>
    `;

    const checkbox = listItem.querySelector('.task-checkbox');
    checkbox.addEventListener('change', toggleTaskStatus); 
    
    const deleteBtn = listItem.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', deleteTask); 

    taskListTodo.appendChild(listItem);
    
    checkTaskCount(); 

    closeModal();
}

function toggleTaskStatus(event) {
    const checkbox = event.target;
    const listItem = checkbox.closest('.task-item');

    if (checkbox.checked) {
        listItem.classList.add('checked');
        listItem.dataset.status = 'done';
    } else {
        listItem.classList.remove('checked');
        listItem.dataset.status = 'todo';
    }
}

function deleteTask(event) {
    const listItem = event.target.closest('.task-item');
    listItem.remove();

    checkTaskCount(); 
}

function deleteAllTasks() {
    const confirmation = confirm("Apakah Anda yakin ingin menghapus SEMUA tugas dari daftar?");
    
    if (confirmation) {
        taskListTodo.innerHTML = '';
        checkTaskCount();
        filterTasksByDate(); 
    }
}

function checkTaskCount() {
    const taskCount = taskListTodo.children.length;
    
    if (taskCount > 0) {
        deleteAllBtn.classList.remove('hidden');
    } else {
        deleteAllBtn.classList.add('hidden');
    }
}

function filterTasksByDate() {
    const filterValue = filterDateInput.value; 
    const allTasks = taskListTodo.querySelectorAll('.task-item');

    allTasks.forEach(task => {
        const taskDeadline = task.dataset.deadline; 

        if (filterValue === "") {
            task.style.display = 'flex';
        } else if (taskDeadline === filterValue) {
            task.style.display = 'flex';
        } else {
            task.style.display = 'none';
        }
    });
}
checkTaskCount();

addTodoBtn.addEventListener('click', openModal);
submitTaskBtn.addEventListener('click', addTask); 
closeFormBtn.addEventListener('click', closeModal); 
deleteAllBtn.addEventListener('click', deleteAllTasks);
completedBtn.addEventListener('click', openCompletedModal); 
closeCompletedBtn.addEventListener('click', closeCompletedModal);
filterDateInput.addEventListener('change', filterTasksByDate);
resetFilterBtn.addEventListener('click', function() {
    filterDateInput.value = ''; 
    filterTasksByDate();       
});


completedModal.addEventListener('click', function(e) {
    if (e.target === completedModal) {
        closeCompletedModal();
    }
});

todoFormModal.addEventListener('click', function(e) {
    if (e.target === todoFormModal) {
        closeModal();
    }
});