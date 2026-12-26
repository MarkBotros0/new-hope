import type { Article } from '../data/ministries'
import { QuoteBlock } from './QuoteBlock'
import { BookShelf } from './BookShelf'
import { FeatureGrid } from './FeatureGrid'

const card =
  'rounded-2xl border border-secondary-line border-t-4 border-t-secondary bg-white shadow-card'

/** One headed prose band (the band's own <h2> carries the heading): the
 *  paragraphs in the statement card, then the quotation, the list and the
 *  closing line, in the order the client's document gives them. */
export function ArticleBody({ article }: { article: Article }) {
  const titled = article.items?.every((item) => item.title)

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {article.paragraphs.length || article.quote ? (
        <div className={`space-y-4 p-6 sm:p-8 ${card}`}>
          {article.paragraphs.map((paragraph) => (
            <p key={paragraph} className="leading-loose text-body">
              {paragraph}
            </p>
          ))}
          {article.quote && (
            <QuoteBlock
              quote={article.quote}
              className="rounded-xl bg-secondary-soft px-5 py-4"
            />
          )}
        </div>
      ) : null}

      {article.items?.length ? (
        titled ? (
          <FeatureGrid
            items={article.items.map((item) => ({ title: item.title ?? '', body: item.body }))}
          />
        ) : (
          // The shelf steps out past the prose column on a wide screen, so
          // six covers in a row keep titles to two or three lines.
          <div className="lg:-mx-16">
            <BookShelf titles={article.items.map((item) => item.body)} />
          </div>
        )
      ) : null}

      {article.closing && (
        <p className="mx-auto max-w-3xl text-center text-lg font-semibold leading-loose text-ink">
          {article.closing}
        </p>
      )}
    </div>
  )
}
