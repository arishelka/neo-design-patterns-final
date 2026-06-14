import { ResumeImporter } from '../importer/ResumeImporter';

export class ResumePage {
  public static async init(jsonPath: string): Promise<void> {
    try {
      const importer = new ResumeImporter();
      await importer.importResume(jsonPath);
    } catch (error) {
      console.error('Помилка ініціалізації сторінки резюме:', error);
    }
  }
}