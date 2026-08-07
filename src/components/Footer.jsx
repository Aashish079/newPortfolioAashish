import { Box, Text, IconButton, HStack } from '@chakra-ui/react';
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <Box
      bg="black"
      color="white"
      py="4"
      textAlign="center"
      mt="auto"
    >
      <Text>&copy; {new Date().getFullYear()} Aashish Karki. All rights reserved.</Text>
      <HStack spacing={4} justify="center" mt={2}>
        <IconButton
          as="a"
          href="https://www.facebook.com/aashish.karki.777701/"
          target="_blank"
          aria-label="Facebook"
          icon={<FaFacebook />}
          colorScheme="facebook"
          variant="ghost"
          fontSize="2xl"
        />
        <IconButton
          as="a"
          href="https://www.instagram.com/karki_aashish?igsh=azN5M3Z6MGZudHJ6&utm_source=qr"
          target="_blank"
          aria-label="Instagram"
          icon={<FaInstagram />}
          colorScheme="pink"
          variant="ghost"
          fontSize="2xl"
        />
        <IconButton
          as="a"
          href="https://www.linkedin.com/in/aashish-karki-718757233/"
          target="_blank"
          aria-label="LinkedIn"
          icon={<FaLinkedin />}
          colorScheme="linkedin"
          variant="ghost"
          fontSize="2xl"
        />
        <IconButton
          as="a"
          href="https://www.youtube.com/@aashishkarki7867/videos"
          target="_blank"
          aria-label="YouTube"
          icon={<FaYoutube />}
          colorScheme="red"
          variant="ghost"
          fontSize="2xl"
        />
      </HStack>
      <Text fontSize="xx-small" mt="2" textAlign="right" mr={2}>
        Designed and Developed by Aashish Karki
      </Text>
    </Box>
  );
};

export default Footer;