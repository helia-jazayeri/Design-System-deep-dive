import { Fragment, type ReactNode } from 'react';

/**
 * Fills the `{name}` placeholders of a translated sentence with elements (`<code>`, `<strong>`),
 * so a note can hold inline code in either language without splitting it into pieces.
 */
export function rich(template: string, parts: Record<string, ReactNode>): ReactNode[] {
  return template.split(/(\{\w+\})/).map((piece, index) => {
    const name = /^\{(\w+)\}$/.exec(piece)?.[1];
    return <Fragment key={index}>{name !== undefined && name in parts ? parts[name] : piece}</Fragment>;
  });
}
