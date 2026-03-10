import React, { useEffect, useState } from 'react';
import CreateNote from './CreateNote';
import Note from './Note';
import { v4 as uuid } from 'uuid';
import './notes.css';

const Notes = () => {
  const [inputText, setInputText] = useState("");
  const [notes, setNotes] = useState([]);
  const [editToggle, setEditToggle] = useState(null);

  const editHandler = (id, text) => {
    setEditToggle(id);
    setInputText(text);
  };

  const saveHandler = () => {
    if (!inputText.trim()) return;

    if (editToggle) {
      setNotes(notes.map(note =>
        note.id === editToggle ? { ...note, text: inputText } : note
      ));
    } else {
      setNotes([...notes, { id: uuid(), text: inputText }]);
    }

    setInputText("");
    setEditToggle(null);
  };

  const deletHandler = (id) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("Notes")) || [];
    setNotes(data);
  }, []);

  useEffect(() => {
    localStorage.setItem("Notes", JSON.stringify(notes));
  }, [notes]);

  return (
    <div className="notes">
      {/* Always show CreateNote for adding new notes */}
      {!editToggle && (
        <CreateNote
          inputText={inputText}
          setInputText={setInputText}
          saveHandler={saveHandler}
        />
      )}

      {/* Map existing notes */}
      {notes.map(note => 
        editToggle === note.id ? (
          <CreateNote
            key={note.id}
            inputText={inputText}
            setInputText={setInputText}
            saveHandler={saveHandler}
          />
        ) : (
          <Note
            key={note.id}
            id={note.id}
            text={note.text}
            editHandler={editHandler}
            deletHandler={deletHandler}
          />
        )
      )}
    </div>
  );
};

export default Notes;