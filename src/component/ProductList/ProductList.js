import React from 'react'

import Product from '../Product/Product'

import { Row, Col, Card, Skeleton } from 'antd'

export default function ProductList({ items, loading }) {


  if (loading) {


    return (
      <Row gutter={[16, 16]} >
        {Array.from({ length: 8 }).map((_, i) => (
          <Col xs={24} sm={12} md={12} lg={6} key={i}>
            <Card>
              <Skeleton.Image active style={{ width: '100%', height: 200 }} />
              <Skeleton active paragraph={{ rows: 3 }} />
            </Card>
          </Col>
        ))}
      </Row>
    )
  }

  return (
    <Row gutter={[16, 16]} justify="center" style={{ maxWidth: 1600, margin: '0 auto' }}>
      {items.map(item => (
        <Col xs={24} sm={12} md={8} lg={6} key={item.id} style={{ display: 'flex', justifyContent: 'center' }}>
          <Product item={item} />
        </Col>
      ))}
    </Row>
  )
}
