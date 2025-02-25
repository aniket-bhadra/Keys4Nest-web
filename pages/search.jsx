import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import {
  Flex,
  Box,
  Text,
  Grid,
  Container,
  Button,
  Icon,
  InputGroup,
  Input,
  InputRightElement,
} from "@chakra-ui/react";
import { FaSearch, FaFilter, FaTimes } from "react-icons/fa";
import SearchFilters from "../components/SearchFilters";
import SearchPropertyCard from "../components/SearchPropertyCard";
import SearchModal from "../components/SearchModal";
import { fetchApi, baseUrl } from "../utils/fetchApi";
import noresult from "../assets/images/noresult.svg";
import themeColors from "../utils/theme";

// Remove this line to use actual API data instead of temp data
// import { tempDetails } from "../temp";

const Search = ({ properties }) => {
  const router = useRouter();
  // Remove this line to use the real properties from API
  // properties = tempDetails;

  const [prevProperties, setPrevProperties] = useState([]);
  const [showFilterMessage, setShowFilterMessage] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Handle opening the search modal
  const openSearchModal = () => {
    setIsSearchModalOpen(true);
  };

  // Handle closing the search modal
  const closeSearchModal = () => {
    setIsSearchModalOpen(false);
  };

  // Toggle mobile filter box
  const toggleMobileFilter = () => {
    setIsMobileFilterOpen(!isMobileFilterOpen);
  };

  useEffect(() => {
    // Compare current properties with previous properties
    const arePropertiesEqual =
      JSON.stringify(properties) === JSON.stringify(prevProperties);

    if (prevProperties.length > 0 && arePropertiesEqual) {
      setShowFilterMessage(true);
      // Hide the message after 8 seconds
      const timer = setTimeout(() => setShowFilterMessage(false), 8000);
      return () => clearTimeout(timer);
    } else {
      setShowFilterMessage(false);
      setPrevProperties(properties);
    }
  }, [properties]);

  return (
    <Box
      bg={themeColors.primaryBg}
      minH="100vh"
      pt={{ base: "80px", md: "90px" }}
      overflowX="hidden"
    >
      <Container maxW="1600px" px={{ base: 2, md: 4 }} position="relative">
        {/* SearchModal with isOpen state managed in this component */}
        <SearchModal isOpen={isSearchModalOpen} onClose={closeSearchModal} />

        {/* Header Row: Combined title, filter box, and search in one row */}
        <Flex
          direction={{ base: "column", md: "row" }}
          justifyContent="space-between"
          alignItems={{ base: "flex-start", md: "center" }}
          mb={{ base: 4, md: 6 }}
          gap={{ base: 3, md: 4 }}
          bg="transparent"
        >
          {/* Title */}
          <Text
            fontSize={{ base: "xl", md: "2xl", lg: "3xl" }}
            fontWeight="bold"
            color={themeColors.darkBg}
            flex={{ md: "1" }}
            mb={{ base: 2, md: 0 }}
          >
            Properties{" "}
            {router.query.purpose === "for-rent" ? "for Rent" : "for Sale"}
            {showFilterMessage && (
              <Text fontSize="md" color="#C65D4B" mt={2} fontWeight="medium">
                These filters are already applied. Try different ones to see
                other results.
              </Text>
            )}
          </Text>

          {/* Filter and Search Row for Mobile */}
          <Flex
            width="100%"
            direction="row"
            gap={2}
            display={{ base: "flex", md: "none" }}
          >
            {/* Filter Button - Only visible on mobile */}
            <Button
              leftIcon={isMobileFilterOpen ? <FaTimes /> : <FaFilter />}
              bg={
                isMobileFilterOpen
                  ? themeColors.actionHover
                  : themeColors.action
              }
              color="white"
              _hover={{ bg: themeColors.actionHover }}
              onClick={toggleMobileFilter}
              size="sm"
              width="auto"
              boxShadow="sm"
            >
              {isMobileFilterOpen ? "Close" : "Filter"}
            </Button>

            {/* Search Input - Always visible on mobile */}
            <InputGroup
              size="md"
              flex="1"
              onClick={openSearchModal}
              cursor="pointer"
              boxShadow="sm"
              borderRadius="md"
              overflow="hidden"
            >
              <Input
                placeholder="Search properties..."
                borderColor={themeColors.accent}
                _hover={{ borderColor: themeColors.action }}
                readOnly
                bg="white"
                height="40px"
                fontSize="md"
              />
              <InputRightElement
                height="40px"
                width="40px"
                bg={themeColors.action}
                borderRightRadius="md"
                display="flex"
                alignItems="center"
                justifyContent="center"
              >
                <Icon as={FaSearch} color="white" boxSize={4} />
              </InputRightElement>
            </InputGroup>
          </Flex>

          {/* Search Input - Only for desktop */}
          <InputGroup
            size="md"
            width={{ base: "100%", md: "300px", lg: "340px" }}
            onClick={openSearchModal}
            cursor="pointer"
            boxShadow="sm"
            borderRadius="md"
            overflow="hidden"
            flex={{ md: "none" }}
            display={{ base: "none", md: "block" }}
          >
            <Input
              placeholder="Search properties..."
              borderColor={themeColors.accent}
              _hover={{ borderColor: themeColors.action }}
              readOnly
              bg="white"
              height={{ base: "40px", md: "45px" }}
              fontSize="md"
            />
            <InputRightElement
              height={{ base: "40px", md: "45px" }}
              width={{ base: "40px", md: "45px" }}
              bg={themeColors.action}
              borderRightRadius="md"
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              <Icon as={FaSearch} color="white" boxSize={4} />
            </InputRightElement>
          </InputGroup>
        </Flex>

        {/* Mobile Filter Box - Modified to show/hide without Collapse */}
        {isMobileFilterOpen && (
          <Box
            bg={themeColors.lightAccent}
            borderRadius="xl"
            mb={4}
            overflow="hidden"
            boxShadow="0 4px 12px rgba(0,0,0,0.05)"
            display={{ base: "block", md: "none" }}
            position="relative"
            zIndex={1}
          >
            <Box bg={themeColors.darkBg} py={3} px={4} borderTopRadius="xl">
              <Text fontSize="md" fontWeight="bold" color="white">
                Refine Your Search
              </Text>
            </Box>
            <Box p={3}>
              <Button
                leftIcon={<FaSearch />}
                bg={themeColors.action}
                color="white"
                _hover={{ bg: themeColors.actionHover }}
                onClick={openSearchModal}
                size="md"
                width="100%"
                mb={3}
                boxShadow="md"
              >
                Search Properties
              </Button>
              <SearchFilters />
            </Box>
          </Box>
        )}

        <Grid
          templateColumns={{ base: "1fr", md: "270px 1fr" }}
          gap={{ base: 4, md: 6 }}
          position="relative"
        >
          {/* Left Sidebar - Desktop only */}
          <Box
            bg={themeColors.lightAccent}
            borderRadius="xl"
            position={{ base: "relative", md: "sticky" }}
            top={{ base: "0", md: "80px" }}
            height="fit-content"
            maxH={{ base: "auto", md: "calc(100vh - 120px)" }}
            overflow="hidden"
            boxShadow="0 4px 12px rgba(0,0,0,0.05)"
            width="100%"
            display={{ base: "none", md: "block" }}
          >
            <Box bg={themeColors.darkBg} py={3} px={4} borderTopRadius="xl">
              <Text fontSize="md" fontWeight="bold" color="white">
                Refine Your Search
              </Text>
            </Box>
            <Box p={3}>
              {/* Search button positioned above filters */}
              <Button
                leftIcon={<FaSearch />}
                bg={themeColors.action}
                color="white"
                _hover={{ bg: themeColors.actionHover }}
                onClick={openSearchModal}
                size="md"
                width="100%"
                mb={3}
                boxShadow="md"
              >
                Search Properties
              </Button>
              <SearchFilters />
            </Box>
          </Box>

          {/* Main Content */}
          <Box width="100%">
            <Grid
              templateColumns={{
                base: "repeat(auto-fill, minmax(260px, 1fr))",
                sm: "repeat(auto-fill, minmax(280px, 1fr))",
                md: "repeat(auto-fill, minmax(270px, 1fr))",
                lg: "repeat(auto-fill, minmax(300px, 1fr))",
                xl: "repeat(auto-fill, minmax(320px, 1fr))",
              }}
              gap={{ base: 3, md: 4 }}
              width="100%"
            >
              {properties.map((property) => (
                <SearchPropertyCard property={property} key={property.id} />
              ))}
            </Grid>

            {properties.length === 0 && (
              <Flex
                direction="column"
                align="center"
                justify="center"
                bg="white"
                p={6}
                borderRadius="xl"
                mt={4}
                boxShadow="0 4px 12px rgba(0,0,0,0.05)"
              >
                <Image
                  src={noresult}
                  alt="no result"
                  width={180}
                  height={180}
                />
                <Text
                  fontSize="lg"
                  color={themeColors.textColor}
                  mt={3}
                  textAlign="center"
                >
                  No Results Found.
                </Text>
              </Flex>
            )}
          </Box>
        </Grid>
      </Container>
    </Box>
  );
};

export default Search;

export async function getServerSideProps({ query }) {
  const purpose = query.purpose || "for-rent";
  const rentFrequency = query.rentFrequency || "yearly";
  const minPrice = query.minPrice || "0";
  const maxPrice = query.maxPrice || "1000000";
  const roomsMin = query.roomsMin || "0";
  const bathsMin = query.bathsMin || "0";
  const sort = query.sort || "price-desc";
  const areaMax = query.areaMax || "35000";
  const locationExternalIDs = query.locationExternalIDs || "5002";
  const categoryExternalID = query.categoryExternalID || "4";

  const data = await fetchApi(
    `${baseUrl}/properties/list?locationExternalIDs=${locationExternalIDs}&purpose=${purpose}&categoryExternalID=${categoryExternalID}&bathsMin=${bathsMin}&rentFrequency=${rentFrequency}&priceMin=${minPrice}&priceMax=${maxPrice}&roomsMin=${roomsMin}&sort=${sort}&areaMax=${areaMax}`
  );

  return {
    props: {
      properties: data?.hits,
    },
  };
}
