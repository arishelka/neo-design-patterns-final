export interface HeaderData { name: string; title: string; email: string; phone: string; }
export interface SummaryData { text: string; }
export interface ProjectData { name: string; description: string; isRecent: boolean; }
export interface ExperienceData { company: string; role: string; period: string; projects: ProjectData[]; }
export interface EducationData { institution: string; degree: string; year: string; }
export interface SkillsData { list: string[]; }

export interface ResumeModel {
  header: HeaderData;
  summary: SummaryData;
  experience: ExperienceData;
  education: EducationData;
  skills: SkillsData;
}

export interface IBlock {
  render(): HTMLElement;
}