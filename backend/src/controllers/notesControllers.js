import Note from "../Models/Note.js";

export const getAllNotes = async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.status(200).json(notes);
  } catch (error) {
    console.error("Error in getAllNotes Controllers", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
export const getNoteById = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: "Note Not Found" });
    else {
      res.json(note);
    }
  } catch (error) {
    console.error("Error in getNoteById Controllers", error);
    res.status(500).json({ message: "Internal Server Error", error });
  }
};
export const createNotes = async (req, res) => {
  try {
    const { title, content } = req.body;
    const note = new Note({
      title: title,
      content: content,
    });
    const savedNote = await note.save();
    res.status(201).json(savedNote);
  } catch (error) {
    console.error("Error in createNotes Controllers", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
export const updateNotes = async (req, res) => {
  try {
    const { title, content } = req.body;
    const updatedNote = await Note.findByIdAndUpdate(req.params.id, {
      title,
      content,
    });
    if (!updatedNote)
      return res.status(404).json({ message: "Note Not Found" });
    res.status(200).json({ message: "Note Updated Successfully" });
  } catch (error) {
    console.log("Error in updateNotes Controllers", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
export const deleteNotes = async (req, res) => {
  try {
    const deletedNote = await Note.findByIdAndDelete(req.params.id);
    if (!deletedNote)
      return res.status(404).json({ message: "Note Not Found" });
    res.status(200).json({ message: "Note Deleted Successfully" });
  } catch (error) {
    console.log("Error in deleteNotes Controllers", error);
    res.status(500).json({ message: "Internal Server Error", error });
  }
};
