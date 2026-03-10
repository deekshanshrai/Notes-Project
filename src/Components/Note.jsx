import React from 'react'

const Note = ({ id, text, editHandler, deletHandler }) => {
  return (
    <div className='note'>
      <div className='note-body'>{text}</div>

      <div className='note_footer' style={{ justifyContent: "flex-end" }}>
        <button className='note_save' onClick={() => deletHandler(id)}>
          Delete
        </button> &nbsp;

        <button className='note_save' onClick={() => editHandler(id, text)}>
          Edit
        </button>
      </div>
    </div>
  )
}

export default Note