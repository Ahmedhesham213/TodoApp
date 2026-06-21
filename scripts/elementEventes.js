import {
  darkThemeToggleElement,
  TaskListElement,
  TaskListLink,
  TaskSearchBarButton,
} from './elemens';
import { addTask, toogleDarkMode } from './uilts';

export const initListeners = () => {
  darkThemeToggleElement.addEventListener('click', toogleDarkMode);
  TaskSearchBarButton.addEventListener('click', addTask);
  TaskListLink.addEventListener('click', () => {
    TaskListElement.classList.toggle('TaskList__list--hideCompleted');
    TaskListLink.classList.toggle('TaskList__link--isActive');
  });
};
