import React from 'react'
import classes from './Product.module.css'
import { Card, Space } from 'antd';

export default function Product(props) {
  return (

    <Card hoverable
      style={{ width: 240 }}
      // bodyStyle={{ padding: 8 }}
      className={`${classes.Product}`}
      cover={<img src={props.item.img} />}
      styles={{ body: { padding: 8 } }}
    >
      <Space orientation="vertical" size={0}>
        <h2 className={`${classes.title}`}>{props.item.title}</h2>
        <div className={`${classes.mid}`}>
          <p className={`${classes.category}`}>分类：{props.item.category}</p>
          <p
            className={`${classes.stock} ${props.item.stock > 0 ? '' : classes.outof}`}
          >
            {props.item.stock > 0 ? '有货' : '无货'}
          </p></div>
        <div className={`${classes.foot}`}>
          <p className={`${classes.price}`}>{props.item.price}</p>
          <p className={`${classes.rating}`}>评分：{props.item.rating}</p>
        </div>
      </Space>
    </Card>

  )
}
