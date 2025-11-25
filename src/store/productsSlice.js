
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import localProducts from '../data/products'


export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { getState }) => {


    const { products } = getState()
    const { filters, sort, pagination } = products


    let data = [...localProducts]


    if (filters.keyword) {
      const kw = filters.keyword.toLowerCase()
      data = data.filter(p => p.title.toLowerCase().includes(kw))
    }
    if (filters.category && filters.category !== 'all') {
      data = data.filter(p => p.category === filters.category)
    }
    if (filters.onlyInStock) {
      data = data.filter(p => p.stock > 0)
    }
    if (filters.priceRange) {
      const [min, max] = filters.priceRange
      data = data.filter(p => p.price >= min && p.price <= max)
    }


    if (sort?.field) {
      const { field, order } = sort
      data.sort((a, b) => {
        const valA = a[field]
        const valB = b[field]
        if (valA === valB) return 0
        const res = valA > valB ? 1 : -1
        return order === 'descend' ? -res : res
      })
    }



    const total = data.length
    const start = (pagination.current - 1) * pagination.pageSize
    const items = data.slice(start, start + pagination.pageSize)



    await new Promise(res => setTimeout(res, 300))

    return { items, total }
  }
)

// 异步 thunk：拉取“猜你喜欢”推荐列表
export const fetchRecs = createAsyncThunk(
  'products/fetchRecs',
  async () => {

    const arr = [...localProducts]
    arr.sort(() => Math.random() - 0.5)

    await new Promise(res => setTimeout(res, 200))
    return arr.slice(0, 10)
  }
)

const productSlice = createSlice({
  name: 'product',
  initialState: {
    items: [],
    total: 0,
    loading: false,
    recs: [],
    recsLoading: false,
    filters: {
      keyword: '',
      category: 'all',
      priceRange: [0, 1000],
      onlyInStock: false
    },
    sort: {
      field: 'price',
      order: 'asc'
    },
    pagination: {
      current: 1,
      pageSize: 20
    }
  },
  reducers: {
    setFilters: (state, action) => {
      state.filters = {
        ...state.filters,
        ...action.payload
      }
      state.pagination.current = 1
    },
    setSort: (state, action) => {
      state.sort = action.payload
      state.pagination.current = 1
    },
    setPagination: (state, action) => {
      state.pagination = {
        ...state.pagination,
        ...action.payload
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, state => {
        state.loading = true
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.items
        state.total = action.payload.total
      })
      .addCase(fetchProducts.rejected, state => {
        state.loading = false
      })
      .addCase(fetchRecs.pending, state => {
        state.recsLoading = true
      })
      .addCase(fetchRecs.fulfilled, (state, action) => {
        state.recsLoading = false
        state.recs = action.payload
      })
      .addCase(fetchRecs.rejected, state => {
        state.recsLoading = false
      })
  }
})



export const { setFilters, setSort, setPagination } = productSlice.actions
export default productSlice.reducer

