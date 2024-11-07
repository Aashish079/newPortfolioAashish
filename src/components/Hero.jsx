import { Box, Image, Heading, Text, Button } from "@chakra-ui/react";
import coverPhoto from "../assets/Cover.png";
import { keyframes } from "@emotion/react";

// Animation
const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const Hero = ({ onExploreClick }) => {
  return (
    <Box position="relative">
      <Image
        src={coverPhoto}
        alt="Chef Durga Khadka"
        objectFit="cover"
        w="100%"
        h={{ base: "300px", md: "400px", lg: "600px" }}
      />
      <Box
        position="absolute"
        top="50%"
        left="50%"
        transform="translate(-50%, -50%)"
        textAlign="center"
        color="white"
      >
        <Heading
          as="h1"
          size={{ base: "l", md: "2xl" }}
          mb="4"
          animation={`${fadeIn} 2s ease-in-out`}
        >
          Welcome to Aashish Karki&apos;s Website
        </Heading>
        <Text fontSize="lg" mb="6" animation={`${fadeIn} 2s ease-in-out`}>
          Discover more about Aashish Karki 
        </Text>
        <Button colorScheme="blue" size="lg" onClick={onExploreClick}>
          Explore
        </Button>
      </Box>
    </Box>
  );
};

export default Hero;
