import type { DataTableHeader } from 'vuetify'

export const matchTableHeaders: DataTableHeader[] = [
  { title: '', value: 'favorites', sortable: false },
  { title: 'Sport', value: 'sport', sortable: true },
  { title: 'Home Team', value: 'homeTeam', sortable: true },
  { title: 'Away Team', value: 'awayTeam', sortable: true },
  { title: 'Home Score', value: 'homeScore', sortable: true },
  { title: 'Away Score', value: 'awayScore', sortable: true },
  { title: 'Status', value: 'status', sortable: true },
  { title: 'Match Time', value: 'matchTime', sortable: true },
  { title: 'League', value: 'league', sortable: true },
  { title: 'Venue', value: 'venue', sortable: true },
]
