import { topicIcon } from './topicIcons'

/** Named entries — a service, an outcome — two to a row: each one's own icon
 *  beside its name, and the statement under the name. An entry with no icon
 *  of its own gets none rather than a generic mark. */
export function FeatureGrid({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5">
      {items.map((item) => {
        const Icon = topicIcon(item.title)
        return (
          <li
            key={item.title}
            className="flex gap-4 rounded-2xl border border-secondary-line bg-white p-5 shadow-card sm:p-6"
          >
            {Icon && (
              <Icon
                size={28}
                strokeWidth={1.6}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-secondary-dark"
              />
            )}
            <div className="min-w-0">
              <h3 className="text-lg font-black leading-snug text-ink text-balance">
                {item.title}
              </h3>
              <p className="mt-1.5 leading-relaxed text-body">{item.body}</p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
