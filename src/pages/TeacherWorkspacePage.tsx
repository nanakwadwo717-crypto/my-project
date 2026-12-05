import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ClipboardList,
  GraduationCap,
  ImageIcon,
  Loader2,
  Plus,
  Trophy,
  UserPlus,
  Users,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { CLASS_CODES, CLASS_NAMES } from '@/lib/studentSession';
import { cn } from '@/lib/utils';

interface StudentRow {
  id: string;
  name: string;
  class_code: string;
  created_at: string;
}

interface AssignmentRow {
  id: string;
  class_code: string;
  title: string;
  body: string;
  image_url: string | null;
  due_date: string | null;
  created_at: string;
}

interface ScoreRow {
  id: string;
  label: string;
  points: number;
  kind: 'assignment' | 'puzzle';
  created_at: string;
  student_id: string;
}

type TeacherTab = 'students' | 'assignments' | 'scores';

function classLabel(code: string) {
  return CLASS_NAMES[code] ?? `Class ${code}`;
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
}

export function TeacherWorkspacePage() {
  const [tab, setTab] = useState<TeacherTab>('students');
  const [students, setStudents] = useState<StudentRow[]>([]);
  const [assignments, setAssignments] = useState<AssignmentRow[]>([]);
  const [scores, setScores] = useState<ScoreRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  const [newName, setNewName] = useState('');
  const [newClassCode, setNewClassCode] = useState('001');
  const [newPassword, setNewPassword] = useState('');
  const [studentBusy, setStudentBusy] = useState(false);
  const [studentMessage, setStudentMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const [assignmentTitle, setAssignmentTitle] = useState('');
  const [assignmentClass, setAssignmentClass] = useState('001');
  const [assignmentBody, setAssignmentBody] = useState('');
  const [assignmentDue, setAssignmentDue] = useState('');
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState('');
  const [assignmentBusy, setAssignmentBusy] = useState(false);
  const [assignmentMessage, setAssignmentMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setLoadError(false);
    const [studentsRes, assignmentsRes, scoresRes] = await Promise.all([
      supabase.from('students').select('id, name, class_code, created_at').order('created_at', { ascending: false }),
      supabase.from('assignments').select('id, class_code, title, body, image_url, due_date, created_at').order('created_at', { ascending: false }),
      supabase.from('student_scores').select('id, label, points, kind, created_at, student_id').order('created_at', { ascending: false }),
    ]);
    if (studentsRes.error || assignmentsRes.error || scoresRes.error) {
      setLoadError(true);
      setStudents([]);
      setAssignments([]);
      setScores([]);
    } else {
      setStudents((studentsRes.data ?? []) as StudentRow[]);
      setAssignments((assignmentsRes.data ?? []) as AssignmentRow[]);
      setScores((scoresRes.data ?? []) as ScoreRow[]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const signedUrls = useCallback(async (paths: string[]) => {
    const entries = await Promise.all(
      paths.map(async (path) => {
        const { data } = await supabase.storage
          .from('assignment-photos')
          .createSignedUrl(path, 60 * 60);
        return [path, data?.signedUrl ?? ''] as const;
      })
    );
    return Object.fromEntries(entries);
  }, []);

  useEffect(() => {
    const paths = assignments
      .map((a) => a.image_url)
      .filter((p): p is string => Boolean(p));
    if (paths.length === 0) return;
    void signedUrls([...new Set(paths)]).then((urlMap) => {
      setAssignments((prev) =>
        prev.map((a) =>
          a.image_url && urlMap[a.image_url] ? { ...a, image_url: urlMap[a.image_url] } : a
        )
      );
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [assignments.length]);

  const addStudent = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStudentBusy(true);
    setStudentMessage(null);
    const { error } = await supabase
      .from('students')
      .insert({ name: newName.trim(), class_code: newClassCode, password: newPassword.trim() });
    if (error) {
      setStudentMessage({
        ok: false,
        text: error.code === '23505'
          ? 'That name is already used in this class. Choose a different name.'
          : 'Could not create the student account. Please try again.',
      });
    } else {
      setStudentMessage({ ok: true, text: `${newName.trim()} was added to ${classLabel(newClassCode)}.` });
      setNewName('');
      setNewPassword('');
      void loadAll();
    }
    setStudentBusy(false);
  };

  const onPhotoPicked = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    setPhoto(file);
    setPhotoPreview((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return file ? URL.createObjectURL(file) : '';
    });
  };

  const postAssignment = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAssignmentBusy(true);
    setAssignmentMessage(null);

    let imagePath: string | null = null;
    if (photo) {
      const ext = photo.name.split('.').pop()?.toLowerCase() || 'jpg';
      imagePath = `assignments/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error: uploadError } = await supabase.storage
        .from('assignment-photos')
        .upload(imagePath, photo);
      if (uploadError) {
        setAssignmentMessage({ ok: false, text: 'The photo could not be uploaded. Use an image under 5 MB and try again.' });
        setAssignmentBusy(false);
        return;
      }
    }

    const { error } = await supabase.from('assignments').insert({
      class_code: assignmentClass,
      title: assignmentTitle.trim(),
      body: assignmentBody.trim(),
      image_url: imagePath,
      due_date: assignmentDue || null,
    });
    if (error) {
      setAssignmentMessage({ ok: false, text: 'Could not post the assignment. Please try again.' });
    } else {
      setAssignmentMessage({ ok: true, text: `Assignment posted for ${classLabel(assignmentClass)}.` });
      setAssignmentTitle('');
      setAssignmentBody('');
      setAssignmentDue('');
      setPhoto(null);
      if (photoPreview) URL.revokeObjectURL(photoPreview);
      setPhotoPreview('');
      void loadAll();
    }
    setAssignmentBusy(false);
  };

  const studentsByClass = students.reduce<Record<string, StudentRow[]>>((acc, student) => {
    (acc[student.class_code] ??= []).push(student);
    return acc;
  }, {});

  const scoreByStudent = scores.reduce<Record<string, { assignment: number; puzzle: number; rows: ScoreRow[] }>>((acc, row) => {
    const entry = (acc[row.student_id] ??= { assignment: 0, puzzle: 0, rows: [] });
    if (row.kind === 'puzzle') entry.puzzle += row.points;
    else entry.assignment += row.points;
    entry.rows.push(row);
    return acc;
  }, {});

  return (
    <section className="bg-navy-50/60 py-8 sm:py-12">
      <div className="container-site">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-400 hover:text-royal-600">
              <ArrowLeft className="h-3.5 w-3.5" /> Back to home
            </Link>
            <h1 className="mt-2 font-display text-2xl font-extrabold text-navy-800 sm:text-3xl">
              Teacher Portal
            </h1>
            <p className="mt-1 text-sm text-navy-500">
              Add student accounts, post assignments with photos and track every learner's scores.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-royal-50 px-4 py-2 text-xs font-bold text-royal-600">
            <GraduationCap className="h-4 w-4" /> NOVAKORA EDU
          </span>
        </div>

        <div className="mb-6 grid grid-cols-3 gap-2 rounded-2xl bg-white p-1.5 shadow-soft sm:w-fit sm:gap-1">
          {([
            ['students', 'Add Students', Users],
            ['assignments', 'Post Assignments', ClipboardList],
            ['scores', 'View Scores', Trophy],
          ] as const).map(([key, label, Icon]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={cn(
                'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-colors sm:text-sm',
                tab === key ? 'bg-royal-500 text-white shadow-soft' : 'text-navy-500 hover:bg-navy-50'
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>

        {loading && (
          <div className="flex items-center gap-3 rounded-2xl border border-navy-100 bg-white p-6 text-sm font-semibold text-navy-500 shadow-soft">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading your school data…
          </div>
        )}

        {loadError && !loading && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
            <p className="text-sm font-bold text-red-700">We could not load the school data. Check the connection and refresh.</p>
            <button type="button" onClick={() => void loadAll()} className="mt-3 rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white">
              Try again
            </button>
          </div>
        )}

        {!loading && !loadError && tab === 'students' && (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,380px)_1fr]">
            <form onSubmit={addStudent} className="space-y-4 rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
              <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-navy-800">
                <UserPlus className="h-4 w-4 text-royal-500" /> New student account
              </h2>
              <label className="block text-xs font-semibold text-navy-700">
                Student name
                <input
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Example: Gilbert"
                  className="mt-1.5 w-full rounded-xl border border-navy-200 px-4 py-3 text-sm outline-none placeholder:text-navy-300 focus:border-royal-400 focus:ring-2 focus:ring-royal-100"
                />
              </label>
              <label className="block text-xs font-semibold text-navy-700">
                Class code
                <select
                  value={newClassCode}
                  onChange={(e) => setNewClassCode(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-navy-200 bg-white px-4 py-3 text-sm font-semibold text-navy-800 outline-none focus:border-royal-400 focus:ring-2 focus:ring-royal-100"
                >
                  {CLASS_CODES.map((code) => (
                    <option key={code} value={code}>
                      {code} — {CLASS_NAMES[code]}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-xs font-semibold text-navy-700">
                Password (numbers work best, e.g. 1234)
                <input
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="1234"
                  className="mt-1.5 w-full rounded-xl border border-navy-200 px-4 py-3 text-sm outline-none placeholder:text-navy-300 focus:border-royal-400 focus:ring-2 focus:ring-royal-100"
                />
              </label>
              <button
                type="submit"
                disabled={studentBusy}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-royal px-5 py-3 text-sm font-bold text-white shadow-glow transition-transform hover:scale-[1.01] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Plus className="h-4 w-4" />
                {studentBusy ? 'Adding…' : 'Add Student'}
              </button>
              {studentMessage && (
                <p role="status" className={cn('rounded-xl px-4 py-3 text-sm font-semibold', studentMessage.ok ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700')}>
                  {studentMessage.text}
                </p>
              )}
            </form>

            <div className="space-y-4">
              {students.length === 0 && (
                <p className="rounded-2xl border border-dashed border-navy-200 bg-white p-8 text-center text-sm font-semibold text-navy-400">
                  No students yet. Add your first student with the form.
                </p>
              )}
              {Object.entries(studentsByClass).sort(([a], [b]) => a.localeCompare(b)).map(([code, rows]) => (
                <div key={code} className="rounded-2xl border border-navy-100 bg-white shadow-soft">
                  <div className="border-b border-navy-100 px-5 py-3">
                    <p className="text-sm font-extrabold text-navy-800">
                      {code} — {classLabel(code)} <span className="ml-1 font-semibold text-navy-400">({rows.length})</span>
                    </p>
                  </div>
                  <ul className="divide-y divide-navy-50">
                    {rows.map((student) => (
                      <li key={student.id} className="flex items-center justify-between px-5 py-3">
                        <span className="text-sm font-semibold text-navy-700">{student.name}</span>
                        <span className="text-xs text-navy-400">Added {formatDate(student.created_at)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {!loading && !loadError && tab === 'assignments' && (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,380px)_1fr]">
            <form onSubmit={postAssignment} className="space-y-4 rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
              <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-navy-800">
                <ClipboardList className="h-4 w-4 text-royal-500" /> Post a new assignment
              </h2>
              <label className="block text-xs font-semibold text-navy-700">
                Class code
                <select
                  value={assignmentClass}
                  onChange={(e) => setAssignmentClass(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-navy-200 bg-white px-4 py-3 text-sm font-semibold text-navy-800 outline-none focus:border-royal-400 focus:ring-2 focus:ring-royal-100"
                >
                  {CLASS_CODES.map((code) => (
                    <option key={code} value={code}>
                      {code} — {CLASS_NAMES[code]}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-xs font-semibold text-navy-700">
                Title
                <input
                  required
                  value={assignmentTitle}
                  onChange={(e) => setAssignmentTitle(e.target.value)}
                  placeholder="Example: My Plant Diary"
                  className="mt-1.5 w-full rounded-xl border border-navy-200 px-4 py-3 text-sm outline-none placeholder:text-navy-300 focus:border-royal-400 focus:ring-2 focus:ring-royal-100"
                />
              </label>
              <label className="block text-xs font-semibold text-navy-700">
                Instructions
                <textarea
                  required
                  value={assignmentBody}
                  onChange={(e) => setAssignmentBody(e.target.value)}
                  placeholder="What should the learners do?"
                  className="mt-1.5 min-h-28 w-full rounded-xl border border-navy-200 px-4 py-3 text-sm outline-none placeholder:text-navy-300 focus:border-royal-400 focus:ring-2 focus:ring-royal-100"
                />
              </label>
              <label className="block text-xs font-semibold text-navy-700">
                Due date (optional)
                <input
                  type="date"
                  value={assignmentDue}
                  onChange={(e) => setAssignmentDue(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-navy-200 px-4 py-3 text-sm outline-none focus:border-royal-400 focus:ring-2 focus:ring-royal-100"
                />
              </label>
              <label className="block text-xs font-semibold text-navy-700">
                Photo (optional)
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={onPhotoPicked}
                  className="mt-1.5 w-full text-sm text-navy-600 file:mr-3 file:rounded-lg file:border-0 file:bg-royal-50 file:px-4 file:py-2 file:text-xs file:font-bold file:text-royal-600"
                />
              </label>
              {photoPreview && (
                <img src={photoPreview} alt="" className="h-32 w-full rounded-xl object-cover" />
              )}
              <button
                type="submit"
                disabled={assignmentBusy}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-royal px-5 py-3 text-sm font-bold text-white shadow-glow transition-transform hover:scale-[1.01] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <ImageIcon className="h-4 w-4" />
                {assignmentBusy ? 'Posting…' : 'Post Assignment'}
              </button>
              {assignmentMessage && (
                <p role="status" className={cn('rounded-xl px-4 py-3 text-sm font-semibold', assignmentMessage.ok ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700')}>
                  {assignmentMessage.text}
                </p>
              )}
            </form>

            <div className="space-y-4">
              {assignments.length === 0 && (
                <p className="rounded-2xl border border-dashed border-navy-200 bg-white p-8 text-center text-sm font-semibold text-navy-400">
                  No assignments yet. Post the first one with the form.
                </p>
              )}
              {assignments.map((assignment) => (
                <article key={assignment.id} className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-soft">
                  {assignment.image_url && (
                    <img src={assignment.image_url} alt="" className="h-40 w-full object-cover" loading="lazy" />
                  )}
                  <div className="p-5">
                    <p className="text-xs font-bold text-royal-600">
                      {assignment.class_code} — {classLabel(assignment.class_code)}
                    </p>
                    <h3 className="mt-1 font-display text-base font-extrabold text-navy-800">{assignment.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-navy-600">{assignment.body}</p>
                    <p className="mt-2 text-xs text-navy-400">
                      Posted {formatDate(assignment.created_at)}
                      {assignment.due_date ? ` · Due ${formatDate(assignment.due_date)}` : ''}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {!loading && !loadError && tab === 'scores' && (
          <div className="space-y-4">
            {students.length === 0 && (
              <p className="rounded-2xl border border-dashed border-navy-200 bg-white p-8 text-center text-sm font-semibold text-navy-400">
                Add students first — their scores will show up here.
              </p>
            )}
            {students.map((student) => {
              const record = scoreByStudent[student.id];
              return (
                <div key={student.id} className="rounded-2xl border border-navy-100 bg-white p-5 shadow-soft">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-extrabold text-navy-800">
                        {student.name} <span className="ml-1 font-semibold text-navy-400">· {classLabel(student.class_code)}</span>
                      </p>
                      <p className="mt-0.5 text-xs text-navy-400">
                        Assignment marks: <span className="font-bold text-emerald-600">{record?.assignment ?? 0}</span>
                        {'  ·  '}Puzzle points: <span className="font-bold text-amber-600">{record?.puzzle ?? 0}</span>
                      </p>
                    </div>
                    <Trophy className="h-5 w-5 text-amber-400" />
                  </div>
                  {record && record.rows.length > 0 && (
                    <ul className="mt-3 space-y-1.5 border-t border-navy-50 pt-3">
                      {record.rows.map((row) => (
                        <li key={row.id} className="flex items-center justify-between text-xs">
                          <span className="font-medium text-navy-600">{row.label}</span>
                          <span className="font-bold text-navy-800">+{row.points}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
