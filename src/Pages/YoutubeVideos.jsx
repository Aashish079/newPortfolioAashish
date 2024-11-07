import { Box } from "@chakra-ui/react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Info from "../components/Info";

const YoutubeVideos = () => {
  return (
    <Box display="flex" flexDirection="column" minHeight="100vh">
      <Navbar />
      <Info />
      <Footer />
    </Box>
  );
};

export default YoutubeVideos;
