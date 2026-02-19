import BrandDirectoryPage from './pages/BrandDirectoryPage';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <BrandDirectoryPage />
      </main>
      <Footer />
    </div>
  );
}

export default App;
