export interface StudentSession {
  id: string;
  name: string;
  classCode: string;
}

const KEY = 'novakora_kid_session';

export const CLASS_CODES = ['001', '002', '003', '004', '005', '006', '007', '008', '009'] as const;

export const CLASS_NAMES: Record<string, string> = {
  '001': 'Basic 1',
  '002': 'Basic 2',
  '003': 'Basic 3',
  '004': 'Basic 4',
  '005': 'Basic 5',
  '006': 'Basic 6',
  '007': 'Basic 7',
  '008': 'Basic 8',
  '009': 'Basic 9',
};

export function getStudentSession(): StudentSession | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StudentSession;
    return parsed.id && parsed.name && parsed.classCode ? parsed : null;
  } catch {
    return null;
  }
}

export function setStudentSession(student: StudentSession) {
  sessionStorage.setItem(KEY, JSON.stringify(student));
}

export function clearStudentSession() {
  sessionStorage.removeItem(KEY);
}
