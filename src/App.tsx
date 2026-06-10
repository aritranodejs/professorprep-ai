import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { SubjectPage } from './pages/SubjectPage'
import { TopicPage } from './pages/TopicPage'
import { SearchPage } from './pages/SearchPage'
import { CodingPage } from './pages/CodingPage'
import { CodingDetailPage } from './pages/CodingDetailPage'
import { MockInterviewPage } from './pages/MockInterviewPage'
import { HRPage } from './pages/HRPage'
import { BookmarksPage } from './pages/BookmarksPage'
import { RevisionPage } from './pages/RevisionPage'
import { DashboardPage } from './pages/DashboardPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="subject/:subjectId" element={<SubjectPage />} />
        <Route path="subject/:subjectId/topic/:topicId" element={<TopicPage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="coding" element={<CodingPage />} />
        <Route path="coding/:problemId" element={<CodingDetailPage />} />
        <Route path="mock-interview" element={<MockInterviewPage />} />
        <Route path="hr" element={<HRPage />} />
        <Route path="bookmarks" element={<BookmarksPage />} />
        <Route path="revision" element={<RevisionPage />} />
      </Route>
    </Routes>
  )
}
