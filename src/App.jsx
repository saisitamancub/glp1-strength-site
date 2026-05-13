import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Education from './pages/Education'
import StarterGuide from './pages/StarterGuide'
import PaidToolkit from './pages/PaidToolkit'
import Trackers from './pages/Trackers'
import About from './pages/About'
import References from './pages/References'
import Disclaimer from './pages/Disclaimer'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import Article1 from './pages/articles/Article1'
import Article2 from './pages/articles/Article2'
import Article3 from './pages/articles/Article3'
import Article4 from './pages/articles/Article4'
import Article5 from './pages/articles/Article5'
import Article6 from './pages/articles/Article6'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/education" element={<Education />} />
        <Route path="/education/article-1" element={<Article1 />} />
        <Route path="/education/article-2" element={<Article2 />} />
        <Route path="/education/article-3" element={<Article3 />} />
        <Route path="/education/article-4" element={<Article4 />} />
        <Route path="/education/article-5" element={<Article5 />} />
        <Route path="/education/article-6" element={<Article6 />} />
        <Route path="/starter-guide" element={<StarterGuide />} />
        <Route path="/toolkit" element={<PaidToolkit />} />
        <Route path="/trackers" element={<Trackers />} />
        <Route path="/about" element={<About />} />
        <Route path="/references" element={<References />} />
        <Route path="/disclaimer" element={<Disclaimer />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
      </Routes>
    </Layout>
  )
}
