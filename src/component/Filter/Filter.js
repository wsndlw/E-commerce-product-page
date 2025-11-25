import React, { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Space, Segmented, Card, Row, Col, Input, Select, Slider, Checkbox } from 'antd'
import { fetchProducts, setFilters, setSort } from '../../store/productsSlice'
import debounce from 'lodash.debounce'

const categories = [
  { label: '全部', value: 'all' },
  { label: '手机', value: '手机' },
  { label: '电脑', value: '电脑' },
  { label: '家电', value: '家电' },
  { label: '服饰', value: '服饰' },
  { label: '美妆', value: '美妆' },
]

export default function Filter() {
  const dispatch = useDispatch()
  const { filters, sort } = useSelector(state => state.products)
  const [inputKeyword, setInputKeyword] = useState(filters.keyword)
  const debouncedUpdate = useMemo(() => debounce((values) => {
    dispatch(setFilters(values))
    dispatch(fetchProducts())
  }, 400), [dispatch])

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  return (
    <Card style={{ marginBottom: 16 }}>
      <Row gutter={[16, 16]}>

        <Col xs={24} md={8}>
          <Input
            placeholder="搜索商品关键词"
            value={inputKeyword}
            onChange={e => {
              setInputKeyword(e.target.value)
              debouncedUpdate({ keyword: e.target.value })
            }}
            allowClear
          />
        </Col>


        <Col xs={24} sm={12} md={6}>
          <Select
            options={categories}
            value={filters.category}
            onChange={v => debouncedUpdate({ category: v })}
            style={{ width: '100%' }}
          />
        </Col>


        <Col xs={24} sm={12} md={6}>
          <Slider
            range min={0} max={1000}
            value={filters.priceRange}
            tooltip={{ formatter: v => `¥${v}` }}
            onChange={v => debouncedUpdate({ priceRange: v })}
          />
        </Col>


        <Col xs={24} sm={12} md={4}>
          <Checkbox
            checked={filters.onlyInStock}
            onChange={e => debouncedUpdate({ onlyInStock: e.target.checked })}
          >仅看有货</Checkbox>
        </Col>


        <Col span={24}>
          <Space>
            <p>排序：</p>
            <Segmented
              options={[
                { label: '价格升序', value: 'price-asc' },
                { label: '价格降序', value: 'price-desc' },
                { label: '评分升序', value: 'rating-asc' },
                { label: '评分降序', value: 'rating-desc' },
              ]}
              value={`${sort.field}-${sort.order === 'descend' ? 'desc' : 'asc'}`}
              onChange={(val) => {
                const [field, ord] = String(val).split('-')
                const order = ord === 'desc' ? 'descend' : 'asc'
                dispatch(setSort({ field, order }))
                dispatch(fetchProducts())
              }}
            />
          </Space>
        </Col>
      </Row>
    </Card>
  )
}
