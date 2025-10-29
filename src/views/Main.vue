<template>
  <main>
    <Navbar />
    <section aria-labelledby="matches">
      <h3 id="matches" class="title">Current matches</h3>
      <v-row>
        <MatchFilters v-model="filterValues" :leagues="getLeagues" />
        <v-col cols="12" md="6" class="d-flex align-end">
          <p class="pb-3">Clicking on the match you make it favorite</p>
        </v-col>
      </v-row>
      <MatchesDataTable
        :items="getFilteredMatches"
        :loading="loading"
        @manageFavorites="manageFavorites"
      />
    </section>
    <Snackbar />
  </main>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref, computed } from 'vue'
import axiosClient from '@/api/axios'
import type { Match, MatchFiltersType } from '@/types/global'
import MatchFilters from '@/components/MatchFilters.vue'
import MatchesDataTable from '@/components/MatchesDataTable.vue'
import Navbar from '@/components/Navbar.vue'
import Snackbar from '@/components/Snackbar.vue'
import { useSnackbar } from '@/composables/useSnackbar'

const { showSnackbar } = useSnackbar()

const loading = ref(false)
const matches = ref<Match[]>([])
const favoriteMatchIds = ref<Set<string>>(new Set())

let interval: number | undefined

const getLeagues = computed(() => [...new Set(matches.value.map((match) => match.league))])
const filterValues = ref<MatchFiltersType>({
  leagues: [],
  teamName: '',
})

const getFilteredMatches = computed(() => {
  const { leagues, teamName } = filterValues.value

  const selectedLeagues = new Set(leagues)
  const searchedTeam = teamName.trim().toLowerCase() || ''

  const newList = matches.value.filter((m) => {
    if (leagues.length && !selectedLeagues.has(m.league)) return false

    if (
      searchedTeam.length &&
      !m.homeTeam.toLowerCase().includes(searchedTeam) &&
      !m.awayTeam.toLowerCase().includes(searchedTeam)
    ) {
      return false
    }
    return true
  })

  return newList
})

const manageFavorites = (id: string) => {
  if (favoriteMatchIds.value.has(id)) favoriteMatchIds.value.delete(id)
  else favoriteMatchIds.value.add(id)

  matches.value = matches.value.map((m) => (m.id === id ? { ...m, isFavorite: !m.isFavorite } : m))
}

const getCurrentMatches = async () => {
  try {
    const { matches: currentMatches } = (await axiosClient.get('/matches'))?.data

    if (!currentMatches.length) return []

    const newFavoriteMatchIdsList: string[] = []

    matches.value = currentMatches.map((cm: Match) => {
      if (favoriteMatchIds.value.has(cm.id)) {
        newFavoriteMatchIdsList.push(cm.id)
        return { ...cm, isFavorite: true }
      }
      return { ...cm, isFavorite: false }
    })

    favoriteMatchIds.value = new Set([...newFavoriteMatchIdsList])

    loading.value = false

    return currentMatches
  } catch (err: any) {
    showSnackbar({ msg: err.message || 'Something went wrong', status: 'error' })
  }
}

onMounted(async () => {
  loading.value = true

  const currentMatches = await getCurrentMatches()

  if (currentMatches.length) {
    loading.value = false
  }

  interval = setInterval(async () => getCurrentMatches(), 7000)
})

onUnmounted(() => {
  if (interval) clearInterval(interval)
})
</script>

<style scoped lang="scss">
.title {
  margin: 3rem 0 1rem 0;
}
</style>
