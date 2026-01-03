import React, { useState } from 'react';
import {
  Box,
  Flex,
  Heading,
  Text,
  IconButton,
  Button,
  useColorModeValue,
  Container,
  Badge,
  HStack,
  VStack,
  Tooltip,
  useBreakpointValue,
  Spinner,
} from '@chakra-ui/react';
import { motion, AnimatePresence } from 'framer-motion';
import { IoMdDownload } from 'react-icons/io';
import { FiHome, FiMaximize2, FiMinimize2 } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const MotionBox = motion(Box);
const MotionFlex = motion(Flex);

const SyllabusPDFViewer = ({ pdfFile, title, subtitle, accentColor = 'purple' }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Theme colors
  const bgGradient = useColorModeValue(
    `linear(to-br, ${accentColor}.50, white, ${accentColor}.100)`,
    `linear(to-br, gray.900, gray.800, ${accentColor}.900)`
  );
  const cardBg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue(`${accentColor}.200`, `${accentColor}.600`);
  const textColor = useColorModeValue('gray.700', 'gray.200');
  const headingColor = useColorModeValue(`${accentColor}.600`, `${accentColor}.300`);

  const iframeHeight = useBreakpointValue({ 
    base: '500px', 
    sm: '600px', 
    md: '700px', 
    lg: '800px' 
  });

  const containerPadding = useBreakpointValue({ base: 4, md: 6, lg: 8 });

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <Box
      minH="100vh"
      bgGradient={bgGradient}
      position="relative"
      overflow="hidden"
    >
      {/* Animated background elements */}
      <Box
        position="absolute"
        top="-20%"
        right="-10%"
        width="500px"
        height="500px"
        borderRadius="full"
        bg={`${accentColor}.200`}
        opacity={0.3}
        filter="blur(100px)"
        pointerEvents="none"
      />
      <Box
        position="absolute"
        bottom="-20%"
        left="-10%"
        width="400px"
        height="400px"
        borderRadius="full"
        bg={`${accentColor}.300`}
        opacity={0.2}
        filter="blur(80px)"
        pointerEvents="none"
      />

      <Container maxW="7xl" py={containerPadding} position="relative" zIndex={1}>
        {/* Header Section */}
        <MotionFlex
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          direction="column"
          align="center"
          mb={8}
        >
          {/* Navigation */}
          <HStack w="full" justify="space-between" mb={6}>
            <Tooltip label="Back to Home" hasArrow>
              <IconButton
                as={Link}
                to="/"
                icon={<FiHome />}
                aria-label="Home"
                variant="ghost"
                colorScheme={accentColor}
                size="lg"
                borderRadius="full"
                _hover={{
                  bg: `${accentColor}.100`,
                  transform: 'scale(1.1)',
                }}
                transition="all 0.2s"
              />
            </Tooltip>
            <Tooltip label={isFullscreen ? "Exit Fullscreen" : "Fullscreen"} hasArrow>
              <IconButton
                icon={isFullscreen ? <FiMinimize2 /> : <FiMaximize2 />}
                aria-label="Toggle Fullscreen"
                variant="ghost"
                colorScheme={accentColor}
                size="lg"
                borderRadius="full"
                onClick={toggleFullscreen}
                _hover={{
                  bg: `${accentColor}.100`,
                  transform: 'scale(1.1)',
                }}
                transition="all 0.2s"
              />
            </Tooltip>
          </HStack>

          {/* Title */}
          <VStack spacing={2} textAlign="center">
            <Heading
              as="h1"
              size={{ base: 'xl', md: '2xl' }}
              color={headingColor}
              fontWeight="bold"
              letterSpacing="tight"
            >
              {title}
            </Heading>
            {subtitle && (
              <Text
                fontSize={{ base: 'md', md: 'lg' }}
                color={textColor}
                maxW="600px"
              >
                {subtitle}
              </Text>
            )}
          </VStack>
        </MotionFlex>

        {/* PDF Viewer Card */}
        <AnimatePresence mode="wait">
          <MotionBox
            key={isFullscreen ? 'fullscreen' : 'normal'}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            position={isFullscreen ? 'fixed' : 'relative'}
            top={isFullscreen ? 0 : 'auto'}
            left={isFullscreen ? 0 : 'auto'}
            right={isFullscreen ? 0 : 'auto'}
            bottom={isFullscreen ? 0 : 'auto'}
            zIndex={isFullscreen ? 9999 : 1}
            bg={cardBg}
            borderRadius={isFullscreen ? 0 : '2xl'}
            boxShadow="2xl"
            border={isFullscreen ? 'none' : '1px solid'}
            borderColor={borderColor}
            overflow="hidden"
          >
            {/* PDF Header Bar */}
            <Flex
              bg={`${accentColor}.500`}
              px={6}
              py={4}
              align="center"
              justify="space-between"
            >
              <HStack spacing={3}>
                <Box
                  w={3}
                  h={3}
                  borderRadius="full"
                  bg="red.400"
                />
                <Box
                  w={3}
                  h={3}
                  borderRadius="full"
                  bg="yellow.400"
                />
                <Box
                  w={3}
                  h={3}
                  borderRadius="full"
                  bg="green.400"
                />
              </HStack>
              <Text
                color="white"
                fontWeight="semibold"
                fontSize="sm"
                display={{ base: 'none', md: 'block' }}
              >
                {title}
              </Text>
              <Button
                as="a"
                href={pdfFile}
                download
                size="sm"
                colorScheme="whiteAlpha"
                variant="solid"
                leftIcon={<IoMdDownload />}
                borderRadius="full"
                _hover={{
                  bg: 'whiteAlpha.300',
                  transform: 'translateY(-2px)',
                }}
                transition="all 0.2s"
              >
                Download
              </Button>
            </Flex>

            {/* PDF iframe */}
            <Box position="relative">
              {isLoading && (
                <Flex
                  position="absolute"
                  top={0}
                  left={0}
                  right={0}
                  bottom={0}
                  align="center"
                  justify="center"
                  bg={cardBg}
                  zIndex={2}
                >
                  <VStack spacing={4}>
                    <Spinner
                      size="xl"
                      color={`${accentColor}.500`}
                      thickness="4px"
                    />
                    <Text color={textColor}>Loading PDF...</Text>
                  </VStack>
                </Flex>
              )}
              <Box
                as="iframe"
                src={`${pdfFile}#toolbar=1&navpanes=1&scrollbar=1`}
                width="100%"
                height={isFullscreen ? 'calc(100vh - 64px)' : iframeHeight}
                border="none"
                onLoad={() => setIsLoading(false)}
                title={title}
              />
            </Box>
          </MotionBox>
        </AnimatePresence>

        {/* Footer info */}
        {!isFullscreen && (
          <MotionBox
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            mt={6}
            textAlign="center"
          >
          </MotionBox>
        )}
      </Container>

      {/* Fullscreen close button */}
      {isFullscreen && (
        <Tooltip label="Exit Fullscreen" hasArrow>
          <IconButton
            position="fixed"
            top={4}
            right={4}
            zIndex={10000}
            icon={<FiMinimize2 />}
            aria-label="Exit Fullscreen"
            colorScheme={accentColor}
            size="lg"
            borderRadius="full"
            onClick={toggleFullscreen}
            boxShadow="lg"
          />
        </Tooltip>
      )}
    </Box>
  );
};

export default SyllabusPDFViewer;
