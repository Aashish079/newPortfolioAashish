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
import { Link as RouterLink } from "react-router-dom";
import { glassCardStrong } from "../styles/glass";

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
      maxW="1100px"
      ref={ref}
      {...glassCardStrong}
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
            I'm Aashish Karki, a{" "}
            <Text as="span" color="blue.600">
              Computer Engineer
            </Text>
          </Heading>
          <Text fontSize="md" color="gray.600">
            I am Aashish Karki, a Computer Engineering graduate from the
            Institute of Engineering, Pulchowk Campus, currently working as an
            Associate Security Operations Engineer at Guardsix (formerly
            Logpoint), where I build detection rules, SOAR playbooks, and
            security analytics for SOC teams. I placed as Second Runner-Up
            (Individual Category) at the IEEE Nepal Section All Nepal Capture
            the Flag competition and am currently an APNIC Fellow, training in
            internet routing, network automation, and enterprise security. I
            have gained hands-on experience through cloud, AI, and full-stack
            projects, and international programs such as the EBA Hokkaido
            Fieldwork in Japan, the APIE Camp in Malaysia, and the Huawei Seeds
            for the Future program in China, which expanded my perspective and
            reinforced my ability to work collaboratively in cross-cultural
            settings. With a strong foundation in problem-solving, security,
            and a proactive approach to learning, I strive to approach every
            challenge with humility, dedication, and a commitment to making a
            meaningful impact in the tech world and humanity as a whole.
          </Text>
          <Link as={RouterLink} to="/experiences">
            <Button colorScheme="blue" size="lg" mt={4}>
              Know More
            </Button>
          </Link>
          <Link as={RouterLink} to="/contact">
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
