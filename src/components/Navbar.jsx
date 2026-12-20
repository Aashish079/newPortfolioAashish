import { useRef } from "react";
import {
  Flex,
  Link,
  IconButton,
  Spacer,
  HStack,
  Image,
  useBreakpointValue,
  useDisclosure,
  Drawer,
  DrawerOverlay,
  DrawerContent,
  DrawerBody,
  VStack,
  DrawerCloseButton,
  Box,
} from "@chakra-ui/react";
import { FiMenu, FiShoppingCart } from "react-icons/fi";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "../assets/logo.png";

const Navbar = () => {
  const location = useLocation();
  const logoSize = useBreakpointValue({
    base: "50px",
    md: "50px",
    lg: "50px",
  });
  const { isOpen, onOpen, onClose } = useDisclosure();
  const btnRef = useRef();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Work Experience", path: "/work-experience" },
    { name: "Gallery", path: "/gallery" },
    { name: "Experiences", path: "/experiences" },
    { name: "Info", path: "/Info" },
    { name: "Contact", path: "/contact" },
    { name: "Follow", path: "/Follow" },
  ];

  return (
    <Flex
      as="nav"
      p="4"
      align="center"
      position="sticky"
      top="0"
      zIndex="1000"
      bg="rgba(255, 255, 255, 0.45)"
      boxShadow="0 4px 30px rgba(31, 38, 135, 0.1)"
      borderBottom="1px solid rgba(255, 255, 255, 0.4)"
    >
      <Link as={RouterLink} to="/" mr="8">
        <Image
          src={logo}
          alt="Description of image"
          width={logoSize*2}
          height={logoSize}
          mr="8"
        />
      </Link>

      <Spacer />

      <HStack
        spacing={{ base: "4", md: "8" }}
        display={{ base: "none", md: "flex" }}
      >
        {navItems.map((item) => (
          <motion.div
            key={item.name}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Link
              as={RouterLink}
              to={item.path}
              fontSize={{ base: "xs", md: "sm" }}
              textTransform="uppercase"
              px={2}
              py={1}
              rounded={"md"}
              _hover={{
                textDecoration: "none",
                bg: "blue.600",
                textColor: "white",
              }}
              bg={location.pathname === item.path ? "orange.500" : "transparent"}
              color={location.pathname === item.path ? "white" : "black"}
            >
              {item.name}
            </Link>
          </motion.div>
        ))}
      </HStack>

      <Spacer />
      <IconButton
        ref={btnRef}
        display={{ base: "flex", md: "none" }}
        icon={<FiMenu />}
        onClick={onOpen}
        aria-label="Open Menu"
      />

      <Drawer
        isOpen={isOpen}
        placement="right"
        onClose={onClose}
        finalFocusRef={btnRef}
      >
        <DrawerOverlay /> {/* For making the background dim */}
        <DrawerContent>
          <VStack>
            <DrawerCloseButton />
            <DrawerBody>
              <VStack spacing={8}>
                {navItems.map((item) => (
                  <Link
                    as={RouterLink}
                    to={item.path}
                    key={item.name}
                    fontSize="lg"
                    textTransform="uppercase"
                    onClick={onClose}
                    _hover={{ textDecoration: "none", bg: "gray.200" }}
                    bg={
                      location.pathname === item.path
                        ? "orange.500"
                        : "transparent"
                    }
                    color={location.pathname === item.path ? "white" : "black"}
                    w="100%"
                    textAlign="center"
                    py={2}
                    rounded="md"
                  >
                    {item.name}
                  </Link>
                ))}
              </VStack>
            </DrawerBody>
          </VStack>
        </DrawerContent>
      </Drawer>
    </Flex>
  );
};

export default Navbar;
