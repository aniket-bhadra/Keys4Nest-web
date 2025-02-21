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
import { formatPurpose } from "../utils/helper";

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
        w="420px"
        p="5"
        paddingTop="0px"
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
              h="260px"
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
                  fontSize="sm"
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

          <Box p={6}>
            <Flex justify="space-between" align="center" mb={4}>
              <Box>
                <Text
                  fontSize="xl"
                  fontWeight="bold"
                  color={themeColors.textColor}
                  mb={1}
                >
                  AED {millify(price)}
                  {rentFrequency && `/${rentFrequency}`}
                </Text>
                <Text color={themeColors.accent} fontSize="sm">
                  {location[0].name || "Downtown Dubai"}
                </Text>
              </Box>
              <Avatar size="md" src={agency?.logo?.url} />
            </Flex>

            <Text
              fontSize="lg"
              color={themeColors.textColor}
              mb={4}
              fontWeight="medium"
            >
              {title.length > 30 ? `${title.substring(0, 30)}...` : title}
            </Text>

            <Flex
              justify="space-between"
              mb={6}
              color={themeColors.textColor}
              fontSize="sm"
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
              height="45px"
              fontSize="md"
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
