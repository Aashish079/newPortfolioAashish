import {
  Box,
  Flex,
  Text,
  HStack,
  Divider,
  Stack,
  keyframes,
  UnorderedList,
  ListItem,
  Badge,
  Button,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { withPageTransition } from "../context/TransitionContext";
import { glassCard } from "../styles/glass";

const workExperience = [
  {
    id: "Guardsix",
    company: "Guardsix (formerly Logpoint)",
    location: "Signature Tower, Pulchowk, Lalitpur",
    duration: "Jun 2025 - Present",
    roles: [
      {
        title: "Associate Security Operations Engineer",
        employment: "Full-time",
        date: "May 2026 - Present",
        description: [
          "Worked on integration of different log sources, increasing infrastructure visibility in the SIEM by 40%.",
          "Built, tuned, and maintained detection rules, alerts, dashboards, and security analytics in the SIEM platform.",
          "Created more than 15 SOAR playbooks for different detection and containment use cases, and SOC process improvement.",
          "Worked with the team during the post-incident investigation of the Klue Supply Chain Attack.",
        ],
      },
      {
        title: "Apprentice - Security Operations",
        employment: "Apprenticeship",
        date: "Jun 2025 - Apr 2026",
        description: [
          "Built foundational knowledge in malware and cyberattacks, cyber threat modeling, threat hunting, log management, data visualization, and security monitoring.",
          "Learnt about incident detection and response, security policy and auditing, security architecture, risk management, digital forensics, cloud security, and emerging security trends.",
        ],
      },
    ],
  },
  {
    id: "StanfordSL",
    company: "Stanford University",
    location: "Remote",
    duration: "Apr 2025 - June 2025",
    roles: [
      {
        title: "Section Leader (TA)",
        date: "Apr 2025 - June 2025",
        description: [
          "Selected as a Section Leader for Stanford's Code in Place global initiative (TA).",
          "Taught Python programming fundamentals to diverse international students through interactive coding sessions.",
          "Facilitated small-group learning environments to improve student comprehension beyond traditional lecture formats.",
        ],
        gallerySection:
          "https://www.linkedin.com/feed/update/urn:li:activity:7356050935099412480/",
      },
    ],
  },
  {
    id: "IOEExamController",
    company: "Exam Controller Division, IOE",
    location: "Lalitpur, Nepal",
    duration: "Jul 2024 - Jun 2025",
    roles: [
      {
        title: "Student Developer",
        date: "Jul 2024 - Jun 2025",
        description: [
          "Developed and maintained the Exam Controller Division's software and web application.",
          "Worked on the reporting system and implemented features like PDF generation and Excel sheet generation.",
          "Tech Stack: React.js, Nest.js, and MS SQL.",
          "Handled on-prem deployment and used GitLab for version control and collaboration.",
        ],
      },
    ],
  },
  {
    id: "APIETA",
    company: "Asia Pacific Internet Engineering Program",
    location: "Remote, Online e-Workshops",
    duration: "Sept 2024 - May 2025",
    roles: [
      {
        title: "Teaching Assistant",
        date: "Sept 2024 - May 2025",
        description: [
          "Got selected as one of the best performing students attending the physical camp for the role of TA.",
          "Instructing students across Asia with Network infrastructures setup and concepts of Computer Networks and cybersecurity in bi-weekly e-workshops.",
          "Resolving doubts and finding errors raised in the course materials of Understanding the Internet and Operating the Internet on the FutureLearn platform.",
        ],
        gallerySection: "/gallery#APIETA",
      },
    ],
  },
  {
    id: "AdexCloud",
    company: "Adex International",
    location: "Lalitpur District, Nepal",
    duration: "Nov 2024 - Feb 2025",
    roles: [
      {
        title: "Cloud Apprentice",
        date: "Nov 2024 - Feb 2025",
        description: [
          "Designed scalable, secure, high-performing, cost-optimized AWS architectures using the Well-Architected Framework.",
        ],
        moreLink: "/Adex-Apprenticeship-Certificate",
      },
    ],
  },
  {
    id: "Fusemachines",
    company: "Fusemachines",
    location: "Nepal",
    duration: "Apr 2024 - Oct 2024",
    roles: [
      {
        title: "AI Fellow",
        date: "Apr 2024 - Oct 2024",
        description: [
          "Got selected as one of the 250 students among 4k+ applicants for the AI Fellowship Program after a rigorous test and interview process.",
          "Learnt about Machine Learning, Deep Learning, and LLMs from the best resource and guidelines in the country.",
          "Worked on assignment projects like Sentiment Analysis, Image Classification, and Chatbot Development.",
          "Completed the Mathematics Concept Animator Project to generate 3B1B-style videos using Manim code and LLMs as the final capstone project.",
        ],
        gallerySection: "/gallery#Fusemachines",
      },
    ],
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

const WorkExperiencePage = () => {
  return (
    <Box>
      <Navbar />
      <Box p={8}>
        <Box textAlign="center" mb={12}>
          <Text fontSize="4xl" fontWeight="bold">
            WORK EXPERIENCE
          </Text>
          <Divider mt={4} width="80%" mx="auto" borderColor="blue.400" />
        </Box>

        <Box>
          {workExperience.map((company, index) => (
            <Flex
              key={company.id}
              alignItems="center"
              mb={8}
              animation={`${fadeIn} 1s ease-in-out ${index * 0.1}s forwards`}
            >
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
                  bottom={index === workExperience.length - 1 ? "50%" : 0}
                />
              </Box>
              <Stack
                id={company.id}
                spacing={3}
                p={5}
                w="full"
                {...glassCard}
              >
                <Box>
                  <Text fontSize="lg" fontWeight="bold">
                    {company.company}
                  </Text>
                  {company.location && (
                    <Text fontSize="sm" color="gray.600">
                      {company.location}
                    </Text>
                  )}
                  {company.duration && (
                    <Text fontSize="sm" color="gray.600">
                      {company.duration}
                    </Text>
                  )}
                </Box>

                {company.roles.length > 1 ? (
                  <Stack
                    spacing={4}
                    pt={2}
                    borderTopWidth="1px"
                    borderColor="rgba(255, 255, 255, 0.4)"
                  >
                    {company.roles.map((role, i) => (
                      <HStack key={i} align="start" spacing={3} pt={i === 0 ? 3 : 0}>
                        <Box
                          w={2}
                          h={2}
                          mt={2}
                          borderRadius="full"
                          bg="gray.400"
                          flexShrink={0}
                        />
                        <Box>
                          <HStack justifyContent="space-between" wrap="wrap">
                            <Text fontWeight="semibold">{role.title}</Text>
                            {role.employment && (
                              <Badge colorScheme="blue">{role.employment}</Badge>
                            )}
                          </HStack>
                          {role.date && (
                            <Text fontSize="sm" color="gray.600">
                              {role.date}
                            </Text>
                          )}
                          {role.description && (
                            <UnorderedList mt={1}>
                              {role.description.map((desc, j) => (
                                <ListItem key={j}>{desc}</ListItem>
                              ))}
                            </UnorderedList>
                          )}
                          {role.gallerySection && (
                            <Link to={`${role.gallerySection}`}>
                              <Button colorScheme="blue" size="sm" mt={1}>
                                View Photos
                              </Button>
                            </Link>
                          )}
                          {role.moreLink && (
                            <Link to={role.moreLink}>
                              <Button colorScheme="teal" size="sm" mt={1}>
                                View More
                              </Button>
                            </Link>
                          )}
                        </Box>
                      </HStack>
                    ))}
                  </Stack>
                ) : (
                  company.roles.map((role, i) => (
                    <Box key={i}>
                      <HStack justifyContent="space-between" wrap="wrap">
                        <Text fontWeight="semibold">{role.title}</Text>
                        {role.employment && (
                          <Badge colorScheme="blue">{role.employment}</Badge>
                        )}
                      </HStack>
                      {role.description && (
                        <UnorderedList mt={1}>
                          {role.description.map((desc, j) => (
                            <ListItem key={j}>{desc}</ListItem>
                          ))}
                        </UnorderedList>
                      )}
                      {role.gallerySection && (
                        <Link to={`${role.gallerySection}`}>
                          <Button colorScheme="blue" size="sm" mt={1}>
                            View Photos
                          </Button>
                        </Link>
                      )}
                      {role.moreLink && (
                        <Link to={role.moreLink}>
                          <Button colorScheme="teal" size="sm" mt={1}>
                            View More
                          </Button>
                        </Link>
                      )}
                    </Box>
                  ))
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

export default withPageTransition(WorkExperiencePage);
