import { CurriculumVitae } from './components/CurriculumVitae';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SelectedWork } from './components/SelectedWork';

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header />
      <main id="top" className="flex-1">
        <Hero />
        <SelectedWork />
        <CurriculumVitae />
      </main>
      <Footer />
    </div>
  );
}

export default App;
