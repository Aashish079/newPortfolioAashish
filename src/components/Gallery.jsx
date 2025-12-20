import {
  Box,
  SimpleGrid,
  Image,
  keyframes,
  Spinner,
  Flex,
  Heading,
  HStack,
  useBreakpointValue,
  Center,
} from "@chakra-ui/react";
import { useCallback, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import logoEBA from "../assets/logoEBA.jpeg";
import logofuse from "../assets/fusemachines_logo.jpeg";
import logoAPIE from "../assets/SOIAsialogo.jpeg";
import logoSFTF from "../assets/seedsforthefuture_logo.jpeg";
import logoMCW from "../assets/logoMCW.png";
//Dynamically importing all the images from the event directory
const images = import.meta.glob(
  "../assets/eventPhotos/*.{jpg,jpeg,png,svg, JPG, PNG}"
);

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

const fadeOut = keyframes`
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
`;

const Gallery = () => {
  const logoSize = useBreakpointValue({
    base: "25px",
    md: "50px",
    lg: "75px",
  });

  const location = useLocation();
  const [galleryItems, setGalleryItems] = useState({
    EBA: [],
    Fusemachines: [],
    APIE: [],
    APIETA: [],
    SFTF: [],
    MCW: [],
  });
  const [loading, setLoading] = useState(true);
  const [fadeOutSpinner, setFadeOutSpinner] = useState(false);
  // Store aspect ratios in state, keyed by image id
  const [aspectRatios, setAspectRatios] = useState({});

  // Add this effect to handle hash navigation after loading
  useEffect(() => {
    if (!loading && location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 2500); // Small delay to ensure DOM is ready
      }
    }
  }, [loading, location.hash]);

  useEffect(() => {
    const loadImages = async () => {
      const importedImages = await Promise.all(
        Object.keys(images).map(async (key, index) => {
          const image = await images[key]();
          return {
            id: index + 1,
            src: image.default,
            alt: `Image ${index + 1}`,
            filename: key.split("/").pop(),
            // Set a default aspect ratio or handle it on image load
            aspectRatio: 1,
          };
        })
      );

      const categorizedImages = {
        EBA: [],
        Fusemachines: [],
        APIE: [],
        APIETA: [],
        SFTF: [],
        MCW: [],
      };

      importedImages.forEach((image) => {
        if (image.filename.startsWith("3.")) {
          categorizedImages.EBA.push(image);
        } else if (image.filename.startsWith("4.")) {
          categorizedImages.Fusemachines.push(image);
        } else if (image.filename.startsWith("2.")) {
          categorizedImages.APIE.push(image);
        } else if (image.filename.startsWith("5.")) {
          categorizedImages.APIETA.push(image);
        } else if (image.filename.startsWith("1.")) {
          categorizedImages.SFTF.push(image);
        } else if (image.filename.startsWith("6.")) {
          categorizedImages.MCW.push(image);
        }
      });
      setGalleryItems(categorizedImages);
      console.log(categorizedImages);
      setTimeout(() => {
        setFadeOutSpinner(true);
        setTimeout(() => {
          setLoading(false);
        }, 500);
      }, 1000);
    };
    loadImages();
  }, []);
  // // Randomly assign row spans for masonry effect
  // const getRowSpan = () => {
  //   const spans = [1, 2, 4, 5, 6];
  //   const ranSpan = spans[Math.floor(Math.random() * spans.length)];
  //   return ranSpan;
  // };

  // Callback to update aspect ratio when image loads
  const handleImageLoad = useCallback((imageId, event) => {
    const img = event.target;
    const ratio = img.naturalWidth / img.naturalHeight;
    setAspectRatios((prev) => ({
      ...prev,
      [imageId]: ratio,
    }));
  }, []);

  return (
    <Flex direction="column" minHeight="100vh">
      <Box flex="1" p={5}>
        {loading ? (
          <Flex
            justifyContent="center"
            alignItems="center"
            height="100vh"
            animation={fadeOutSpinner ? `${fadeOut} 0.5s ease-in-out` : "none"}
          >
            <Spinner size="xl" thickness="4px" color="teal.500" />
          </Flex>
        ) : (
          <>
            <Box id="EBA" mb={10}>
              <HStack alignItems="center" >
                <Heading as="h2" size="lg">
                  EBA Hokkaido Fieldwork
                </Heading>
                <Image
                  src={logoEBA}
                  alt="logoEBA"
                  width={logoSize}
                  height={logoSize}
                  mr="8"
                />
              </HStack>

              <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={4}>
                {galleryItems.EBA.map((item, index) => (
                  <Box
                    key={item.id}
                    gridRow={`span ${aspectRatios[item.id] > 1 ? 1 : 2}`}
                    overflow="hidden"
                    borderRadius="md"
                    position="relative"
                    animation={`${fadeIn} 2s ease-in-out ${
                      index * 0.1
                    }s forwards`}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      objectFit="cover"
                      width="100%"
                      height="100%"
                      transition="transform 0.3s"
                      _hover={{ transform: "scale(1.05)" }}
                      loading="lazy"
                      onLoad={(e) => handleImageLoad(item.id, e)}
                    />
                  </Box>
                ))}
              </SimpleGrid>
            </Box>
            <Box id="Fusemachines" mb={10}>
            <HStack alignItems="center">
                <Heading as="h2" size="lg">
                  FuseMachines
                </Heading>
                <Image
                  src={logofuse}
                  alt="logofuse"
                  width={logoSize}
                  height={logoSize}
                  mr="8"
                />
              </HStack>
              <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={4}>
                {galleryItems.Fusemachines.map((item, index) => (
                  <Box
                    key={item.id}
                    gridRow={`span ${aspectRatios[item.id] > 1 ? 1 : 2}`}
                    overflow="hidden"
                    borderRadius="md"
                    position="relative"
                    animation={`${fadeIn} 2s ease-in-out ${
                      index * 0.1
                    }s forwards`}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      objectFit="cover"
                      width="100%"
                      height="100%"
                      transition="transform 0.3s"
                      _hover={{ transform: "scale(1.05)" }}
                      loading="lazy"
                      onLoad={(e) => handleImageLoad(item.id, e)}
                    />
                  </Box>
                ))}
              </SimpleGrid>
            </Box>
            <Box id="APIE" mb={10}>
            <HStack alignItems="center">
                <Heading as="h2" size="lg">
                  APIE
                </Heading>
                <Image
                  src={logoAPIE}
                  alt="logoAPIE"
                  width={logoSize}
                  height={logoSize}
                  mr="8"
                />
              </HStack>
              <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={4}>
                {galleryItems.APIE.map((item, index) => (
                  <Box
                    key={item.id}
                    gridRow={`span ${aspectRatios[item.id] > 1 ? 1 : 2}`}
                    overflow="hidden"
                    borderRadius="md"
                    position="relative"
                    animation={`${fadeIn} 2s ease-in-out ${
                      index * 0.1
                    }s forwards`}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      objectFit="cover"
                      width="100%"
                      height="100%"
                      transition="transform 0.3s"
                      _hover={{ transform: "scale(1.05)" }}
                      loading="lazy"
                      onLoad={(e) => handleImageLoad(item.id, e)}
                    />
                  </Box>
                ))}
              </SimpleGrid>
            </Box>
            <Box id="APIETA" mb={10}>
            <HStack alignItems="center">
                <Heading as="h2" size="lg">
                  APIE Teaching Assistant
                </Heading>
                <Image
                  src={logoAPIE}
                  alt="logoAPIE"
                  width={logoSize}
                  height={logoSize}
                  mr="8"
                />
              </HStack>
              <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={4}>
                {galleryItems.APIETA.map((item, index) => (
                  <Box
                    key={item.id}
                    gridRow={`span ${aspectRatios[item.id] > 1 ? 1 : 2}`}
                    overflow="hidden"
                    borderRadius="md"
                    position="relative"
                    animation={`${fadeIn} 2s ease-in-out ${
                      index * 0.1
                    }s forwards`}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      objectFit="cover"
                      width="100%"
                      height="100%"
                      transition="transform 0.3s"
                      _hover={{ transform: "scale(1.05)" }}
                      loading="lazy"
                      onLoad={(e) => handleImageLoad(item.id, e)}
                    />
                  </Box>
                ))}
              </SimpleGrid>
            </Box>
            <Box id="SFTF" mb={10}>
            <HStack alignItems="center">
                <Heading as="h2" size="lg">
                  Seeds For the Future 2024
                </Heading>
                <Image
                  src={logoSFTF}
                  alt="logoSFTF"
                  width={logoSize}
                  height={logoSize}
                  mr="8"
                />
              </HStack>
              <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={4}>
                {galleryItems.SFTF.map((item, index) => (
                  <Box
                    key={item.id}
                    gridRow={`span ${aspectRatios[item.id] > 1 ? 1 : 2}`}
                    overflow="hidden"
                    borderRadius="md"
                    position="relative"
                    animation={`${fadeIn} 2s ease-in-out ${
                      index * 0.1
                    }s forwards`}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      objectFit="cover"
                      width="100%"
                      height="100%"
                      transition="transform 0.3s"
                      _hover={{ transform: "scale(1.05)" }}
                      loading="lazy"
                      onLoad={(e) => handleImageLoad(item.id, e)}
                    />
                  </Box>
                ))}
              </SimpleGrid>
            </Box>
            <Box id="MCW" mb={10}>
              <HStack alignItems="center">
                <Heading as="h2" size="lg">
                  MCW Fellowship
                </Heading>
                <Image
                  src={logoMCW}
                  alt="logoMCW"
                  width={logoSize*1.5}
                  height={logoSize}
                  mr="8"
                />
              </HStack>
              <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={4}>
                {galleryItems.MCW.map((item, index) => (
                  <Box
                    key={item.id}
                    gridRow={`span ${aspectRatios[item.id] > 1 ? 1 : 2}`}
                    overflow="hidden"
                    borderRadius="md"
                    position="relative"
                    animation={`${fadeIn} 2s ease-in-out ${
                      index * 0.1
                    }s forwards`}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      objectFit="cover"
                      width="100%"
                      height="100%"
                      transition="transform 0.3s"
                      _hover={{ transform: "scale(1.05)" }}
                      loading="lazy"
                      onLoad={(e) => handleImageLoad(item.id, e)}
                    />
                  </Box>
                ))}
              </SimpleGrid>
            </Box>
          </>
        )}
      </Box>
    </Flex>
  );
};

export default Gallery;
