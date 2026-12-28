import { Users } from 'lucide-react'
import { topicIcon } from './topicIcons'
import type { AudienceItem } from '../data/ministries'

/** Target ages / audience as contained rows, each with its own icon where
 *  the topic map names one and a people glyph otherwise. */
export function AudienceCard({ items }: { items: AudienceItem[] }) {
  return (
    <div
      className={`mx-auto grid max-w-3xl gap-4 sm:gap-5 ${
        items.length > 1 ? 'md:grid-cols-2' : ''
      }`}
    >
      {items.map((item) => {
        const Icon = topicIcon(item.value) ?? Users
        return (
        <div
          key={item.value}
          className="flex items-start justify-center gap-3 rounded-2xl border border-secondary-line bg-white p-4 shadow-card sm:gap-4 sm:p-5"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary-soft text-secondary-dark">
            <Icon size={18} aria-hidden="true" />
          </span>
          <div className="text-start">
            {item.label && <p className="font-bold text-ink">{item.label}</p>}
            {/* Unlabelled rows run at body size: they are the answer to the
                heading, not a louder voice than the paragraphs above. */}
            <p
              className={`text-pretty text-body ${item.label ? 'mt-1 leading-relaxed' : 'py-1 leading-loose'}`}
            >
              {item.value}
            </p>
          </div>
        </div>
        )
      })}
    </div>
  )
}
