import React from "react";
import Link from "next/link";
import { Avatar } from "@chakra-ui/avatar";
import { Box, Button, Flex, Image, Text } from "@chakra-ui/react";
import { FaBed, FaBath } from "react-icons/fa";
import { BsGridFill } from "react-icons/bs";
import { GoVerified } from "react-icons/go";
import millify from "millify";
import DefaultImage from "../assets/images/house.jpg";
import themeColors from "../utils/theme";
import { formatPurpose, titleFormatter } from "../utils/helper";

const PropertyCard = ({
  property: {
    coverPhoto,
    price,
    rentFrequency,
    rooms,
    title,
    baths,
    area,
    purpose,
    agency,
    location,
    isVerified,
    externalID,
  },
}) => {
  return (
    <Link href={`/property/${externalID}`} passHref>
      <Flex
        flexWrap="wrap"
        w={{ base: "100%", sm: "420px" }} // Full width on small screens, fixed width on larger screens
        p={{ base: 2, sm: 5 }} // Smaller padding on small screens
        paddingTop="0"
        justifyContent="flex-start"
        cursor="pointer"
      >
        <Box
          bg="white"
          borderRadius="xl"
          overflow="hidden"
          boxShadow="lg"
          transition="all 0.3s ease"
          _hover={{
            transform: "translateY(-5px)",
            boxShadow: "xl",
          }}
          width="full"
        >
          <Box position="relative">
            <Image
              src={coverPhoto ? coverPhoto.url : DefaultImage}
              w="100%"
              h={{ base: "200px", sm: "260px" }} // Smaller height on small screens
              objectFit="cover"
              alt="property"
            />
            <Flex
              position="absolute"
              top={4}
              left={4}
              gap={2}
              alignItems="center"
            >
              {purpose && (
                <Box
                  bg={themeColors.action}
                  color="white"
                  px={3}
                  py={1}
                  borderRadius="full"
                  fontSize={{ base: "xs", sm: "sm" }} // Smaller font on small screens
                  fontWeight="medium"
                >
                  {formatPurpose(purpose)}
                </Box>
              )}
              {isVerified && (
                <Box bg="white" p={1} borderRadius="full" color="green.400">
                  <GoVerified />
                </Box>
              )}
            </Flex>
          </Box>

          <Box p={{ base: 4, sm: 6 }}>
            {" "}
            {/* Smaller padding on small screens */}
            <Flex justify="space-between" align="center" mb={4}>
              <Box>
                <Text
                  fontSize={{ base: "lg", sm: "xl" }} // Smaller font on small screens
                  fontWeight="bold"
                  color={themeColors.textColor}
                  mb={1}
                >
                  AED {millify(price)}
                  {rentFrequency && `/${rentFrequency}`}
                </Text>
                <Text
                  color={themeColors.accent}
                  fontSize={{ base: "xs", sm: "sm" }}
                >
                  {location[0].name || "Downtown Dubai"}
                </Text>
              </Box>
              <Avatar size={{ base: "sm", sm: "md" }} src={agency?.logo?.url} />{" "}
              {/* Smaller avatar on small screens */}
            </Flex>
            <Text
              fontSize={{ base: "md", sm: "lg" }} // Smaller font on small screens
              color={themeColors.textColor}
              mb={4}
              fontWeight="medium"
            >
              {titleFormatter(title)}
            </Text>
            <Flex
              justify="space-between"
              mb={6}
              color={themeColors.textColor}
              fontSize={{ base: "xs", sm: "sm" }} // Smaller font on small screens
            >
              <Flex align="center" gap={1}>
                <FaBed />
                <Text>{rooms} Beds</Text>
              </Flex>
              <Flex align="center" gap={1}>
                <FaBath />
                <Text>{baths} Baths</Text>
              </Flex>
              <Flex align="center" gap={1}>
                <BsGridFill />
                <Text>{millify(area)} sqft</Text>
              </Flex>
            </Flex>
            <Button
              w="100%"
              bg={themeColors.action}
              color="white"
              _hover={{
                bg: themeColors.actionHover,
                transform: "translateY(-2px)",
              }}
              _active={{
                transform: "translateY(0)",
              }}
              transition="all 0.2s"
              height={{ base: "40px", sm: "45px" }} // Smaller height on small screens
              fontSize={{ base: "sm", sm: "md" }} // Smaller font on small screens
              fontWeight="medium"
            >
              View Details
            </Button>
          </Box>
        </Box>
      </Flex>
    </Link>
  );
};

export default PropertyCard;
