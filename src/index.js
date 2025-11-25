import React from "react"
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App.js'
import { Provider } from 'react-redux'
import store from './store'
import { App as AntdApp, ConfigProvider } from 'antd'



const root = ReactDOM.createRoot(document.getElementById('root'))

root.render(
  <Provider store={store}>
    <ConfigProvider locale={'zhCN'} theme={{ token: { colorPrimary: 'orange' } }}>
      <AntdApp>
        <App />
      </AntdApp>
    </ConfigProvider>

  </Provider>)