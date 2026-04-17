import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CareersPage from "./pages/CareersPage";
import FundraisingPage from "./pages/FundraisingPage";
import MergersAcquisitionsPage from "./pages/MergersAcquisitionsPage";
import BusinessAdvisoryPage from "./pages/BusinessAdvisoryPage";
import LiveDealsPage from "./pages/LiveDealsPage";
import AcademyPage from "./pages/AcademyPage";
import BlogPage from "./pages/BlogPage";
import ReportsPage from "./pages/ReportsPage";
import PodcastsPage from "./pages/PodcastsPage";
import ClientLoginPage from "./pages/ClientLoginPage";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/investment-banking/fundraising" element={<FundraisingPage />} />
          <Route path="/investment-banking/mergers-acquisitions" element={<MergersAcquisitionsPage />} />
          <Route path="/business-advisory" element={<BusinessAdvisoryPage />} />
          <Route path="/live-deals" element={<LiveDealsPage />} />
          <Route path="/academy" element={<AcademyPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/podcasts" element={<PodcastsPage />} />
          <Route path="/client-login" element={<ClientLoginPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
