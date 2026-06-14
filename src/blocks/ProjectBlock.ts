import { IBlock, ProjectData } from '../models/ResumeModel';
import { HighlightDecorator } from '../decorators/HighlightDecorator';

export class ProjectBlock implements IBlock {
  constructor(private data: ProjectData) {}

  render(): HTMLElement {
    const div = document.createElement('div');
    div.className = 'project-item';
    div.innerHTML = `
      <h4 style="margin: 0 0 5px 0;">${this.data.name} ${this.data.isRecent ? '<span style="color: #e53e3e; font-size: 0.8em;">(Нещодавній)</span>' : ''}</h4>
      <p style="margin: 0; color: #4a5568; font-size: 0.95em;">${this.data.description}</p>
    `;

    // Застосовуємо декоратор, якщо проєкт новий
    if (this.data.isRecent) {
      HighlightDecorator.decorate(div);
    }

    return div;
  }
}