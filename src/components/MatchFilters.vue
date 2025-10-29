<template>
  <v-col cols="6" md="3">
    <v-autocomplete
      v-model="filterValues.leagues"
      clearable
      chips
      label="Filter by leagues"
      :items="props.leagues"
      multiple
      hide-details="auto"
    />
  </v-col>
  <v-col cols="6" md="3">
    <v-text-field
      v-model="teamNameModel"
      prepend-inner-icon="mdi mdi-magnify"
      clearable
      label="Search by team name"
      hide-details="auto"
    />
  </v-col>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { debounce } from '@/utils/debounce'
import type { MatchFiltersType } from '@/types/global'

const props = defineProps<{
  modelValue: MatchFiltersType
  leagues: string[]
}>()

const filterValues = ref({ ...props.modelValue, leagues: [...props.modelValue.leagues] })

const updateTeamName = debounce((val: string) => {
  filterValues.value.teamName = val
}, 500)

const teamNameModel = computed({
  get: () => filterValues.value.teamName,
  set: (val: string) => updateTeamName(val),
})

watch(filterValues, (val) => emit('update:modelValue', val), { deep: true })

const emit = defineEmits<{
  (e: 'update:modelValue', payload: MatchFiltersType): void
}>()
</script>
