import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './Layout.jsx'
import Home from './pages/Home.jsx'
import Education from './pages/Education.jsx'
import Projects from './pages/Projects.jsx'
import Activities from './pages/Activities.jsx'
import Plans from './pages/Plans.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

// Home.jsx keeps its own SECTIONS list for the Explore block — keep it in sync
const PAGES = [
  { path: '/', key: 'home', Page: Home },
  { path: '/education', key: 'education', Page: Education },
  { path: '/projects', key: 'projects', Page: Projects },
  { path: '/activities', key: 'activities', Page: Activities },
  { path: '/plans', key: 'plans', Page: Plans },
  { path: '/contact', key: 'contact', Page: Contact },
]

export default function App() {
  return (
    <BrowserRouter>
      <Layout pages={PAGES}>
        <Routes>
          {PAGES.map(({ path, Page }) => (
            <Route key={path} path={path} element={<Page />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
