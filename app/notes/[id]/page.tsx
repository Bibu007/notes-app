import { notFound } from "next/navigation";
import { getNoteById } from "../../services/notes";
import { toggleNoteImportance } from "../../actions/notes";

import { Suspense } from "react";

const NoteContent = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;

  // Fetch the note here
  // ...

  const note = getNoteById(Number(id));

  if (!note) {
    notFound();
  }

  return (
    <div>
      <h2>{note.content}</h2>
      <p>{note.important ? "Important" : "Not important"}</p>
      <form action={toggleNoteImportance}>
        <input type="hidden" name="id" value={note.id} />
        <button type="submit">
          {note.important ? "Mark as not important" : "Mark as important"}
        </button>
      </form>
    </div>
  );
};

export default function NotePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<p>Loading note...</p>}>
      <NoteContent params={params} />
    </Suspense>
  );
}
