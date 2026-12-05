import { useState } from 'react';
import { Clock3, Play, Video } from 'lucide-react';
import { media } from '@/lib/media';

const lessons = [
  { title: 'Learn Together: Digital Classrooms', category: 'Study Skills', duration: '0:16', description: 'See how shared screens and shared thinking make learning stick.', video: media.videos.collaborativeLearning, poster: media.studentDigital },
  { title: 'A Teacher Who Makes Maths Click', category: 'Mathematics Tutorials', duration: '0:08', description: 'A classroom moment built around clear explanations and good questions.', video: media.videos.teacherLaptop, poster: media.teacherMath },
  { title: 'Ask. Explore. Understand.', category: 'Science Experiments', duration: '0:19', description: 'A lively classroom where curiosity is always welcome.', video: media.videos.activeClassroom, poster: media.studentScience },
  { title: 'The Classroom Is Your Launchpad', category: 'English Language', duration: '0:10', description: 'A teacher-led lesson that brings ideas to life through discussion.', video: media.videos.teacherClass, poster: media.teacherClassroom },
  { title: 'Prepare with Confidence', category: 'Examination Preparation', duration: '0:17', description: 'Focused teaching and practice for the moments that matter.', video: media.videos.teacherLesson, poster: media.studentClassroom },
];

export function VideoLibrary() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="bg-navy-50/60 py-20 lg:py-28">
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-royal-600">Learning library</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-800 sm:text-4xl">
            Watch. Understand. Practise.
          </h2>
          <p className="mt-4 text-base text-navy-500">
            Short, focused learning moments to help teachers demonstrate clearly and students
            revisit ideas at their own pace.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {lessons.map((lesson) => (
            <article key={lesson.title} className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift">
              <div className="relative aspect-video bg-navy-800">
                <video
                  className="h-full w-full object-cover"
                  controls={active === lesson.title}
                  preload="metadata"
                  poster={lesson.poster}
                  onPlay={() => setActive(lesson.title)}
                  aria-label={lesson.title}
                >
                  <source src={lesson.video} type="video/mp4" />
                  Your browser does not support the video element.
                </video>
                {active !== lesson.title && (
                  <button
                    type="button"
                    onClick={() => setActive(lesson.title)}
                    className="absolute inset-0 flex items-center justify-center bg-navy-950/15 transition-colors hover:bg-navy-950/30"
                    aria-label={`Play ${lesson.title}`}
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-royal-600 shadow-lift transition-transform hover:scale-110">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>
                  </button>
                )}
                <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-md bg-navy-950/75 px-2 py-1 text-[11px] font-semibold text-white">
                  <Clock3 className="h-3 w-3" /> {lesson.duration}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-royal-600">
                  <Video className="h-3.5 w-3.5" /> {lesson.category}
                </div>
                <h3 className="mt-2 font-display text-base font-bold text-navy-800">{lesson.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-navy-500">{lesson.description}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-navy-400">
          Video library preview · More basic-school lessons will be added as the platform grows.
        </p>
      </div>
    </section>
  );
}
