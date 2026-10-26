import { Fragment } from 'react'

/**
 * A title edited in the admin panel, where each line of the text is a line on the page:
 * one <span> per line, for headings whose spans are styled to sit on lines of their own.
 */
export function TitleLines({ text }: { text: string }) {
  return text
    .split('\n')
    .filter((line) => line.trim())
    .map((line, i) => (
      <Fragment key={i}>
        {i > 0 && ' '}
        <span>{line}</span>
      </Fragment>
    ))
}
