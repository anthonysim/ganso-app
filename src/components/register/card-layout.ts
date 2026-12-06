/**
 * Below this content width the register table is shown as a list of cards: each <tr> becomes a
 * grid and its cells are placed by column. The markup stays one table, so selection, keyboard
 * navigation and the columns are shared by both layouts.
 */
export const TABLE = '@max-[40rem]/main:block'

export const CARD_ROW =
  '@max-[40rem]/main:grid @max-[40rem]/main:grid-cols-[auto_minmax(0,1fr)_auto_auto] @max-[40rem]/main:items-center @max-[40rem]/main:gap-x-2 @max-[40rem]/main:px-2 @max-[40rem]/main:py-1.5'

/** A row with a single full-width cell. */
export const WIDE_ROW = '@max-[40rem]/main:block'
export const WIDE_CELL = '@max-[40rem]/main:block'

const DETAIL =
  '@max-[40rem]/main:text-muted-foreground @max-[40rem]/main:p-0 @max-[40rem]/main:text-xs'

/**
 * Free text (payee, category, memo, account) may break anywhere and, as a table, asks for at most
 * 16rem, so a long unbroken string such as a bank import reference wraps instead of widening the
 * table past its box or crowding the other columns. A too-wide table makes the register scroll
 * sideways, which unpins its sticky column header.
 */
const TEXT = 'wrap-anywhere @min-[40rem]/main:max-w-64'

/** Card position per column id. */
export const CELL: Record<string, string | undefined> = {
  select:
    '@max-[40rem]/main:col-start-1 @max-[40rem]/main:row-start-1 @max-[40rem]/main:flex @max-[40rem]/main:p-1',
  payeeName: `@max-[40rem]/main:col-start-2 @max-[40rem]/main:row-start-1 @max-[40rem]/main:p-0 ${TEXT}`,
  outflow:
    '@max-[40rem]/main:col-start-3 @max-[40rem]/main:row-start-1 @max-[40rem]/main:p-0',
  inflow:
    '@max-[40rem]/main:col-start-3 @max-[40rem]/main:row-start-1 @max-[40rem]/main:p-0',
  cleared:
    '@max-[40rem]/main:col-start-4 @max-[40rem]/main:row-start-1 @max-[40rem]/main:p-1',
  date: `@max-[40rem]/main:col-start-2 @max-[40rem]/main:row-start-2 ${DETAIL}`,
  categoryName: `${TEXT} @max-[40rem]/main:col-start-3 @max-[40rem]/main:row-start-2 @max-[40rem]/main:max-w-48 @max-[40rem]/main:truncate @max-[40rem]/main:text-right ${DETAIL}`,
  actions:
    '@max-[40rem]/main:col-start-4 @max-[40rem]/main:row-start-2 @max-[40rem]/main:p-0',
  accountName: `${TEXT} @max-[40rem]/main:col-span-2 @max-[40rem]/main:col-start-2 @max-[40rem]/main:row-start-3 ${DETAIL}`,
  memo: `@max-[40rem]/main:col-span-2 @max-[40rem]/main:col-start-2 @max-[40rem]/main:row-start-4 ${TEXT} ${DETAIL}`,
  balance: '@max-[40rem]/main:hidden',
}
