import { Box, HStack, Text, Icon, Link, VStack, Flex, keyframes } from '@chakra-ui/react';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaLinkedin } from 'react-icons/fa'; // Add more icons as needed

// Sample data for social media links
const socialLinks = [
  {
    platform: 'Facebook',
    username: '@AashishKarki',
    url: 'https://www.facebook.com/aashish.karki.777701/',
    color: '#4267B2',
    icon: FaFacebook,
  },
  {
    platform: 'Instagram',
    username: '@AashishKarki',
    url: 'https://www.instagram.com/karki_aashish?igsh=azN5M3Z6MGZudHJ6&utm_source=qr',
    color: '#E1306C',
    icon: FaInstagram,
  },
  {
    platform: 'Twitter',
    username: '@AashishKarki',
    url: 'https://x.com/Karki_aashish54',
    color: '#1DA1F2',
    icon: FaTwitter,
  },
  {
    platform: 'YouTube',
    username: '@AashishKarki',
    url: 'https://www.youtube.com/@aashishkarki7867/videos',
    color: '#FF0000',
    icon: FaYoutube,
  },
  {
    platform: 'LinkedIn',
    username: '@AashishKarki',
    url: 'https://www.linkedin.com/in/aashish-karki-718757233/',
    color: '#0077B5',
    icon: FaLinkedin,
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

const Follow = () => {
  return (
    <Flex direction="column" align="center" justify="center" minH="87vh">
    <VStack spacing={8} align="stretch" p={5} maxW="800px" mx="auto">
      {socialLinks.map((social, index) => (
        <Link href={social.url} isExternal key={index} _hover={{ textDecoration: 'none' }}>
          <Box
            p={4}
            borderRadius="md"
            boxShadow="lg"
            bg="white"
            display="flex"
            alignItems="center"
            _hover={{ transform: 'translateY(-10px)', transition: '0.5s' }}
            animation={`${fadeIn} 1s ease-in-out ${index * 0.1}s forwards`}
          >
            <HStack spacing={4}>
              <Box
                p={2}
                borderRadius="md"
                bg={social.color}
                color="white"
                boxShadow="md"
              >
                <Icon as={social.icon} boxSize={6} />
              </Box>
              <VStack align="start" spacing={0}>
                <Text fontWeight="bold" fontSize="sm">
                  {`Follow me on ${social.platform}`}
                </Text>
                <Text fontSize="sm" color="gray.500">
                  {social.username}
                </Text>
              </VStack>
            </HStack>
          </Box>
        </Link>
      ))}
    </VStack>
    </Flex>
  );
};

export default Follow;
