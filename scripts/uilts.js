import { AppElement, getCheckbox, getDeletIcons, inputElement, TaskListElement } from "./elemens";

const toogleDarkMode = () => {
  AppElement?.classList.toggle('App--isDark');
  savaToDB('darkModeFlag', AppElement?.classList.contains('App--isDark'));
};

const fatchData = (key) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : false;
};

const renderTaskList = (tasks) => {
  let taskList = '';
  tasks.forEach((task) => {
    taskList += `
    <li class="TaskList__taskContent${task.isCompleted ? ' TaskList__taskContent--isActive' : ''}">
          <div class='TaskList__checkbox' tabindex="0" role="button">
            <img class='TaskList__checkboxImg' src="./assets/icon-checkmark.svg" alt="checkmark" />
          </div>
          <div class='TaskList__valueContent'>
            <p class='TaskList__value'>
              ${task.value}
            </p>
            <img src="./assets/icon-basket.svg"
                class='TaskList__deleteIcon'
                alt="basket-icon"
            />
          </div>
        </li>`;
  });
  TaskListElement.innerHTML = taskList;
  inputElement.value = '';
};

const initTaskListeners = () => {
  getDeletIcons().forEach((icon, index) => {
    icon.addEventListener('click', (e) => deletTasks(e, index));
  });
  getCheckbox().forEach((box, index) => {
    box.addEventListener('click', (e) => toogleTask(e, index));
    box.addEventListener('keydown', (e) => e.key === 'Enter' && toogleTask(e, index));
  });
};

const addTask = (e) => {
  e.preventDefault();
  const taskValue = inputElement.value;

  if (!taskValue) return;

  const task = {
    value: taskValue,
    isCompleted: false,
  };

  const tasks = fatchData('tasks') || [];

  tasks.push(task);

  savaToDB('tasks', tasks);

  initTaskList(tasks);
};

const savaToDB = (key, bata) => {
  localStorage.setItem(key, JSON.stringify(bata));
};

const deletTasks = (e, index) => {
  const answer = confirm('هل انت متاكد من حذف المهمه؟');
  if (answer === false) return;
  const tasks = fatchData('tasks');
  tasks.splice(index, 1);
  savaToDB('tasks', tasks);
  initTaskList(tasks);
};

const initDataOnStartUp = () => {
  fatchData('darkModeFlag') && toogleDarkMode();
  initTaskList(fatchData('tasks'));
};

const tasksElement = () => {
  TaskListElement.innerHTML = `<li class='EmptyList'>
      <img class='EmptyList__img' src="./assets/icon-empty.svg" alt="list is empty" />
      <p>قائمة المهام فارغة</p>
    </li>`;
};
const initTaskList = (tasks) => {
  if (tasks.length) {
    renderTaskList(tasks);
    initTaskListeners();
  } else {
    tasksElement();
  }
};

const toogleTask = (e, index) => {
  const tasks = fatchData('tasks');
  e.currentTarget.parentElement.classList.toggle('TaskList__taskContent--isActive');

  tasks[index].isCompleted = !tasks[index].isCompleted;
  savaToDB('tasks', tasks);
};

export {
    addTask,
    deletTasks,
    fatchData,
    initDataOnStartUp,
    initTaskList,
    initTaskListeners,
    renderTaskList,
    savaToDB,
    tasksElement,
    toogleDarkMode,
    toogleTask
};
