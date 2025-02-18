import { Box, Button, Flex, Image, Text } from "@chakra-ui/react";
import React from "react";

import themeColors from "../utils/theme";

const PropertyCard = ({
  title,
  price,
  location,
  beds,
  baths,
  area,
  image,
  type,
}) => {
  return (
    <Box
      bg="white"
      borderRadius="xl"
      overflow="hidden"
      boxShadow="lg"
      transition="transform 0.2s"
      _hover={{ transform: "translateY(-5px)" }}
      mx={3}
    >
      <Box position="relative">
        <Image
          src={image}
          w="100%"
          h="250px"
          objectFit="cover"
          alt="property-card-image"
        />
        <Box
          position="absolute"
          top={4}
          left={4}
          bg={themeColors.action}
          color="white"
          px={3}
          py={1}
          borderRadius="full"
          fontSize="sm"
        >
          {type}
        </Box>
      </Box>

      <Box p={6}>
        <Flex justify="space-between" align="center" mb={3}>
          <Text fontSize="xl" fontWeight="bold" color={themeColors.textColor}>
            {title}
          </Text>
          <Text color={themeColors.action} fontWeight="bold">
            {price}
          </Text>
        </Flex>

        <Text color={themeColors.accent} mb={4}>
          {location}
        </Text>

        <Flex justify="space-between" mb={4} color={themeColors.textColor}>
          <Text>{beds} Beds</Text>
          <Text>{baths} Baths</Text>
          <Text>{area}</Text>
        </Flex>

        <Button
          w="100%"
          bg={themeColors.action}
          color="white"
          _hover={{ bg: themeColors.actionHover }}
        >
          View Details
        </Button>
      </Box>
    </Box>
  );
};

export default PropertyCard;
