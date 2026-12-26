import type { Quote } from '../data/ministries'

/** A scripture quotation: its lines in the heading weight, the reference
 *  under them in the accent colour. */
export function QuoteBlock({ quote, className = '' }: { quote: Quote; className?: string }) {
  return (
    <blockquote className={`text-center ${className}`}>
      {quote.lines.map((line) => (
        <p key={line} className="text-lg font-bold leading-loose text-ink">
          {line}
        </p>
      ))}
      {quote.cite && (
        <cite className="mt-2 block text-sm font-bold not-italic text-secondary-dark">
          {quote.cite}
        </cite>
      )}
    </blockquote>
  )
}
