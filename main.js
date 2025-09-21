window.addEventListener('load', () => {
    let input = document.querySelector('.form__input');
    let form  = document.querySelector('.main__form');
    let list = document.querySelector('.form__list');

    let loadList = () => {
        let tasks = JSON.parse(localStorage.getItem('tasks'));

        if(tasks) {
            tasks.forEach(task => {
                addTask(task.text, task.completed);
            });
        }
    }


    //Gurdar en el localStorage
    let saveAndUpdate = () => {
        let allTask = document.querySelectorAll('.list__task');

        let newTasks = [];

        allTask.forEach(item => {
            let task = item.querySelector('.task__text');
            let check = item.querySelector('.task__check');

            let taskObj = {
                text: task.innerText,
                completed: check.checked
            }

            newTasks.push(taskObj)
        });

        localStorage.setItem('tasks', JSON.stringify(newTasks));

    }

    let deleteTask = (task) => {
        task.remove();
    }

    let addTask = (task, completed = false) => {

        if(task.trim() != '') {

            // Se hace con createElement para poder luego acceder a su botón de eliminar para hacer la funcionalidad
            let item = document.createElement('li');
            item.classList.add('list__item');

            item.innerHTML += (`
                <div class="list__task">
                    <input type="checkbox" class="task__check" id="task_1" ${completed ? "checked" : ""}/>
                    <p class="task__text">${task}</p>
                </div>
                <i class="fa-solid fa-trash list__delete"></i>
            `);

            // si la tarea está completa se añade esta clase
            if(task && completed) {
                item.classList.add('list__item--completed');
            }

            list.appendChild(item);
            saveAndUpdate();
            input.value = "";

           let btnDelete = item.querySelector('.list__delete');

           btnDelete.addEventListener('click', () => {
                deleteTask(item);
                saveAndUpdate();
           })

           let checkbox = item.querySelector('.task__check');
           checkbox.addEventListener('change', () => {
                item.classList.toggle('list__item--completed');
                saveAndUpdate();
           })
        }
    }

    // con el submit te muestra dando al enter lo que hayas escrito en el input
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        let task = input.value;

        addTask(task);
    })

    loadList();
})