import { chapterData } from '@/data/chapterData';
import { classSubjects, CLASSES } from '@/data/subjects';

export interface SyncStats {
  boardsRemoved: number;
  classesRemoved: number;
  subjectsRemoved: number;
  subjects: number;
  chapters: number;
  videos: number;
  pdfs: number;
}

/**
 * Makes the learning tables match src/data/chapterData.ts exactly:
 * one CBSE board, Classes 10–12, the subjects in src/data/subjects.ts,
 * and their chapters with videos and PDFs. Anything else is deleted
 * (deletes cascade from board → class → subject → chapter → videos/PDFs).
 */
// Accepts the app's extended Prisma client or a plain PrismaClient.
export async function syncLearningContent(prisma: any): Promise<SyncStats> {
  const stats: SyncStats = { boardsRemoved: 0, classesRemoved: 0, subjectsRemoved: 0, subjects: 0, chapters: 0, videos: 0, pdfs: 0 };

  const board = await prisma.board.upsert({
    where: { code: 'cbse' },
    update: { name: 'CBSE' },
    create: { name: 'CBSE', code: 'cbse' },
  });

  stats.boardsRemoved = (await prisma.board.deleteMany({ where: { id: { not: board.id } } })).count;
  stats.classesRemoved = (await prisma.class.deleteMany({ where: { boardId: board.id, number: { notIn: CLASSES } } })).count;

  for (const classNumber of CLASSES) {
    const cls = await prisma.class.upsert({
      where: { boardId_number: { boardId: board.id, number: classNumber } },
      update: { name: `Class ${classNumber}` },
      create: { boardId: board.id, number: classNumber, name: `Class ${classNumber}` },
    });

    const subjects = classSubjects[classNumber] || [];
    const slugs = subjects.map((s) => s.name.toLowerCase().replace(/\s+/g, '-'));
    stats.subjectsRemoved += (await prisma.subject.deleteMany({ where: { classId: cls.id, slug: { notIn: slugs } } })).count;

    for (const [i, subject] of subjects.entries()) {
      const slug = slugs[i];
      const subj = await prisma.subject.upsert({
        where: { classId_slug: { classId: cls.id, slug } },
        update: { name: subject.name, description: subject.description, icon: subject.icon, color: subject.color },
        create: { classId: cls.id, name: subject.name, slug, description: subject.description, icon: subject.icon, color: subject.color },
      });
      stats.subjects++;

      // Replace the subject's chapters (and their videos/PDFs) with the current data.
      await prisma.chapter.deleteMany({ where: { subjectId: subj.id } });
      const chapters = chapterData[subject.name.toLowerCase()]?.[classNumber] || [];
      for (const chapter of chapters) {
        await prisma.chapter.create({
          data: {
            subjectId: subj.id,
            title: chapter.title,
            description: chapter.description,
            number: chapter.number,
            topics: chapter.topics.join(', '),
            videos: {
              create: chapter.videos.map((v, order) => ({
                title: v.title, url: v.url, thumbnail: v.thumbnail, duration: v.duration || null, order,
              })),
            },
            pdfs: {
              create: chapter.pdfs.map((p, order) => ({
                title: p.title, url: p.url, size: p.size || null, pages: p.pages ?? null, order,
              })),
            },
          },
        });
        stats.chapters++;
        stats.videos += chapter.videos.length;
        stats.pdfs += chapter.pdfs.length;
      }
    }
  }

  return stats;
}
