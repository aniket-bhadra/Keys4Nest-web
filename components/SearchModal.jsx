import { useState, useRef, useEffect } from "react";
import {
  Box,
  Button,
  Input,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalBody,
  Flex,
  Text,
  Icon,
  Spinner,
  CloseButton,
  Image,
  Badge,
} from "@chakra-ui/react";
import { useRouter } from "next/router";
import { FaSearch, FaBed, FaBath } from "react-icons/fa";
import { fetchApi, baseUrl } from "../utils/fetchApi";
import themeColors from "../utils/theme";

// Simplified props - just isOpen and onClose
const SearchModal = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [propertyResults, setPropertyResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [noResults, setNoResults] = useState(false);
  const router = useRouter();
  const searchInputRef = useRef(null);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen]);

  // Clear results when modal closes
  useEffect(() => {
    if (!isOpen) {
      setSearchTerm("");
      setPropertyResults([]);
      setNoResults(false);
    }
  }, [isOpen]);

  const handleSearch = async () => {
    if (searchTerm.trim().length < 2) return;

    setIsLoading(true);
    setNoResults(false);
    setPropertyResults([]);

    try {
      // First API call - auto-complete
      const autocompleteData = await fetchApi(
        `${baseUrl}/auto-complete?query=${searchTerm}`
      );

      if (!autocompleteData?.hits || autocompleteData.hits.length === 0) {
        setNoResults(true);
        setIsLoading(false);
        return;
      }

      // Get locationExternalIDs from auto-complete results
      const locationExternalIDs = autocompleteData.hits[0].externalID;

      // Second API call - properties list using locationExternalIDs
      const propertiesData = await fetchApi(
        `${baseUrl}/properties/list?locationExternalIDs=${locationExternalIDs}`
      );

      setPropertyResults(propertiesData?.hits || []);
      setNoResults(propertiesData?.hits?.length === 0);
    } catch (error) {
      console.error("Search error:", error);
      setPropertyResults([]);
      setNoResults(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handlePropertyClick = (externalID) => {
    router.push(`/property/${externalID}`);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="full">
      <ModalOverlay bg="rgba(47, 47, 47, 0.8)" />
      <ModalContent bg="transparent" boxShadow="none">
        <ModalBody p={0}>
          <Box
            position="relative"
            mt={{ base: "60px", md: "80px" }}
            mx="auto"
            maxW={{ base: "95%", md: "900px" }}
          >
            {/* Search Input */}
            <Flex
              bg={themeColors.lightAccent}
              borderRadius="xl"
              p={4}
              boxShadow="0 4px 20px rgba(0,0,0,0.15)"
              position="relative"
              flexDir="column"
            >
              <CloseButton
                position="absolute"
                right="12px"
                top="12px"
                color={themeColors.darkBg}
                onClick={onClose}
                size="lg"
              />

              <Text
                fontSize={{ base: "xl", md: "2xl" }}
                fontWeight="bold"
                mb={4}
                color={themeColors.darkBg}
              >
                Find Your Dream Property
              </Text>

              <Flex>
                <Input
                  ref={searchInputRef}
                  placeholder="Enter location, property name or keyword..."
                  size="lg"
                  bg="white"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyPress={handleKeyPress}
                  flex="1"
                  mr={2}
                  borderColor={themeColors.accent}
                  _focus={{ borderColor: themeColors.action }}
                />
                <Button
                  colorScheme="gray"
                  bg={themeColors.action}
                  color="white"
                  size="lg"
                  _hover={{ bg: themeColors.actionHover }}
                  onClick={handleSearch}
                >
                  <FaSearch />
                </Button>
              </Flex>

              {/* Loading State */}
              {isLoading && (
                <Flex justify="center" align="center" py={8}>
                  <Spinner color={themeColors.action} size="lg" />
                </Flex>
              )}

              {/* No Results */}
              {noResults && (
                <Box mt={6} p={4} bg="white" borderRadius="md">
                  <Text color={themeColors.textColor} textAlign="center">
                    No properties found. Try a different search term.
                  </Text>
                </Box>
              )}

              {/* Property Results */}
              {!isLoading && propertyResults.length > 0 && (
                <Box
                  mt={6}
                  maxH={{ base: "65vh", md: "70vh" }}
                  overflowY="auto"
                  pr={2}
                >
                  <Text
                    fontSize="lg"
                    fontWeight="medium"
                    mb={3}
                    color={themeColors.darkBg}
                  >
                    {propertyResults.length} properties found
                  </Text>
                  <Box>
                    {propertyResults.map((property) => (
                      <Box
                        key={property.externalID}
                        bg="white"
                        borderRadius="lg"
                        overflow="hidden"
                        boxShadow="sm"
                        mb={4}
                        transition="all 0.2s"
                        _hover={{
                          transform: "translateY(-2px)",
                          boxShadow: "md",
                        }}
                        onClick={() => handlePropertyClick(property.externalID)}
                        cursor="pointer"
                      >
                        <Flex
                          direction={{ base: "column", sm: "row" }}
                          alignItems="stretch"
                        >
                          <Box
                            width={{ base: "100%", sm: "180px" }}
                            height={{ base: "160px", sm: "auto" }}
                            position="relative"
                          >
                            <Image
                              src={
                                property.coverPhoto?.url ||
                                "https://via.placeholder.com/300x200?text=No+Image"
                              }
                              alt={property.title || "Property"}
                              objectFit="cover"
                              width="100%"
                              height="100%"
                            />
                            <Badge
                              position="absolute"
                              top="10px"
                              left="10px"
                              colorScheme={
                                property.purpose === "for-rent"
                                  ? "blue"
                                  : "green"
                              }
                              borderRadius="full"
                              px={2}
                              py={1}
                            >
                              {property.purpose === "for-rent"
                                ? "For Rent"
                                : "For Sale"}
                            </Badge>
                          </Box>
                          <Box
                            p={4}
                            flex="1"
                            display="flex"
                            flexDirection="column"
                            justifyContent="space-between"
                          >
                            <Text
                              fontWeight="bold"
                              fontSize="lg"
                              color={themeColors.darkBg}
                              noOfLines={2}
                              mb={2}
                            >
                              {property.title || "Unnamed Property"}
                            </Text>

                            <Flex mt={2} flexWrap="wrap" gap={3}>
                              {/* Only show rooms if the property has them */}
                              {property.rooms > 0 && (
                                <Flex align="center">
                                  <Icon
                                    as={FaBed}
                                    color={themeColors.textColor}
                                    mr={1}
                                  />
                                  <Text
                                    fontSize="sm"
                                    color={themeColors.textColor}
                                  >
                                    {property.rooms}{" "}
                                    {property.rooms > 1 ? "Beds" : "Bed"}
                                  </Text>
                                </Flex>
                              )}

                              {/* Only show baths if the property has them */}
                              {property.baths > 0 && (
                                <Flex align="center">
                                  <Icon
                                    as={FaBath}
                                    color={themeColors.textColor}
                                    mr={1}
                                  />
                                  <Text
                                    fontSize="sm"
                                    color={themeColors.textColor}
                                  >
                                    {property.baths}{" "}
                                    {property.baths > 1 ? "Baths" : "Bath"}
                                  </Text>
                                </Flex>
                              )}

                              {/* Display property area if available */}
                              {property.area > 0 && (
                                <Text
                                  fontSize="sm"
                                  color={themeColors.textColor}
                                >
                                  {property.area} sqft
                                </Text>
                              )}
                            </Flex>
                          </Box>
                        </Flex>
                      </Box>
                    ))}
                  </Box>
                </Box>
              )}
            </Flex>
          </Box>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default SearchModal;
