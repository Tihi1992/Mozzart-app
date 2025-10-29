import { reactive } from 'vue'

export const SNACKBAR_STATUSES = ['success', 'error'] as const

type SnackbarStatus = (typeof SNACKBAR_STATUSES)[number]

type ShowSnackbarPayload = {
  msg: string
  status: SnackbarStatus
  timeout?: number
}

const snackbar = reactive({ open: false, message: '', status: 'success' as SnackbarStatus })

export const useSnackbar = () => {
  const showSnackbar = ({ msg, status = 'success', timeout = 4000 }: ShowSnackbarPayload) => {
    snackbar.message = msg
    snackbar.open = true
    snackbar.status = status

    setTimeout(() => (snackbar.open = false), timeout)
  }

  return { snackbar, showSnackbar }
}
