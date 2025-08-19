const Note = require('../models/note');

const clean = (s = '') => String(s).trim();

exports.addNote = async (req, res) => {
  try {
    const note = await new Note({
      text: clean(req.body.text),
      tags: req.body.tags || [],
    }).save();
    res.json(note);
  } catch (err) {
    res.status(500).json({ error: err.message || String(err) });
  }
};

exports.getNotes = async (req, res) => {
  try {
    const q = clean(req.query.q);
    const notes = q
      ? await Note.find({ text: { $regex: q, $options: 'i' } })
      : await Note.find();
    res.json(notes);
  } catch (err) {
    res.status(500).json({ error: err.message || String(err) });
  }
};
