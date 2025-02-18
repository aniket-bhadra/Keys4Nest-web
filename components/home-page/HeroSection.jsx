import { Box, Button, Flex, Image, Text } from "@chakra-ui/react";
import React from "react";
import Link from "next/link";

import themeColors from "../../utils/theme";

const HeroSection = () => {
  return (
    <Box position="relative" h="100vh">
      <Box position="absolute" w="100%" h="100%" bg="black" opacity={0.4} />
      <Image
        src="https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
        w="100%"
        h="100%"
        objectFit="cover"
        alt="banner-image"
      />
      <Flex
        position="absolute"
        top="50%"
        left="50%"
        transform="translate(-50%, -50%)"
        p={10} // Reduced padding
        bg="rgba(255, 255, 255, 0.8)" // More transparent
        backdropFilter="blur(8px)"
        boxShadow="lg" // Reduced shadow
        borderRadius="xl"
        textAlign="center"
        flexDirection="column"
        align="center"
        maxW="600px" // Reduced max width
        w="85%"
      >
        <Text
          color={themeColors.action}
          fontWeight="semibold"
          letterSpacing="wide"
          fontSize="sm" // Reduced font size
          mb={2}
        >
          Welcome to Keys4Nest
        </Text>
        <Text
          fontSize={{ base: "2xl", md: "3xl" }} // Reduced font sizes
          fontWeight="bold"
          color={themeColors.darkBg}
          mb={3}
          lineHeight="shorter"
        >
          Ready to start a new chapter?
        </Text>
        <Text
          color={themeColors.textColor}
          mb={6} // Reduced margin
          fontSize="md" // Reduced font size
        >
          Discover your dream home with exclusive collection of properties
        </Text>
        <Flex gap={4}>
          <Link href="/search?purpose=for-sale" passHref>
            <Button
              bg={themeColors.action}
              color="white"
              _hover={{ bg: themeColors.actionHover }}
              size="lg" // Reduced size
              px={6}
            >
              Buy Home
            </Button>
          </Link>
          <Link href="/search?purpose=for-rent" passHref>
            <Button
              variant="outline"
              borderColor={themeColors.action}
              color={themeColors.action}
              size="lg" // Reduced size
              px={6}
              _hover={{
                bg: themeColors.action,
                color: "white",
              }}
            >
              Rent Home
            </Button>
          </Link>
        </Flex>
      </Flex>
    </Box>
  );
};

export default HeroSection;
