import {
  Box,
  Button,
  Flex,
  Heading,
  Image,
  Text,
  VStack,
  Link,
} from "@chakra-ui/react";
import heroImage from "../assets/HeroImage.jpeg";
import { keyframes } from "@emotion/react";
import { forwardRef } from "react";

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

const Bio = forwardRef((props, ref) => {
  return (
    <Box
      mx="auto"
      p={8}
      mt={8}
      borderRadius="lg"
      boxShadow="lg"
      bg="white"
      ref={ref}
    >
      <Heading as="h2" fontSize="3xl" textAlign="center" mb={6}>
        About Me
      </Heading>
      <Flex
        direction={{ base: "column", md: "row" }}
        align="center"
        animation={`${fadeIn} 2s ease-in-out`}
      >
        {/* Left Section - Image */}
        <Box flex="1" mb={{ base: 6, md: 0 }}>
          <Image
            src={heroImage}
            alt="Chef Durga Khadka"
            borderRadius="lg"
            boxShadow="md"
          />
        </Box>

        {/* Right Section - Text Content */}
        <VStack flex="2" align="start" spacing={4} pl={{ md: 8 }}>
          <Heading as="h3" fontSize="2xl">
            I'm Aashish Karki and I'm a{" "}
            <Text as="span" color="blue.600">
              Computer Engineering Student
            </Text>
          </Heading>
          <Text fontSize="md" color="gray.600">
            I am Aashish Karki, a dedicated Computer Engineering student at the
            Institute of Engineering, Pulchowk Campus, maintaining a strong
            academic record while serving as the Technical Coordinator for the
            Kathmandu Valley Leo Club and winning multiple hackathons. I have
            gained valuable experience through projects and roles that have
            honed my full-stack development and AI skills. Participating in
            international programs, such as the EBA Hokkaido Fieldwork in Japan,
            the APIE Camp in Malaysia, and the Huawei Seeds for the Future
            program in China, has expanded my perspective and reinforced my
            ability to work collaboratively in cross-cultural settings. With a
            strong foundation in problem-solving, leadership, and a proactive
            approach to learning, I strive to approach every challenge with
            humility, dedication, and a commitment to making a meaningful impact
            in the tech world and humanity as a whole.
          </Text>
          <Link href="/experiences">
            <Button colorScheme="blue" size="lg" mt={4}>
              Know More
            </Button>
          </Link>
          <Link href="/contact">
            <Button colorScheme="blue" size="lg" mt={4}>
              Contact Me
            </Button>
          </Link>
        </VStack>
      </Flex>
    </Box>
  );
});

Bio.displayName = "Bio";

export default Bio;
