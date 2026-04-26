import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import ListPage from './pages/ListPage'
import DetailPage from './pages/DetailPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<ListPage />} />
        <Route path="/songs/:slug" element={<DetailPage />} />
      </Route>
    </Routes>
  )
}
