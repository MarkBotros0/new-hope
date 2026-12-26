/** Cover treatments, cycled so neighbouring books never match: the
 *  structural black, the deep orange (white text holds AA on both) and the
 *  pale orange wash with ink. */
const covers = [
  'bg-brand text-white',
  'bg-secondary-dark text-white',
  'bg-secondary-soft text-ink ring-1 ring-inset ring-secondary-line',
]

/** Publication titles drawn as a row of book covers rather than a
 *  checklist: the list is of books. Bound on the right, as an Arabic book
 *  is, so the tighter corners are the spine. Three to a row on a phone, the
 *  whole shelf in one row from `lg`. */
export function BookShelf({ titles }: { titles: string[] }) {
  return (
    <ul className="grid grid-cols-3 gap-3 sm:gap-5 lg:grid-cols-6">
      {titles.map((title, i) => (
        <li
          key={title}
          className={`flex aspect-[3/4] rounded-[0.85rem_0.35rem_0.35rem_0.85rem] p-1.5 shadow-card sm:p-2 ${
            covers[i % covers.length]
          }`}
        >
          {/* The printed frame inside the cover's edge. */}
          <div className="flex flex-1 items-center justify-center rounded-[0.6rem] border border-current/25 p-2 text-center">
            {/* A cover carries no closing full stop; the words are the
                document's own. */}
            <span className="text-[0.8rem] font-black leading-snug text-balance sm:text-base">
              {title.replace(/\.$/, '')}
            </span>
          </div>
        </li>
      ))}
    </ul>
  )
}
