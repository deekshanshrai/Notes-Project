import React from 'react';

const CreateNote = ({ inputText, setInputText, saveHandler }) => {
  const charLimit = 200;

  const handleChange = (e) => {
    if (charLimit - e.target.value.length >= 0) {
      setInputText(e.target.value);
    }
  };

  return (
    <div className="note">
      <textarea
        placeholder="Type your note..."
        value={inputText}
        onChange={handleChange}
      />
      <div className="note_footer">
        <small>{charLimit - inputText.length} characters remaining</small>
        <button
          type="button"          // Prevent default submit/reload
          className="note_save"
          onClick={saveHandler}
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default CreateNote;