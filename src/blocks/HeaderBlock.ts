import { IBlock, HeaderData } from '../models/ResumeModel';

export class HeaderBlock implements IBlock {
  constructor(private data: HeaderData) {}
  render(): HTMLElement {
    const section = document.createElement('header');
    section.style.marginBottom = '30px';
    section.innerHTML = `
      <h1 style="margin-bottom: 5px;">${this.data.name}</h1>
      <h3 style="color: #3182ce; margin-top: 0;">${this.data.title}</h3>
      <div class="contacts">
        <span>📧 ${this.data.email}</span>
        <span>📞 ${this.data.phone}</span>
      </div>
    `;
    return section;
  }
}