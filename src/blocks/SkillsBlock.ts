import { IBlock, SkillsData } from '../models/ResumeModel';

export class SkillsBlock implements IBlock {
  constructor(private data: SkillsData) {}
  render(): HTMLElement {
    const section = document.createElement('section');
    const listItems = this.data.list.map(skill => `<li>${skill}</li>`).join('');
    section.innerHTML = `
      <h2>Навички</h2>
      <ul class="skills-list">${listItems}</ul>
    `;
    return section;
  }
}