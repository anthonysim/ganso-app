import { cn } from '#/lib/utils'

const CORNER_CLASSES = {
  'top-left': [
    '-top-px -left-px',
    'top-0 left-0 rounded-tl-lg border-t border-l',
  ],
  'top-right': [
    '-top-px -right-px',
    'top-0 right-0 rounded-tr-lg border-t border-r',
  ],
  'bottom-left': [
    '-bottom-px -left-px',
    'bottom-0 left-0 rounded-bl-lg border-b border-l',
  ],
  'bottom-right': [
    '-right-px -bottom-px',
    'right-0 bottom-0 rounded-br-lg border-r border-b',
  ],
} as const

/**
 * Draws one rounded corner of a table's border over the cell it sits in,
 * filling the area outside the curve with the page background. When the table
 * wrapper doesn't clip (so a sticky header can attach to the page scroller),
 * these keep row backgrounds off the border arcs and redraw the rounded top
 * corners on the column header while it is stuck.
 */
export function TableCorner({
  corner,
  className,
}: {
  corner: keyof typeof CORNER_CLASSES
  className?: string
}) {
  const [box, arc] = CORNER_CLASSES[corner]
  return (
    <span
      aria-hidden
      className={cn(
        'pointer-events-none absolute size-3 overflow-hidden',
        box,
        className,
      )}
    >
      <span
        className={`absolute block size-6 shadow-[0_0_0_1rem_var(--background)] ${arc}`}
      />
    </span>
  )
}
