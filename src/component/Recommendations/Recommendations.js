import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Product from '../Product/Product'

import classes from './Recommendations.module.css'
import { Card, Button, Skeleton } from 'antd'
import { LeftOutlined, RightOutlined } from '@ant-design/icons'
import { fetchRecs } from '../../store/productsSlice'


export default function Recommendations() {
  const dispatch = useDispatch()
  const { recs, recsLoading } = useSelector(s => s.products)

  useEffect(() => { dispatch(fetchRecs()) }, [dispatch])
  const [scrollRef, setScrollRef] = useState(null)
  const scrollBy = (dx) => {
    if (scrollRef) scrollRef.scrollBy({ left: dx, behavior: 'smooth' })
  }

  return (
    <Card style={{ marginBottom: 16 }} title={
      <div className={`${classes.header}`}>
        <span>猜你喜欢</span>
        <div className={`${classes.btn}`}>
          <Button size="small" icon={<LeftOutlined />} onClick={() => scrollBy(-300)} style={{ marginRight: 8 }} />
          <Button size="small" icon={<RightOutlined />} onClick={() => scrollBy(300)} />
        </div>
      </div>
    }
    >
      {recsLoading ? (
        <div className={classes.container}>
          {Array.from({ length: 8 }).map((_, i) => (
            <div className={classes.skeletonItem} key={i}>
              <Skeleton.Image active style={{ width: 200, height: 120 }} />
              <Skeleton active paragraph={{ rows: 2 }} title={false} style={{ width: 200 }} />
            </div>
          ))}
        </div>
      ) : (
        <div ref={setScrollRef} className={classes.container}>
          {recs.map(item => (
            <div className={classes.item} key={item.id}>
              <Product item={item} />
            </div>
          ))}
        </div>
      )}
    </Card>
  )
}
