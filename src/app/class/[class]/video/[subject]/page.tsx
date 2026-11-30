import { redirect } from 'next/navigation';

// The old per-class video page used placeholder videos. Lessons now live on the
// Learning pages (CBSE Classes 10–12, NCERT PDFs + YouTube videos), so send visitors there.
export default async function ClassVideoRedirect({
  params,
}: {
  params: Promise<{ class: string; subject: string }>;
}) {
  const { class: cls, subject } = await params;
  const target = ['10', '11', '12'].includes(cls) ? `/learning/${cls}/${subject}` : '/learning';
  redirect(target);
}
