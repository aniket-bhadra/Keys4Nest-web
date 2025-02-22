import { Box, Button, Flex, Image, Text } from "@chakra-ui/react";
import React from "react";

import themeColors from "../../utils/theme";
import Link from "next/link";

const About = () => {
  return (
    <Box id="about" py={20} bg={themeColors.overlay}>
      <Flex
        maxW="1200px"
        mx="auto"
        direction={{ base: "column", lg: "row" }}
        gap={10}
        px={6}
      >
        <Box w={{ base: "100%", lg: "50%" }} position="relative">
          <Box
            position="absolute"
            w="100%"
            h="100%"
            bg={themeColors.action}
            top="20px"
            left="20px"
            borderRadius="xl"
            opacity={0.1}
          />
          <Image
            src="https://images.pexels.com/photos/7031406/pexels-photo-7031406.jpeg"
            w="100%"
            h="500px"
            objectFit="cover"
            borderRadius="xl"
            boxShadow="2xl"
            position="relative"
            alt="about"
          />
        </Box>

        <Flex
          w={{ base: "100%", lg: "50%" }}
          direction="column"
          justify="center"
          pr={{ base: 0, lg: 6 }}
        >
          <Box mb={6}>
            <Text
              color={themeColors.action}
              fontWeight="semibold"
              mb={3}
              letterSpacing="wide"
            >
              ABOUT US
            </Text>
            <Text
              fontSize={{ base: "3xl", lg: "4xl" }}
              fontWeight="bold"
              lineHeight="shorter"
              mb={6}
              color={themeColors.darkBg}
            >
              Building Dreams Into Reality
            </Text>
          </Box>

          <Box>
            <Flex mb={6} align="flex-start" gap={4}>
              <Box
                p={3}
                bg={themeColors.lightAccent}
                borderRadius="md"
                color={themeColors.action}
              >
                🏠
              </Box>
              <Box>
                <Text fontWeight="bold" mb={2} fontSize="lg">
                  Expert Guidance
                </Text>
                <Text color={themeColors.textColor}>
                  Our seasoned professionals provide unparalleled expertise in
                  property selection and investment strategies.
                </Text>
              </Box>
            </Flex>

            <Flex mb={6} align="flex-start" gap={4}>
              <Box
                p={3}
                bg={themeColors.lightAccent}
                borderRadius="md"
                color={themeColors.action}
              >
                🌟
              </Box>
              <Box>
                <Text fontWeight="bold" mb={2} fontSize="lg">
                  Premium Properties
                </Text>
                <Text color={themeColors.textColor}>
                  Carefully curated collection of luxury homes and prime
                  locations to match your lifestyle.
                </Text>
              </Box>
            </Flex>

            <Flex mb={6} align="flex-start" gap={4}>
              <Box
                p={3}
                bg={themeColors.lightAccent}
                borderRadius="md"
                color={themeColors.action}
              >
                💎
              </Box>
              <Box>
                <Text fontWeight="bold" mb={2} fontSize="lg">
                  Personalized Service
                </Text>
                <Text color={themeColors.textColor}>
                  Dedicated support throughout your journey, ensuring a seamless
                  and satisfying experience.
                </Text>
              </Box>
            </Flex>
            <Link href="/search" passHref>
              <Button
                mt={4}
                bg={themeColors.action}
                color="white"
                size="lg"
                _hover={{ bg: themeColors.actionHover }}
                px={8}
              >
                Discover Your Dream Nest{" "}
              </Button>
            </Link>
          </Box>
        </Flex>
      </Flex>
    </Box>
  );
};

export default About;
