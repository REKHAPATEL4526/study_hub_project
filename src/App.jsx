import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import HomePage from './pages/HomePage';
import CoursesPage from './pages/CoursesPage';
import SyllabusPage from './pages/SyllabusPage';
import FeaturesPage from './pages/FeaturesPage';
import NotesPage from './pages/NotesPage';
import QuizzesPage from './pages/QuizzesPage';
import DashboardPage from './pages/DashboardPage';
import ContactPage from './pages/ContactPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="courses" element={<CoursesPage />} />
          <Route path="syllabus/:examId" element={<SyllabusPage />} />
          <Route path="features" element={<FeaturesPage />} />
          <Route path="notes" element={<NotesPage />} />
          <Route path="quizzes" element={<QuizzesPage />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="contact" element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
