import {
  Box,
  Text,
  VStack,
  AspectRatio,
  Grid,
  keyframes,
} from "@chakra-ui/react";
import { withPageTransition } from "../context/TransitionContext";

// Dummy array of YouTube video links/ Will be dynamically fetched from the backend
const videoLinks = [
  "https://youtu.be/tkx9H6RU-XA?si=0TUXk6_OnwiM_vnU",
  "https://youtu.be/UGqkGgb4Mk4?si=v5iE5xnjEi2ZSffa",
  "https://youtu.be/OpwFMHHNPLg?si=VUj3NTH4W6wR5VCO",
];

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(200px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

// Function to convert YouTube URL to embed format
const convertToEmbedUrl = (url) => {
  const urlObj = new URL(url);
  let videoId = "";

  if (
    urlObj.hostname === "youtube.com" ||
    urlObj.hostname === "www.youtube.com"
  ) {
    if (urlObj.pathname === "/watch") {
      videoId = urlObj.searchParams.get("v");
    } else if (urlObj.pathname.startsWith("/shorts")) {
      videoId = urlObj.pathname.split("/")[2];
    }
  } else if (urlObj.hostname === "youtu.be") {
    videoId = urlObj.pathname.split("/")[1];
  }

  return `https://www.youtube.com/embed/${videoId}`;
};

const Info = () => {
  return (
    <Box flex="1" p={5} mt={8} maxW="1200px" mx="auto">
      <Text fontSize="2xl" fontWeight="bold" mb={5} textAlign="center">
        Videos:
      </Text>
      <Grid
        templateColumns={{ base: "1fr", md: "1fr 1fr", lg: "1fr 1fr 1fr" }}
        gap={6}
      >
        {videoLinks.map((video, index) => (
          <Box
            key={index}
            p={4}
            borderRadius="md"
            boxShadow="md"
            bg="white"
            _hover={{ boxShadow: "lg" }}
            animation={`${fadeIn} 2.5s ease-in-out ${index * 0.1}s forwards`}
          >
            <VStack spacing={3}>
              <AspectRatio ratio={16 / 9} w="full">
                <iframe
                  src={convertToEmbedUrl(video)}
                  title={`YouTube video player ${index}`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </AspectRatio>
            </VStack>
          </Box>
        ))}
      </Grid>
    </Box>
  );
};

export default withPageTransition(Info);
