import {
  Box,
  Flex,
  Text,
  VStack,
  HStack,
  Divider,
  Icon,
  Stack,
  keyframes,
  Button,
  UnorderedList,
  ListItem,
  Link as ChakraLink
} from "@chakra-ui/react";

import { FaGlobeAsia, FaUserTie, FaYoutube } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { withPageTransition } from "../context/TransitionContext";
import { Link,useLocation } from "react-router-dom";
import { useEffect } from "react";

// Sample data for experiences
const experiences = [
  {
    id: "MCW",
    program: "MCW Young Leaders Fellowship",
    location: "New York University (NYU), NY and Champlain College, Burlington, VT, USA",
    description: [
      "Selected as the only Nepalese fellow for the MCW Global Young Leaders Access Program 2025.",
      "Participated in international leadership training covering community development, project planning, and management.",
      "Engaged with global changemakers in New York and Burlington to build leadership, implementation and Project Management skills.",
    ],
    date: "Jun 2025 - Jul 2025",
    gallerySection: "/gallery#MCW",
  },
  {
    id: "StanfordSL",
    program: "Stanford Section Leader",
    location: "Remote, Stanford University",
    description: [
      "Selected as a Section Leader for Stanford's Code in Place global initiative (TA).",
      "Taught Python programming fundamentals to diverse international students through interactive coding sessions.",
      "Facilitated small-group learning environments to improve student comprehension beyond traditional lecture formats.",
    ],
    date: "Apr 2025 - June 2025",
    gallerySection: "https://www.linkedin.com/feed/update/urn:li:activity:7356050935099412480/",
  },
  {
    id: "APIEAdvanced",
    program: "APIE Advanced Camp — SOI Asia, Keio University (Haneda Campus)",
    location: "Haneda, Japan",
    description: [
      "Service Deployment: created VMs in Proxmox from scratch and containerized services using Docker.",
      "Studied SQL fundamentals, ACID properties, indexing, and database security.",
      "Implemented monitoring with Zabbix (SNMP, syslog) and considered scalability: SPOFs, redundancy, load balancing and scaling with cloud VMs.",
      "Built and presented a capstone project in a group of 4 international members, coordinating remotely for 3 months after the camp.",
    ],
    date: "April 2025 - May 2025",
    gallerySection: "https://www.linkedin.com/posts/aashish-karki-718757233_apiecamp-soiasia-aitac-activity-7333732279791308801-9ecB/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADpPTEQB8pGO4ol67eOpmYl6D2TL04V8P0I",
  },
  {
    id: "SFTF",
    program: "Seeds for the Future China, 2024",
    location: "Nanning and Shenzhen, China",
    description: [
      'The Seeds for the Future program was first launched in Nepal in 2021. To help Nepal build the Vision "Digital Nepal", Huawei worked intensively to select outstanding students to take part in the program.',
      "Selected as one of the 6 students from Nepal to represent Nepal in the Huawei Seeds for the Future Program 2024.",
      "Studied about 5G, AI, IoT, and Cloud Computing in Nanning,Shenzhen, and Dongguan in China.",
      "Competed in the Tech4Good Regional Challenge representing Team Nepal and won the People's Choice Award.",
    ],
    date: " 21 September 2024 - 29 September 2024",
    gallerySection: "/gallery#SFTF",
  },
  {
    id: "APIETA",
    program: "APIE Teaching Assistant",
    location: "Remote, Online e-Workshops",
    description: [
      "Got selected as one of the best performing students attending the physical camp for the role of TA.",
      "Instructing students across Asia with Network infrastructures setup and concepts of Computer Networks and cybersecurity in bi-weekly e-workshops",
      "Resolving doubts and finding errors raised in the course materials of Understanding the internet and Operating the internet at Future Learn platform",
    ],
    date: "24 August 2024 - Present",
    gallerySection: "/gallery#APIETA",
  },
  {
    id: "APIE",
    program: "APIE USM Camp 2024",
    location: "Penang, Malaysia",
    description: [
      "Got selected to represent Nepal in the onsite event at USM, Penang as a best-performing student from TU on the two courses Understanding the internet and Operating the internet offered by APIE.",
      "Set up our own network by using actual Network Infrastructures like Cisco Switches, Routers, Servers for DNS, Aruba AP.",
    ],
    date: "10 August 2024 - 17 August 2024",
    gallerySection: "/gallery#APIE",
  },
  {
    id: "Fusemachines",
    program: "Fusemachines - AI Fellowship",
    location: "Fusemachines, Nepal",
    description: [
      "Got selected as one of the 250 students among 4k+ applicants for the AI Fellowship Program after rigorous test and interview process.",
      "Learnt about Machine Learning, Deep Learning, and LLMs from the best resource and guidelines in the country.",
      "Worked on Assignment projects like Sentiment Analysis, Image Classification, and Chatbot Development.",
      "Completed the Mathematics Concept Animator Project to generate 3B1B type of video using manim code using LLMs as the Final Capestone Project.",
    ],
    date: "10 April 2024 - Present",
    gallerySection: "/gallery#Fusemachines",
  },
  {
    id: "EBA",
    program: "EBA Hokkaido Fieldwork",
    location: "Hokkaido and Tokyo, Japan",
    description: [
      "Represented Nepal in the SOI Asia Project EBA Hokkaido Fieldwork 2023 held in Hokkaido, Japan(10-days onsite and 2 months online.)",
      "Researched on technological development, culture, indigenous communities, and environment with Evidence Based Approach with collegues from different Nations.",
      "Presented ideas, frameworks, and exhibition style project on future prospects while preserving the significant cultural elements of Japan and its indigenous communities(in our case Ainu)",
    ],
    date: "19 October 2023 - 29 October 2023",
    gallerySection: "/gallery#EBA",
  },
  {
    id: "CSPrep",
    program: "CSPrep.org",
    location: "Remote",
    description: [
      "CSPrep.org is an US Based non-profit organization that helps students upskill and prepare for computer science interviews.",
      "Helped to build and set up Nepal.CSPrep.org, a platform to help Nepali high school students prepare for computer science interviews and international competitions like IOI.",
      "Closely mentored students in the 6 months long cohort of mostly high school students to help them be familiar with Computer Programming.",
    ],
    date: "Jul 2023 -  Feb 2023",
    gallerySection: "https://nepal.csprep.org/#team",
  },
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

const ExperiencePage = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location.hash]);

  return (
    <Box>
      <Navbar />
      <Box p={8}>
        {/* Header Section */}
        <Box textAlign="center" mb={12}>
          <Text fontSize="4xl" fontWeight="bold">
            EXPERIENCES
          </Text>
          <Divider mt={4} width="80%" mx="auto" borderColor="blue.400" />
        </Box>

        {/* Top Info Section */}
        <Flex
          justifyContent="space-around"
          alignItems="center"
          mb={10}
          wrap="wrap"
        >
          <VStack>
            <Icon as={FaUserTie} w={8} h={8} />
            <Text fontWeight="bold">Education</Text>
            <Text>3rd Year</Text>
            <Text>Computer Engineering</Text>
          </VStack>
          <VStack>
            <Icon as={FaGlobeAsia} w={8} h={8} />
            <Text fontWeight="bold">Countries</Text>
            <HStack>
              <Text>🇳🇵</Text>
              <Text>🇮🇳</Text>
              <Text>🇯🇵</Text>
              <Text>🇸🇬</Text>
            </HStack>
            <HStack>
              <Text>🇲🇾</Text>
              <Text>🇨🇳</Text>
              <Text>🇺🇸</Text>
            </HStack>
          </VStack>
          <VStack>
            <ChakraLink href="https://www.youtube.com/@aashishkarki7867/videos">
            <Icon as={FaYoutube} w={8} h={8} />
            <Text fontWeight="bold" fontSize="small">
              Youtube
            </Text>
            </ChakraLink>
            <Text fontSize="small">Aashish Karki</Text>
          </VStack>
        </Flex>

        {/* Timeline Section */}
        <Box>
          {experiences.map((exp, index) => (
            <Flex
              key={index}
              alignItems="center"
              mb={8}
              animation={`${fadeIn} 1s ease-in-out ${index * 0.1}s forwards`}
            >
              {/* Timeline Indicator */}
              <Box position="relative" mr={6}>
                <Box
                  w={4}
                  h={4}
                  bg="blue.500"
                  borderRadius="full"
                  position="absolute"
                  top="50%"
                  left="50%"
                  transform="translate(-50%, -50%)"
                />
                <Box
                  h="full"
                  w="2px"
                  bg="gray.300"
                  position="absolute"
                  left="50%"
                  transform="translateX(-50%)"
                  top={index === 0 ? "50%" : 0}
                  bottom={index === experiences.length - 1 ? "50%" : 0}
                />
              </Box>
              {/* Experience Content */}
              <Stack
                id={exp.id}
                spacing={3}
                borderWidth="1px"
                borderRadius="md"
                p={5}
                w="full"
              >
                <HStack justifyContent="space-between">
                  <Text fontSize="lg" fontWeight="bold">
                    {exp.program}
                  </Text>
                </HStack>
                {exp.location && <Text>{exp.location}</Text>}
                {exp.date && <Text>{exp.date}</Text>}
                {exp.description && (
                  <UnorderedList>
                    {exp.description.map((desc, i) => (
                      <ListItem key={i}>{desc}</ListItem>
                    ))}
                  </UnorderedList>
                )}
                {exp.program === "CSPrep.org" ? (
                  <a
                    href="https://nepal.csprep.org/#team"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button colorScheme="blue" size="sm">
                      Visit Website
                    </Button>
                  </a>
                ) : (
                  <Link to={`${exp.gallerySection}`}>
                    <Button colorScheme="blue" size="sm">
                      View Photos
                    </Button>
                  </Link>
                )}
              </Stack>
            </Flex>
          ))}
        </Box>
      </Box>
      <Footer />
    </Box>
  );
};

export default withPageTransition(ExperiencePage);
