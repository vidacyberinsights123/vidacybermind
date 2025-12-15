'use client';

import React from 'react';

// DOMPurify is a client-side library. Using it in a component that might be
// server-rendered can cause issues. While we have 'use client' at the top,
// it's safer and more performant to avoid heavy client-side dependencies
// if the task can be handled simply.
//
// For the specific, controlled HTML in our article content (h2, p, ul, li, etc.),
// a simple regex-based approach is sufficient and avoids a new dependency.
const parseHtml = (htmlString: string): React.ReactNode[] => {
  const elements: React.ReactNode[] = [];
  // This regex is simplified for our controlled content. It's not a full HTML parser.
  const tagRegex = /<(\/)?(h2|h3|p|ul|ol|li|strong|a)([^>]*)>/g;
  
  let lastIndex = 0;
  let match;

  while ((match = tagRegex.exec(htmlString)) !== null) {
    const plainText = htmlString.substring(lastIndex, match.index);
    if (plainText.trim()) {
      elements.push(plainText);
    }
    
    const [fullTag, isClosing, tagName, attrs] = match;
    const props: { [key: string]: any } = {};

    if (tagName === 'a' && attrs) {
      const hrefMatch = /href="([^"]*)"/.exec(attrs);
      if (hrefMatch) {
        props.href = hrefMatch[1];
        props.target = '_blank'; // Always open links in a new tab for security
        props.rel = 'noopener noreferrer';
      }
    }

    if (!isClosing) {
      // This is a simplified way to handle tags, assuming they will be closed.
      // For a real-world scenario with untrusted HTML, a proper parser is a must.
      let contentEnd = htmlString.indexOf(`</${tagName}>`, match.index);
      if(contentEnd === -1) contentEnd = htmlString.length;
      
      const content = htmlString.substring(match.index + fullTag.length, contentEnd);
      
      // Recursively parse content of tags like `<strong><a href...`
      const children = parseHtml(content);
      elements.push(React.createElement(tagName, { ...props, key: match.index }, children));
      
      tagRegex.lastIndex = contentEnd + `</${tagName}>`.length;
    }
    lastIndex = tagRegex.lastIndex;
  }

  const remainingText = htmlString.substring(lastIndex);
  if (remainingText.trim()) {
    elements.push(remainingText);
  }

  return elements;
};


type SafeHTMLProps = {
  html: string;
};

// This component is designed to render a controlled and safe subset of HTML
// that is stored as a string in our local article files. It is NOT for use
// with arbitrary user-provided HTML.
export function SafeHTML({ html }: SafeHTMLProps) {
    const reactNodes = parseHtml(html);
    return <>{reactNodes.map((node, index) => <React.Fragment key={index}>{node}</React.Fragment>)}</>;
}
