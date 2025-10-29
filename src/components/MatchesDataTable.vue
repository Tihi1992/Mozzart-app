<template>
  <v-data-table-virtual
    :headers="matchTableHeaders"
    :items="props.items"
    fixed-header
    height="65vh"
    item-key="id"
    hide-default-body
    :loading="props.loading"
  >
    <template #loader>
      <v-skeleton-loader width="100%" type="table-tbody, table-tbody"></v-skeleton-loader>
    </template>
    <template v-slot:['header.favorites']>
      <v-tooltip text="Favorite matches column">
        <template v-slot:activator="{ props }">
          <v-icon v-bind="props" icon="mdi mdi-star" color="gold" />
        </template>
      </v-tooltip>
    </template>
    <template #tbody="{ items }">
      <transition-group name="row" tag="tbody">
        <tr
          v-for="match in items"
          :key="match.id"
          @click="emit('manageFavorites', match.id)"
          class="cursor-pointer"
        >
          <td><v-icon v-if="match.isFavorite" icon="mdi mdi-star" color="gold" /></td>
          <td>{{ match.sport }}</td>
          <td>{{ match.homeTeam }}</td>
          <td>{{ match.awayTeam }}</td>
          <td>{{ match.homeScore }}</td>
          <td>{{ match.awayScore }}</td>
          <td>{{ match.status }}</td>
          <td>{{ formatSerbianDate(match.matchTime) }}</td>
          <td>{{ match.league }}</td>
          <td>{{ match.venue }}</td>
        </tr>
      </transition-group>
    </template>
  </v-data-table-virtual>
</template>

<script setup lang="ts">
import { matchTableHeaders } from '@/constants/dataHeaders'
import type { Match } from '@/types/global';
import { formatSerbianDate } from '@/utils/formatters'

const props = defineProps<{
  items: Match[],
  loading: boolean
}>()

const emit = defineEmits<{
  (e: 'manageFavorites', payload: string): void
}>()
</script>

<style scoped lang="scss">
:deep(tbody) {
  position: relative;
}

:deep(tbody > tr) {
  position: relative;
  z-index: 0;
}

.row-move {
  transition: transform 0.25s ease;
}

.row-enter-from {
  outline: 2px solid #ffe066;
  outline-offset: 0;
  background: rgba(255, 240, 150, 0.25);
  opacity: 0.75;
  transform: translateY(6px);
}

.row-enter-active {
  transition:
    outline-color 1s ease,
    background-color 1s ease,
    opacity 0.25s ease,
    transform 0.25s ease;
}

.row-enter-to {
  outline-color: transparent;
  background-color: transparent;
  opacity: 1;
  transform: translateY(0);
}

.row-leave-from {
  outline: 2px solid #ff6b6b;
  outline-offset: 0;
  background: rgba(255, 107, 107, 0.12);
  opacity: 1;
  transform: translateY(0);
}

.row-leave-active {
  transition:
    outline-color 1s ease,
    background-color 1s ease,
    opacity 1s ease,
    transform 0.25s ease;
  position: absolute;
  left: 0;
  right: 0;
}

.row-leave-to {
  outline-color: transparent;
  background-color: transparent;
  opacity: 0;
  transform: translateY(-6px);
}

@media (prefers-reduced-motion: reduce) {
  .row-move,
  .row-enter-active,
  .row-leave-active {
    transition: none;
  }
}
</style>
