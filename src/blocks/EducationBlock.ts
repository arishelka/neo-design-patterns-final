import { IBlock, EducationData } from '../models/ResumeModel';

export class EducationBlock implements IBlock {
  constructor(private data: EducationData) {}
  render(): HTMLElement {
    const section = document.createElement('section');
    section.innerHTML = `
      <h2>Освіта</h2>
      <div>
        <strong>${this.data.institution}</strong>
        <p style="margin: 5px 0 0 0;">${this.data.degree} (${this.data.year})</p>
      </div>
    `;
    return section;
  }
}