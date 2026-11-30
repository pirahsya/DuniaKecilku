import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AudioProvider } from './context/AudioProvider';
import { SessionFlowProvider } from './context/SessionFlowProvider';
import { CelebrationPage } from './pages/CelebrationPage';
import { DigitalMaterialPage } from './pages/DigitalMaterialPage';
import { HomePage } from './pages/HomePage';
import { InteractiveQuizPage } from './pages/InteractiveQuizPage';
import { RealWorldActivityPage } from './pages/RealWorldActivityPage';
import { ThemesPage } from './pages/ThemesPage';

export function App() {
  return (
    <AudioProvider>
      <SessionFlowProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/tema" element={<ThemesPage />} />
            <Route
              path="/tema/:themeId/materi"
              element={<DigitalMaterialPage />}
            />
            <Route
              path="/tema/:themeId/main"
              element={<InteractiveQuizPage mode="digital_quiz" />}
            />
            <Route
              path="/tema/:themeId/eksplorasi"
              element={<RealWorldActivityPage />}
            />
            <Route
              path="/tema/:themeId/lanjutan"
              element={<InteractiveQuizPage mode="follow_up" />}
            />
            <Route
              path="/tema/:themeId/selesai"
              element={<CelebrationPage />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </SessionFlowProvider>
    </AudioProvider>
  );
}

export default App;
