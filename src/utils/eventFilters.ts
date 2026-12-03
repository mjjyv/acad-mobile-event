import { EventItem, FilterState } from '../types';

export interface EventFilterCriteria {
  query?: string;
  filter?: FilterState;
  filterActive?: boolean;
  categoryOverride?: string | null;
}

/**
 * Applies search query, category selection, time preset, and price range uniformly
 * across Home, Search, and Map views.
 */
export function filterEvents(
  events: EventItem[],
  { query = '', filter, filterActive = false, categoryOverride = null }: EventFilterCriteria
): EventItem[] {
  const q = query.trim().toLowerCase();

  return events.filter((ev) => {
    if (categoryOverride && ev.category !== categoryOverride) {
      return false;
    }

    if (filterActive && filter) {
      if (filter.categories.length > 0 && !filter.categories.includes(ev.category)) {
        return false;
      }
      if (ev.price < filter.priceMin || ev.price > filter.priceMax) {
        return false;
      }
      if (
        filter.timePreset &&
        filter.timePreset !== 'custom' &&
        ev.timeTag !== filter.timePreset
      ) {
        return false;
      }
    }

    if (q) {
      const hay = `${ev.title} ${ev.venueName} ${ev.address} ${ev.category} ${ev.city}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }

    return true;
  });
}
