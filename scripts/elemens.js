const darkThemeToggleElement = document.querySelector('.DarkThemeToggle');
const AppElement = document.querySelector('.App');
const TaskListElement = document.querySelector('.TaskList__list');
const TaskSearchBarButton = document.querySelector('.TaskSearchBar__button');
const inputElement = document.querySelector('.TaskSearchBar__input');
const getDeletIcons = () => document.querySelectorAll('.TaskList__deleteIcon');
const getCheckbox = () => document.querySelectorAll('.TaskList__checkbox');
const TaskListLink = document.querySelector('.TaskList__link');

export {
  AppElement,
  TaskListElement,
  TaskListLink,
  TaskSearchBarButton,
  darkThemeToggleElement,
  getCheckbox,
  getDeletIcons,
  inputElement,
};
