import { ref, type Ref } from 'vue'

interface PaginationOptions {
  pageSize?: number
  immediate?: boolean
}

interface PaginationReturn<T> {
  list: Ref<T[]>
  total: Ref<number>
  page: Ref<number>
  size: Ref<number>
  loading: Ref<boolean>
  keyword: Ref<string>
  fetchList: () => Promise<void>
  setKeyword: (kw: string) => void
  reset: () => void
}

export function usePagination<T>(
  fetcher: (page: number, size: number, keyword?: string) => Promise<{ list: T[]; total: number }>,
  options: PaginationOptions = {},
): PaginationReturn<T> {
  const { pageSize = 10, immediate = true } = options

  const list = ref<T[]>([]) as Ref<T[]>
  const total = ref(0)
  const page = ref(1)
  const size = ref(pageSize)
  const loading = ref(false)
  const keyword = ref('')

  async function fetchList() {
    loading.value = true
    try {
      const data = await fetcher(page.value, size.value, keyword.value || undefined)
      list.value = data.list
      total.value = data.total
    } catch {
      // error handled by interceptor
    } finally {
      loading.value = false
    }
  }

  function setKeyword(kw: string) {
    keyword.value = kw
    page.value = 1
    fetchList()
  }

  function reset() {
    page.value = 1
    keyword.value = ''
    fetchList()
  }

  if (immediate) {
    fetchList()
  }

  return { list, total, page, size, loading, keyword, fetchList, setKeyword, reset }
}
