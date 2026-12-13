import type { SearchType } from '@/lib/marketplace'
import SearchTypePicker from '@/components/SearchTypePicker'

interface Props {
  q?: string
  type?: SearchType
  /** Large in the home's hero, compact in Synergi's bar. */
  size?: 'hero' | 'bar'
}

/** The search of the marketplace: what to look in, then the words. A plain form: it searches everything even before its menu's script has loaded. */
export default function MarketSearch({ q = '', type = 'all', size = 'bar' }: Props) {
  return (
    <form className={`mk-search mk-search--${size}`} action="/search" role="search" aria-label="Search Synergi">
      <SearchTypePicker initial={type} />
      <label className="mk-search-field">
        <span className="sr-only">Search</span>
        <input type="search" name="q" defaultValue={q} placeholder={size === 'hero' ? 'Try "contract review" or "invoices"' : 'Search Synergi'} autoComplete="off" />
      </label>
      <button type="submit" className="mk-search-go" aria-label="Search">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
      </button>
    </form>
  )
}
