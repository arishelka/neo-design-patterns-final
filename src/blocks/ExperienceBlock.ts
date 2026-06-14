import { IBlock, ExperienceData } from '../models/ResumeModel';
import { ProjectBlock } from './ProjectBlock';

export class ExperienceBlock implements IBlock {
  private children: IBlock[] = [];

  constructor(private data: ExperienceData) {
    // Наповнюємо Composite дочірніми елементами
    if (data.projects && Array.isArray(data.projects)) {
      data.projects.forEach(proj => {
        this.children.push(new ProjectBlock(proj));
      });
    }
  }

  render(): HTMLElement {
    const section = document.createElement('section');
    section.innerHTML = `
      <h2>Досвід роботи</h2>
      <div style="margin-bottom: 15px;">
        <strong style="font-size: 1.1em;">${this.data.company}</strong> — <span>${this.data.role}</span>
        <br><small style="color: #a0aec0;">${this.data.period}</small>
      </div>
      <div class="projects-container">
        <h4 style="margin-bottom: 5px; color: #4a5568;">Проєкти:</h4>
      </div>
    `;

    const container = section.querySelector('.projects-container');
    
    // Рекурсивний виклик рендеру дітей Composite
    this.children.forEach(child => {
      container?.appendChild(child.render());
    });

    return section;
  }
}