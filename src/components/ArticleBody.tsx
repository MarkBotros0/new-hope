import type { Article } from '../data/ministries'
import { QuoteBlock } from './QuoteBlock'
import { ServicesCard } from './ServicesCard'

const card =
  'rounded-2xl border border-secondary-line border-t-4 border-t-secondary bg-white shadow-card'

/** One headed prose band (the band's own <h2> carries the heading): the
 *  paragraphs in the statement card, then the quotation, the list and the
 *  closing line, in the order the client's document gives them. */
export function ArticleBody({ article }: { article: Article }) {
  const titled = article.items?.every((item) => item.title)

  return (
    <div className="mx-auto max-w-4xl space-y-6">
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

      {article.items?.length ? (
        titled ? (
          <ul className="grid gap-4 sm:grid-cols-2">
            {article.items.map((item) => (
              <li
                key={item.title}
                className="rounded-2xl border border-secondary-line bg-white p-5 shadow-card"
              >
                <h3 className="font-black text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-loose text-body">{item.body}</p>
              </li>
            ))}
          </ul>
        ) : (
          <ServicesCard items={article.items.map((item) => item.body)} />
        )
      ) : null}

      {article.closing && (
        <p className="text-center text-lg font-bold leading-loose text-ink">
          {article.closing}
        </p>
      )}
    </div>
  )
}
