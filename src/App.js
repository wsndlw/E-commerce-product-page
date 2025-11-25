import React, { useEffect } from 'react'
import ProductList from './component/ProductList/ProductList';
import { Layout, Pagination, Divider } from 'antd'
import Filter from './component/Filter/Filter'
import Recommendations from './component/Recommendations/Recommendations'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts, setPagination } from './store/productsSlice'



const { Header, Content, Footer } = Layout

function App() {
  const dispatch = useDispatch()
  const { items, total, loading, pagination } = useSelector(s => s.products)

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])
  return (
    <Layout >
      <Header
        style={{
          fontSize: 22,
          fontWeight: 'bold',
          color: 'white',
          backgroundColor: 'orange'
        }}>
        电商商品列表页
      </Header>
      <Content style={{ padding: 24, maxWidth: 1200, margin: '0 auto', width: '100%' }}>
        <div className='recommend'>

        </div>
        <div className='list'>
          <Recommendations />
          <Filter />
          <ProductList items={items} loading={loading} />

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
            <Pagination
              current={pagination.current}
              pageSize={pagination.pageSize}
              total={total}
              showSizeChanger
              showTotal={(t) => `共 ${t} 件商品`}
              onChange={(page, pageSize) => { dispatch(setPagination({ current: page, pageSize })); dispatch(fetchProducts()) }}
            />
          </div>

        </div>
      </Content>

      <Footer style={{ textAlign: 'center' }}>
        <Divider />
        © {new Date().getFullYear()}电商商品列表页
      </Footer>
    </Layout>
  );
}

export default App;
