import { useState } from "react";
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  VStack,
  Heading,
  HStack,
  Icon,
  Link,
} from "@chakra-ui/react";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { withPageTransition } from "../context/TransitionContext";
import { glassCardStrong, glassInput } from "../styles/glass";

const ContactMe = () => {
  const [fromEmail, setFromEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Need to Implement form submission logic here (e.g., using email service API)
    console.log({
      to: "karkiaashish54@gmail.com",
      from: fromEmail,
      subject,
      message,
    });
    const to = "karkiaashish54@gmail.com"
    const from = fromEmail
    const subjectText = subject
    const body = message

    const mailto_link = 'mailto:' + to + '?cc=' + from + '&subject=' + encodeURIComponent(subjectText) + '&body=' + encodeURIComponent(body)
    
    window.location.href = mailto_link

    // Clearing the form fields after submission
    setFromEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <Box>
      <Navbar />
      <Box
        p={6}
        maxW="400px"
        mx="auto"
        mt={10}
        mb={10}
        height={{ base: "auto", md: "auto" }}
        {...glassCardStrong}
      >
        <Heading as="h3" size="lg" textAlign="center" mb={4}>
          EMAIL
        </Heading>
        <form onSubmit={handleSubmit}>
          <VStack spacing={4}>
            <FormControl>
              <FormLabel>TO</FormLabel>
              <Input
                type="email"
                value="karkiaashish54@gmail.com"
                isReadOnly
                {...glassInput}
              />
            </FormControl>
            <FormControl isRequired>
              <FormLabel>FROM</FormLabel>
              <Input
                type="email"
                placeholder="Your email"
                value={fromEmail}
                onChange={(e) => setFromEmail(e.target.value)}
                {...glassInput}
              />
            </FormControl>
            <FormControl isRequired>
              <FormLabel>SUBJECT</FormLabel>
              <Input
                type="text"
                placeholder="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                {...glassInput}
              />
            </FormControl>
            <FormControl isRequired>
              <FormLabel>MESSAGE</FormLabel>
              <Textarea
                placeholder="Compose your email..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                {...glassInput}
              />
            </FormControl>
            <Button type="submit" colorScheme="blue" width="full" mt={4}>
              SEND
            </Button>
          </VStack>
        </form>

        {/* Social Media Links Section */}
        <Box mt={8} textAlign="center">
          <Heading as="h4" size="md" mb={2}>
            Other Medium
          </Heading>
          <HStack justify="center" spacing={6}>
            <Link href="https://www.linkedin.com/in/aashish-karki-718757233/">
            <Icon as={FaLinkedin} boxSize={6} cursor="pointer" />
            </Link>
            <Link href="https://www.facebook.com/aashish.karki.777701/">
            <Icon as={FaFacebook} boxSize={6} cursor="pointer" />
            </Link>
            <Link href="https://www.instagram.com/karki_aashish?igsh=azN5M3Z6MGZudHJ6&utm_source=qrn">
            <Icon as={FaInstagram} boxSize={6} cursor="pointer" />
            </Link>
          </HStack>
        </Box>
      </Box>
      <Footer />
    </Box>
  );
};

export default withPageTransition(ContactMe);
