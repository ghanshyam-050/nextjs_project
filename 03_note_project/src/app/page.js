import NotesClient from '@/components/NotesClinets'
import dbConnect from '@/lib/db'
import noteModel from '@/models/Note';
import React from 'react'

async function getNote() {
  await dbConnect();
  const notes = await noteModel.find({}).sort({ createdAt: -1 }).lean();

  return notes.map((note) => ({
    ...note,
    _id: note._id.toString()
  }
  ))
}

async function page() {

  const notes = await getNote()

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Notes App</h1>
      <NotesClient initialNotes={notes}/>
    </div>
  )
}

export default page