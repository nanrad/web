import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { RecipeProvider } from './context/RecipeContext';
import { Layout } from './components/layout/Layout';
import { BuilderPage } from './pages/BuilderPage';
import { LibraryPage } from './pages/LibraryPage';

function App() {
  return (
    <RecipeProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<BuilderPage />} />
            <Route path="/library" element={<LibraryPage />} />
          </Routes>
        </Layout>
      </Router>
    </RecipeProvider>
  );
}

export default App;
