import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Provider } from 'react-redux'
import store from './store'             // ← добавлен импорт store
import './index.css'
import Main from './main/Main'
import List from './list/List'
import MoviePage from './movie/MoviePage'
import Chart from './chart/Chart'
import Testing from './testing/Testing'

const router = createBrowserRouter([
  { path: "/", element: <Main /> },
  { path: "/list", element: <List /> },
  { path: "/movie/:id", element: <MoviePage /> },
  { path: "/chart", element: <Chart /> },
  { path: "/testing", element: <Testing /> },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
)