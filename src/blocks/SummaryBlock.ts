import { IBlock, SummaryData } from '../models/ResumeModel';

export class SummaryBlock implements IBlock {
  constructor(private data: SummaryData) {}
  render(): HTMLElement {
    const section = document.createElement('section');
    section.innerHTML = `
      <h2>Про мене</h2>
      <p>${this.data.text}</p>
    `;
    return section;
  }
}