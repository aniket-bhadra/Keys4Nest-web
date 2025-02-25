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

const SearchPropertyCard = ({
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
        w="100%"
        p={0}
        justifyContent="flex-start"
        cursor="pointer"
      >
        <Box
          bg="white"
          borderRadius="lg"
          overflow="hidden"
          boxShadow="md"
          transition="all 0.3s ease"
          _hover={{
            transform: "translateY(-4px)",
            boxShadow: "lg",
          }}
          width="full"
        >
          <Box position="relative">
            <Image
              src={coverPhoto ? coverPhoto.url : DefaultImage}
              w="100%"
              h={{ base: "180px", sm: "200px" }}
              objectFit="cover"
              alt="property"
            />
            <Flex
              position="absolute"
              top={3}
              left={3}
              gap={2}
              alignItems="center"
            >
              {purpose && (
                <Box
                  bg={themeColors.action}
                  color="white"
                  px={2}
                  py={1}
                  borderRadius="full"
                  fontSize="xs"
                  fontWeight="medium"
                >
                  {formatPurpose(purpose)}
                </Box>
              )}
              {isVerified && (
                <Box bg="white" p={1} borderRadius="full" color="green.400">
                  <GoVerified size={12} />
                </Box>
              )}
            </Flex>
          </Box>

          <Box p={3}>
            <Flex justify="space-between" align="center" mb={2}>
              <Box>
                <Text
                  fontSize={{ base: "md", sm: "lg" }}
                  fontWeight="bold"
                  color={themeColors.textColor}
                  mb={0}
                >
                  AED {millify(price)}
                  {rentFrequency && `/${rentFrequency}`}
                </Text>
                <Text color={themeColors.accent} fontSize="xs">
                  {location[0].name || "Downtown Dubai"}
                </Text>
              </Box>
              <Avatar size="sm" src={agency?.logo?.url} />
            </Flex>
            <Text
              fontSize={{ base: "sm", sm: "md" }}
              color={themeColors.textColor}
              mb={2}
              fontWeight="medium"
              noOfLines={1}
            >
              {titleFormatter(title)}
            </Text>
            <Flex
              justify="space-between"
              mb={3}
              color={themeColors.textColor}
              fontSize="xs"
            >
              <Flex align="center" gap={1}>
                <FaBed size={12} />
                <Text>{rooms} Beds</Text>
              </Flex>
              <Flex align="center" gap={1}>
                <FaBath size={12} />
                <Text>{baths} Baths</Text>
              </Flex>
              <Flex align="center" gap={1}>
                <BsGridFill size={11} />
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
              height="36px"
              fontSize="sm"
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

export default SearchPropertyCard;
