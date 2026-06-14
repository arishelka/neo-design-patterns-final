import { ResumeModel } from '../models/ResumeModel';

export abstract class AbstractImporter {
  // Фіксований алгоритм Template Method
  public async importResume(jsonPath: string): Promise<void> {
    const rawData = await this.fetchJson(jsonPath);
    this.validate(rawData);
    const model = this.map(rawData);
    this.render(model);
  }

  private async fetchJson(path: string): Promise<any> {
    const response = await fetch(path);
    if (!response.ok) throw new Error(`Не вдалося завантажити JSON з ${path}`);
    return await response.json();
  }

  // Обов'язкові кроки для реалізації в підкласах
  protected abstract validate(data: any): void;
  protected abstract map(data: any): ResumeModel;
  protected abstract render(model: ResumeModel): void;
}