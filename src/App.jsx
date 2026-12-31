import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import About from './pages/About'
import Services from './pages/Services'
import Industries from './pages/Industries'
import Process from './pages/Process'
import RequestManpower from './pages/RequestManpower'
import SubmitProfile from './pages/SubmitProfile'
import FAQs from './pages/FAQs'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/process" element={<Process />} />
        <Route path="/request-manpower" element={<RequestManpower />} />
        <Route path="/submit-profile" element={<SubmitProfile />} />
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
