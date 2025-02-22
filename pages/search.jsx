import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import { Flex, Box, Text, Grid, Container } from "@chakra-ui/react";
import SearchFilters from "../components/SearchFilters";
import PropertyCard from "../components/PropertyCard";
import { fetchApi, baseUrl } from "../utils/fetchApi";
import noresult from "../assets/images/noresult.svg";
import themeColors from "../utils/theme";
//! remove this
import { tempDetails } from "../temp";

const Search = ({ properties }) => {
  const router = useRouter();
  const [prevProperties, setPrevProperties] = useState([]);
  const [showFilterMessage, setShowFilterMessage] = useState(false);

  // properties = tempDetails;

  useEffect(() => {
    // Compare current properties with previous properties
    const arePropertiesEqual =
      JSON.stringify(properties) === JSON.stringify(prevProperties);

    if (prevProperties.length > 0 && arePropertiesEqual) {
      setShowFilterMessage(true);
      // Hide the message after 3 seconds
      const timer = setTimeout(() => setShowFilterMessage(false), 8000);
      return () => clearTimeout(timer);
    } else {
      setShowFilterMessage(false);
      setPrevProperties(properties);
    }
  }, [properties]);

  return (
    <Box bg={themeColors.primaryBg} minH="100vh" pt="80px">
      <Container maxW="1600px" px={4}>
        <Grid
          templateColumns={{ base: "1fr", md: "320px 1fr" }}
          gap={8}
          position="relative"
        >
          {/* Left Sidebar */}
          <Box
            bg={themeColors.lightAccent}
            borderRadius="xl"
            position={{ base: "relative", md: "sticky" }}
            top={{ base: "0", md: "100px" }}
            height="fit-content"
            maxH={{ base: "auto", md: "calc(100vh - 120px)" }}
            overflow="hidden"
            boxShadow="0 4px 12px rgba(0,0,0,0.05)"
          >
            <Box bg={themeColors.darkBg} py={4} px={6} borderTopRadius="xl">
              <Text fontSize="lg" fontWeight="bold" color="white">
                Refine Your Search
              </Text>
            </Box>
            <Box p={4}>
              <SearchFilters />
            </Box>
          </Box>

          {/* Main Content */}
          <Box>
            <Text
              fontSize={{ base: "2xl", md: "3xl" }}
              fontWeight="bold"
              mb={6}
              color={themeColors.darkBg}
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

            <Grid
              templateColumns={{
                base: "1fr",
                lg: "repeat(2, 1fr)",
                xl: "repeat(3, 1fr)",
              }}
              gap={6}
            >
              {properties.map((property) => (
                <PropertyCard property={property} key={property.id} />
              ))}
            </Grid>

            {properties.length === 0 && (
              <Flex
                direction="column"
                align="center"
                justify="center"
                bg="white"
                p={8}
                borderRadius="xl"
                mt={4}
                boxShadow="0 4px 12px rgba(0,0,0,0.05)"
              >
                <Image
                  src={noresult}
                  alt="no result"
                  width={200}
                  height={200}
                />
                <Text
                  fontSize="xl"
                  color={themeColors.textColor}
                  mt={4}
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
