import { chapterData, SUPPORTED_CLASSES } from './chapterData';

export interface SubjectInfo {
  name: string;
  description: string;
  icon: string;
  color: string;
}

// The site offers CBSE Classes 10–12 only.
// Class 10 covers the full NCERT set; Classes 11–12 cover Physics, Chemistry and Mathematics.
export const classSubjects: { [classNumber: string]: SubjectInfo[] } = {
  '10': [
    { name: 'Mathematics', description: 'Real numbers to probability – NCERT Mathematics', icon: 'fa-calculator', color: 'blue' },
    { name: 'Science', description: 'Chemistry, biology and physics – NCERT Science', icon: 'fa-flask', color: 'green' },
    { name: 'English', description: 'First Flight and Footprints without Feet', icon: 'fa-book', color: 'purple' },
    { name: 'Hindi', description: 'क्षितिज भाग 2 और कृतिका भाग 2', icon: 'fa-language', color: 'orange' },
    { name: 'Social Studies', description: 'History, geography, political science and economics', icon: 'fa-globe', color: 'rose' },
  ],
  '11': [
    { name: 'Physics', description: 'Units and measurement to waves – Parts I & II', icon: 'fa-atom', color: 'indigo' },
    { name: 'Chemistry', description: 'Basic concepts to hydrocarbons – Parts I & II', icon: 'fa-vial', color: 'teal' },
    { name: 'Mathematics', description: 'Sets to probability – NCERT Mathematics', icon: 'fa-calculator', color: 'blue' },
  ],
  '12': [
    { name: 'Physics', description: 'Electrostatics to semiconductors – Parts I & II', icon: 'fa-atom', color: 'indigo' },
    { name: 'Chemistry', description: 'Solutions to biomolecules – Parts I & II', icon: 'fa-vial', color: 'teal' },
    { name: 'Mathematics', description: 'Relations to probability – Parts I & II', icon: 'fa-calculator', color: 'blue' },
  ],
};

export const BOARDS = ['CBSE'];
export const CLASSES = SUPPORTED_CLASSES;
export const DEFAULT_CLASS = '10';

/** Falls back to Class 10 when a saved class is outside 10–12 (e.g. accounts created before the change). */
export function normalizeClass(cls: string | number | undefined | null): string {
  const c = String(cls ?? '');
  return CLASSES.includes(c) ? c : DEFAULT_CLASS;
}

export function subjectSlug(name: string): string {
  return name.toLowerCase();
}

export function chapterCount(subjectName: string, classNumber: string): number {
  return chapterData[subjectName.toLowerCase()]?.[classNumber]?.length || 0;
}
