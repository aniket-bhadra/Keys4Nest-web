import { Box, Flex, Image, Text } from "@chakra-ui/react";
import React from "react";

import themeColors from "../../utils/theme";

const Highlights = () => {
  return (
    <Box py={20} bg={themeColors.overlay}>
      <Flex
        maxW="1200px"
        mx="auto"
        direction={{ base: "column", lg: "row" }}
        gap={10}
        px={6}
      >
        <Box
          w={{ base: "100%", lg: "50%" }}
          position="relative"
          order={{ base: 2, lg: 1 }}
        >
          <Box
            position="absolute"
            w="100%"
            h="100%"
            bg={themeColors.action}
            top="20px"
            left="-20px"
            borderRadius="xl"
            opacity={0.1}
          />
          <Image
            src="https://cdn.pixabay.com/photo/2017/01/07/17/48/interior-1961070_1280.jpg"
            borderRadius="xl"
            boxShadow="2xl"
            objectFit="cover"
            h="500px"
            w="100%"
            position="relative"
            alt="highlights-section"
          />
        </Box>

        <Flex
          w={{ base: "100%", lg: "50%" }}
          direction="column"
          justify="center"
          order={{ base: 1, lg: 2 }}
        >
          <Text
            color={themeColors.action}
            fontWeight="semibold"
            letterSpacing="wide"
            mb={3}
          >
            WHY CHOOSE US
          </Text>
          <Text
            fontSize={{ base: "3xl", md: "4xl" }}
            fontWeight="bold"
            color={themeColors.darkBg}
            mb={6}
            lineHeight="shorter"
          >
            Experience Excellence in Real Estate
          </Text>

          <Box>
            {[
              {
                icon: "🎯",
                title: "Expert Guidance",
                description:
                  "Our seasoned professionals provide unparalleled expertise in property selection.",
              },
              {
                icon: "🏆",
                title: "Quality Assurance",
                description:
                  "Every property undergoes thorough verification for your peace of mind.",
              },
              {
                icon: "💫",
                title: "Personalized Service",
                description:
                  "Tailored solutions to match your unique requirements and preferences.",
              },
            ].map((item, index) => (
              <Flex key={index} mb={6} align="flex-start" gap={4}>
                <Box
                  p={3}
                  bg={themeColors.lightAccent}
                  borderRadius="md"
                  color={themeColors.action}
                >
                  {item.icon}
                </Box>
                <Box>
                  <Text fontWeight="bold" mb={2} fontSize="lg">
                    {item.title}
                  </Text>
                  <Text color={themeColors.textColor}>{item.description}</Text>
                </Box>
              </Flex>
            ))}
          </Box>
        </Flex>
      </Flex>
    </Box>
  );
};

export default Highlights;
