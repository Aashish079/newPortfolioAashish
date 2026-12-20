import { Box, ChakraProvider } from "@chakra-ui/react";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { TransitionProvider, useTransition } from "./context/TransitionContext";
import { useEffect } from "react"; // Add this import
import HomePage from "./Pages/HomePage";
import GalleryPage from "./Pages/GalleryPage";
import ExperiencesPage from "./Pages/ExperiencesPage";
import WorkExperiencePage from "./Pages/WorkExperiencePage";
import YoutubeVideos from "./Pages/YoutubeVideos";
import ContactMe from "./Pages/ContactMe";
import FollowPage from "./Pages/FollowPage";
import Assignments from "./Pages/Assignments/Assignments";
import EmbeddedAssignment from "./Pages/EmbeddedAssignment";
import CampusNetworkStudy from "./Pages/CampusNetworkStudy";
import SecurityOpsSyllabus from "./Pages/SecurityOpsSyllabus";
import AdvancedSecOpsSyllabus from "./Pages/AdvancedSecOpsSyllabus";
import GenAISyllabus from "./Pages/GenAISyllabus";
import AdexApprenticeshipCertificate from "./Pages/AdexApprenticeshipCertificate";

// Create a new component to handle the YouTube redirect
const RedirectToYouTube = () => {
  useEffect(() => {
    // Replace this URL with your specific YouTube video URL
    window.location.href = "https://youtu.be/YDH21FRGBbw";
  }, []);
  
  return null; // This component doesn't render anything
};

const App = () => {
  return (
    <ChakraProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <TransitionProvider>
          <Box>
            <AnimatedRoutes />
          </Box>
        </TransitionProvider>
      </BrowserRouter>
    </ChakraProvider>
  );
};

const AnimatedRoutes = () => {
  const location = useLocation();
  const { setTransition } = useTransition();
  const navigate = useNavigate();

  // Updated transition direction based on navigation
  const handleNavigation = (path) => {
    const currentPath = location.pathname;
    const paths = [
      "/",
      "/gallery",
      "/masterclass",
      "/upcommingevents",
      "/work-experience",
      "/experiences",
      "/Info",
      "/contact",
      "/follow",
      "/AI_Assignment1_2024",
      "/campus-network-study"
    ];
    const currentIndex = paths.indexOf(currentPath);
    const targetIndex = paths.indexOf(path);

    setTransition({
      direction: targetIndex > currentIndex ? "forward" : "backward",
      duration: 0.5,
    });

    navigate(path);
  };

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage onNavigate={handleNavigation} />} />
        <Route
          path="/gallery"
          element={<GalleryPage onNavigate={handleNavigation} />}
        />
        <Route
          path="/work-experience"
          element={<WorkExperiencePage onNavigate={handleNavigation} />}
        />
        <Route
          path="/experiences"
          element={<ExperiencesPage onNavigate={handleNavigation} />}
        />
        <Route
          path="/Info"
          element={<YoutubeVideos onNavigate={handleNavigation} />}
        />
        <Route
          path="/contact"
          element={<ContactMe onNavigate={handleNavigation} />}
        />
        <Route
          path="/Follow"
          element={<FollowPage onNavigate={handleNavigation} />}
        />
        <Route
          path="/AI_Assignment1_2024"
          element={<Assignments onNavigate={handleNavigation} />}
        />
        <Route
          path="/EmbeddedAssignment1"
          element={<EmbeddedAssignment onNavigate={handleNavigation} />}
        />
        <Route
          path="/campus-network-study"
          element={<CampusNetworkStudy onNavigate={handleNavigation} />}
        />
        <Route
          path="/SecurityOps-Syllabus"
          element={<SecurityOpsSyllabus />}
        />
        <Route
          path="/AdvancedSecOps-Syllabus"
          element={<AdvancedSecOpsSyllabus />}
        />
        <Route
          path="/GenAI-Syllabus"
          element={<GenAISyllabus />}
        />
        <Route
          path="/Adex-Apprenticeship-Certificate"
          element={<AdexApprenticeshipCertificate />}
        />
        {/* Add the new route for YouTube redirect */}
        <Route
          path="/OSPresentationVideo"
          element={<RedirectToYouTube />}
        />
      </Routes>
    </AnimatePresence>
  );
};

export default App;