import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import CoverPage from "./cover/CoverPage";
import HeritageHome from "./prototypes/heritage/Home";
import BharatHome from "./prototypes/bharat/Home";
import BengalHome from "./prototypes/bengal/Home";

function ComingSoon({ name }: { name: string }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 text-center p-6">

      <span className="text-swarn-gold tracking-widest text-xs">
        SWARN EARTH
      </span>

      <h1 className="text-6xl font-heading text-swarn-gold">
        {name}
      </h1>

      <p>Design experience under development.</p>

      <Link
        to="/"
        className="border border-swarn-gold px-6 py-3"
      >
        Return to Cover Page
      </Link>

    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CoverPage />} />
        <Route path="/heritage" element={<HeritageHome />} />
        <Route path="/bharat" element={<BharatHome />} />
        <Route path="/bengal" element={<BengalHome />} />

        <Route
          path="/signature"
          element={<ComingSoon name="Swarn Signature" />}
        />

        <Route
          path="*"
          element={<ComingSoon name="Page Not Found" />}
        />
      </Routes>
    </BrowserRouter>
  );
}