import React, { useState } from 'react'

function EmojiShow({selectedEmoji}) {

    //const [store,setstore] =useState(emojival)

    console.log("emoji show",selectedEmoji)

     const shuffle = (selectedEmoji) => {
    const copy = [...selectedEmoji]
    for(let i = copy.length-1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i+1));
      [copy[i], copy[j]] = [copy[j], copy[i]]
    }
    return copy
  }
    

  return (
    <div>
      {shuffle && shuffle}
      
    </div>
  )
}

export default EmojiShow
