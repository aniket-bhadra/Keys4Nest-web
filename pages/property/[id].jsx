import { useState } from "react";
import {
  Box,
  Flex,
  Text,
  Button,
  Icon,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  Tooltip,
  Grid,
  GridItem,
} from "@chakra-ui/react";
import { Avatar } from "@chakra-ui/avatar";
import { FaBed, FaBath, FaCheckCircle, FaPhone } from "react-icons/fa";
import { BsGridFill, BsHeart, BsHeartFill } from "react-icons/bs";
import { GoVerified } from "react-icons/go";
import millify from "millify";
import { baseUrl, fetchApi } from "../../utils/fetchApi";
import ImageScrollbar from "../../components/ImageScrollbar";
import themeColors from "../../utils/theme";

const PropertyDetails = ({
  propertyDetails: {
    price,
    rentFrequency,
    rooms,
    title,
    baths,
    area,
    agency,
    isVerified,
    description,
    type,
    purpose,
    furnishingStatus,
    amenities,
    photos,
  },
}) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  const DetailItem = ({ label, value }) => (
    <Box flex="1" minW="150px" mb="4">
      <Text fontSize="sm" color={themeColors.accent}>
        {label}
      </Text>
      <Text fontWeight="bold" color={themeColors.darkBg}>
        {value}
      </Text>
    </Box>
  );

  return (
    <Box bg={themeColors.primaryBg} minH="100vh" pt="80px">
      <Box maxWidth="1200px" margin="auto" p={4}>
        {/* Image Scrollbar */}
        {photos && <ImageScrollbar data={photos} />}

        {/* Two-Column Layout */}
        <Grid
          templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} // Two columns for larger screens
          gap={8}
          mt={6}
        >
          {/* Left Column - Property Overview */}
          <GridItem>
            <Box
              bg={themeColors.cardBg}
              borderRadius="xl"
              p={6}
              boxShadow="0 4px 12px rgba(0,0,0,0.05)"
            >
              {/* Price and Agency Section */}
              <Flex alignItems="center" justifyContent="space-between">
                <Flex alignItems="center">
                  <Box color={themeColors.action}>
                    {isVerified && <GoVerified />}
                  </Box>
                  <Text
                    fontWeight="bold"
                    fontSize="2xl"
                    color={themeColors.darkBg}
                    ml={2}
                  >
                    AED {millify(price)}
                    {rentFrequency && `/${rentFrequency}`}
                  </Text>
                </Flex>
                <Tooltip label="Contact Agency" aria-label="Agency Tooltip">
                  <Avatar
                    size="md"
                    src={agency?.logo?.url}
                    cursor="pointer"
                    onClick={onOpen}
                  />
                </Tooltip>
              </Flex>

              {/* Rooms, Baths, and Area */}
              <Flex alignItems="center" mt={4} color={themeColors.accent}>
                <Flex alignItems="center" mr={4}>
                  <Icon as={FaBed} mr={2} />
                  <Text>{rooms} Beds</Text>
                </Flex>
                <Flex alignItems="center" mr={4}>
                  <Icon as={FaBath} mr={2} />
                  <Text>{baths} Baths</Text>
                </Flex>
                <Flex alignItems="center">
                  <Icon as={BsGridFill} mr={2} />
                  <Text>{millify(area)} sqft</Text>
                </Flex>
              </Flex>

              {/* Title and Description */}
              <Box mt={6}>
                <Text
                  fontSize="2xl"
                  fontWeight="bold"
                  color={themeColors.darkBg}
                >
                  {title}
                </Text>
                <Text lineHeight="1.8" color={themeColors.textColor} mt={2}>
                  {description}
                </Text>
              </Box>
            </Box>
          </GridItem>

          {/* Right Column - Property Details */}
          <GridItem>
            <Box
              bg={themeColors.lightAccent}
              borderRadius="xl"
              p={6}
              boxShadow="0 4px 12px rgba(0,0,0,0.05)"
            >
              <Text
                fontSize="2xl"
                fontWeight="bold"
                color={themeColors.darkBg}
                mb={6}
              >
                Property Details
              </Text>

              {/* Type, Purpose, and Furnishing Status */}
              <Flex flexWrap="wrap" gap={4} mb={6}>
                <DetailItem label="Type" value={type} />
                <DetailItem label="Purpose" value={purpose} />
                {furnishingStatus && (
                  <DetailItem
                    label="Furnishing Status"
                    value={furnishingStatus}
                  />
                )}
              </Flex>

              {/* Amenities Section */}
              {amenities?.length > 0 && (
                <Box>
                  <Text
                    fontSize="xl"
                    fontWeight="bold"
                    color={themeColors.darkBg}
                    mb={4}
                  >
                    Amenities
                  </Text>
                  <Grid
                    templateColumns="repeat(auto-fit, minmax(150px, 1fr))"
                    gap={4}
                  >
                    {amenities.map((item) =>
                      item?.amenities?.map((amenity) => (
                        <Flex key={amenity.text} align="center">
                          <Icon
                            as={FaCheckCircle}
                            color={themeColors.action}
                            mr={2}
                          />
                          <Text
                            fontWeight="medium"
                            color={themeColors.textColor}
                          >
                            {amenity.text}
                          </Text>
                        </Flex>
                      ))
                    )}
                  </Grid>
                </Box>
              )}
            </Box>
          </GridItem>
        </Grid>

        {/* Liked the Property? Section */}
        <Box mt={8} textAlign="center">
          <Text
            fontSize="xl"
            fontWeight="bold"
            color={themeColors.darkBg}
            mb={4}
          >
            Liked the property?
          </Text>
          <Flex justifyContent="center" gap={4}>
            <Button
              leftIcon={<Icon as={isLiked ? BsHeartFill : BsHeart} />}
              onClick={handleLike}
              bg={themeColors.button}
              _hover={{ bg: themeColors.buttonHover }}
              color={themeColors.textColor}
            >
              {isLiked ? "Liked" : "Like"}
            </Button>
            <Button
              leftIcon={<Icon as={FaPhone} />}
              bg={themeColors.action}
              _hover={{ bg: themeColors.actionHover }}
              color="white"
              onClick={onOpen}
            >
              Call Now
            </Button>
          </Flex>
        </Box>
      </Box>

      {/* Modal for Dummy Call */}
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader color={themeColors.darkBg}>Call Agency</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Text color={themeColors.textColor}>
              This is a dummy call feature. Since this is a project and not a
              real website, the call functionality is for demonstration purposes
              only.
            </Text>
          </ModalBody>
          <ModalFooter>
            <Button
              bg={themeColors.action}
              _hover={{ bg: themeColors.actionHover }}
              color="white"
              onClick={onClose}
            >
              Close
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default PropertyDetails;

export async function getServerSideProps({ params: { id } }) {
  const data = await fetchApi(`${baseUrl}/properties/detail?externalID=${id}`);

  return {
    props: {
      propertyDetails: data,
    },
  };
}
