import { ref, reactive } from 'vue'

interface DialogOptions<T> {
  defaultForm: T | (() => T)
}

interface DialogReturn<T extends Record<string, any>> {
  visible: typeof ref<boolean>
  form: T
  open: (data?: Partial<T>) => void
  close: () => void
}

export function useDialog<T extends Record<string, any>>(
  options: DialogOptions<T>,
): DialogReturn<T> {
  const visible = ref(false)
  const defaultForm = typeof options.defaultForm === 'function'
    ? (options.defaultForm as () => T)()
    : { ...options.defaultForm }
  const form = reactive<T>({ ...defaultForm }) as T

  function open(data?: Partial<T>) {
    if (data) {
      Object.assign(form, data)
    } else {
      Object.assign(form, defaultForm)
    }
    visible.value = true
  }

  function close() {
    visible.value = false
  }

  return { visible, form, open, close }
}
