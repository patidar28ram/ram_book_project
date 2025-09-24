import React from 'react';

// Equivalent of custom pipe: highlights the searchTerm inside text
export default function HighlightText({ text='', highlight='' }){
  if(!highlight) return <>{text}</>;
  const regex = new RegExp(`(${highlight.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')})`, 'gi');
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, idx) =>
        regex.test(part) ? <mark key={idx}>{part}</mark> : <span key={idx}>{part}</span>
      )}
    </>
  );
}
