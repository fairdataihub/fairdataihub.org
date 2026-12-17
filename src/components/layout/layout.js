import Footer from '../ui/footer';
import NavMenu from '../ui/navbar';
import Snowfall from '../ui/snowfall';

export default function Layout({ children }) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only rounded-md bg-black px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-1000 focus:px-4 focus:py-2"
      >
        Skip to main content
      </a>

      <NavMenu />

      <main id="main-content" tabIndex={-1} className="outline-none">
        {children}
      </main>

      <Footer />

      <Snowfall />
    </>
  );
}
