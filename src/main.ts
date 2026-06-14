import './styles.css';
import { ResumePage } from './facade/ResumePage';

// Ініціалізація додатка за допомогою єдиного виклику Фасаду
document.addEventListener('DOMContentLoaded', () => {
  ResumePage.init('/resume.json');
});