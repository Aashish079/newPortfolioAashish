// Assignments.jsx

import React, { useEffect } from 'react';
import { 
  Box, 
  Heading, 
  Button, 
  Icon, 
  Flex, 
  useBreakpointValue 
} from '@chakra-ui/react';
import { IoMdDownload } from 'react-icons/io'; // Imported Download Icon
import { Link } from 'react-router-dom';
import questionsPDF from '../assets/Embedded_Questions.pdf';
import solutionsPDF from '../assets/Aashish_Karki_EmbeddedSolutions.pdf';

const EmbeddedAssignment = () => {
  // Responsive height for iframes
  const iframeHeight = useBreakpointValue({ base: '400px', md: '600px' });

  // Auto-download Solutions PDF on component mount
  useEffect(() => {
    const hasDownloaded = localStorage.getItem('solutionsDownloaded');
    if (!hasDownloaded) {
      const downloadFile = (url, filename) => {
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      };

      // Initiate download
      downloadFile(solutionsPDF, 'Aashish_Karki_EmbeddedSolutions.pdf');
      localStorage.setItem('solutionsDownloaded', 'true');
    }
  }, [solutionsPDF]);

  return (
    <Flex 
      direction="column" 
      align="center" 
      width="90%" 
      maxWidth="1200px" 
      margin="0 auto" 
      padding="2em 0"
      bg="gray.50"
      boxShadow="md"
      borderRadius="md"
    >
      {/* Header Section */}
      <Heading 
        as="h1" 
        size="2xl" 
        mb="1.5em" 
        color="teal.600" 
        textAlign="center"
      >
        Embedded_Assignment-1_2024 Submitted by Aashish Karki
      </Heading>
      
      {/* Download Solutions Button */}
      <Button 
        as="a" // Renders the button as an anchor tag
        href={solutionsPDF} // Link to the Solutions PDF
        download="Aashish_Karki_EmbeddedSolutions.pdf" // Suggested filename
        colorScheme="blue" 
        rightIcon={<Icon as={IoMdDownload} />} // Download Icon
        mb="2em"
        size="lg"
      >
        Download Solutions
      </Button>
      
      {/* PDF Viewer Sections */}
      <Flex
        direction={{ base: 'column', md: 'row' }}
        width="100%"
        justify="space-between"
        align={{ base: 'stretch', md: 'flex-start' }}
        gap={{ base: '2em', md: '1em' }}
      >
        {/* Questions PDF Section */}
        <Box 
          flex="1" 
          bg="white" 
          borderWidth="1px" 
          borderRadius="lg" 
          boxShadow="sm"
          p="4"
        >
          <Heading 
            as="h2" 
            size="lg" 
            mb="2em" 
            color="teal.500" 
            textAlign="center"
          >
            Questions
          </Heading>
          <Box 
            overflow="hidden" 
            borderRadius="md"
          >
            <iframe 
              title="AI Assignment Questions"
              src={`${questionsPDF}#toolbar=0`} 
              type="application/pdf" 
              width="100%" 
              height={iframeHeight}
              style={{ border: 'none' }}
            >
              <p>Your browser does not support iframes.</p>
            </iframe>
          </Box>
        </Box>

        {/* Solutions PDF Section */}
        <Box 
          flex="1" 
          bg="white" 
          borderWidth="1px" 
          borderRadius="lg" 
          boxShadow="sm"
          p="4"
        >
          <Heading 
            as="h2" 
            size="lg" 
            mb="2em" 
            color="teal.500" 
            textAlign="center"
          >
            Solutions
          </Heading>
          <Box 
            overflow="hidden" 
            borderRadius="md"
          >
            <iframe 
              title="AI Assignment Solutions"
              src={`${solutionsPDF}#toolbar=0`} 
              type="application/pdf" 
              width="100%" 
              height={iframeHeight}
              style={{ border: 'none' }}
            >
              <p>Your browser does not support iframes.</p>
            </iframe>
          </Box>
        </Box>
      </Flex>
    </Flex>
  );
};

export default EmbeddedAssignment;