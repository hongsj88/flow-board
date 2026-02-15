import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-kawaii-pattern">
      <div className="text-center bubble-border sticker-gloss bg-white/95 px-8 py-10 rounded-2xl">
        <h1 className="mb-4 text-4xl font-bold font-bubble text-bubble">404</h1>
        <p className="mb-4 text-xl text-kawaii-text font-kawaii">Oops! Page not found</p>
        <a href="/" className="text-kawaii-hotpink font-bubble font-semibold underline hover:text-kawaii-cyan transition-colors">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
