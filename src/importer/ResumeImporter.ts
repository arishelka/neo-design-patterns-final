import { AbstractImporter } from './AbstractImporter';
import { ResumeModel } from '../models/ResumeModel';
import { BlockFactory } from '../blocks/BlockFactory';

export class ResumeImporter extends AbstractImporter {
  
  protected validate(data: any): void {
    const requiredSections = ['header', 'summary', 'experience', 'education', 'skills'];
    requiredSections.forEach(section => {
      if (!data || !data[section]) {
        throw new Error(`Валідація провалена: відсутня обов'язкова секція "${section}"`);
      }
    });
    console.log('Валідація JSON успішна.');
  }

  protected map(data: any): ResumeModel {
    // У цьому випадку структура збігається, але тут можна виконувати адаптацію даних за потреби
    return data as ResumeModel;
  }

  protected render(model: ResumeModel): void {
    const container = document.getElementById('resume-content');
    if (!container) {
      console.error('Контейнер #resume-content не знайдено на сторінці.');
      return;
    }
    
    container.innerHTML = ''; // Очищення перед рендером

    // Ключі для збереження правильної черговості блоків
    const keys: (keyof ResumeModel)[] = ['header', 'summary', 'experience', 'education', 'skills'];

    keys.forEach(key => {
      // Створюємо блоки через фабрику та додаємо їх до DOM
      const block = BlockFactory.createBlock(key, model[key]);
      container.appendChild(block.render());
    });
    
    console.log('Резюме успішно відрендерено.');
  }
}