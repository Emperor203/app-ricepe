import { Routes, Route, Outlet } from 'react-router-dom';
import Home from './pages/Home';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import RecipeDetail from './pages/RecipeDetail';
import Favorites from './pages/Favorites';
import { LangProvider } from './utils/i18n';

function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--fv-bg)] text-[var(--fv-ink)]">
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <LangProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="recipes/:id" element={<RecipeDetail />} />
          <Route path="favorites" element={<Favorites />} />
        </Route>
      </Routes>
    </LangProvider>
  );
}

export default App;
