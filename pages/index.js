import {
  Box,
  Flex,
  Text,
  Button,
  Image,
  Link,
  Grid,
  Input,
} from "@chakra-ui/react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { fetchApi, baseUrl } from "../utils/fetchApi";

import themeColors from "../utils/theme";
import HeroSection from "../components/home-page/HeroSection";
import About from "../components/home-page/About";
import Highlights from "../components/home-page/Highlights";
import PropertyCard from "../components/PropertyCard";

//! remove this
import { tempListing } from "../temp";

const CustomArrow = ({ className, onClick, isNext, variant = "light" }) => (
  <Button
    className={className}
    onClick={onClick}
    sx={{
      bg: `${variant === "light" ? themeColors.darkBg : "white"} !important`,
      color: `${variant === "light" ? "white" : themeColors.darkBg} !important`,
      w: "50px",
      h: "50px",
      borderRadius: "50%",
      display: "flex !important",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1,
      _hover: {
        bg: `${
          variant === "light"
            ? themeColors.buttonHover
            : "rgba(255,255,255,0.8)"
        } !important`,
      },
      _active: {
        bg: `${variant === "light" ? themeColors.button : "white"} !important`,
      },
      _focus: {
        bg: `${variant === "light" ? themeColors.button : "white"} !important`,
        boxShadow: "none !important",
      },
      "&::before": { display: "none" },
      position: "absolute",
      top: "50%",
      transform: "translateY(-50%)",
      ...(isNext ? { right: "-25px" } : { left: "-25px" }),
    }}
  >
    {isNext ? "→" : "←"}
  </Button>
);

const buySliderSettings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  prevArrow: <CustomArrow isNext={false} variant="light" />,
  nextArrow: <CustomArrow isNext={true} variant="light" />,
  responsive: [
    { breakpoint: 1024, settings: { slidesToShow: 2 } },
    { breakpoint: 768, settings: { slidesToShow: 1 } },
  ],
};

const rentSliderSettings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  prevArrow: <CustomArrow isNext={false} variant="dark" />,
  nextArrow: <CustomArrow isNext={true} variant="dark" />,
  responsive: [
    { breakpoint: 1024, settings: { slidesToShow: 2 } },
    { breakpoint: 768, settings: { slidesToShow: 1 } },
  ],
};

export default function Home({ propertiesForSale, propertiesForRent }) {
  //!!!!!! remove this
  propertiesForRent = tempListing;
  propertiesForSale = tempListing;
  // !!!!!!!!!!!
  return (
    <Box bg={themeColors.primaryBg} color={themeColors.textColor}>
      <HeroSection />
      <About />

      {/* Featured Properties for Sale */}
      <Box id="buy" py={16} px={8}>
        <Text
          fontSize={{ base: "3xl", md: "4xl" }}
          textAlign="center"
          mb={2}
          fontWeight="bold"
        >
          Featured Properties for Sale
        </Text>
        <Text textAlign="center" color={themeColors.accent} mb={12}>
          Discover our handpicked selection of premium properties
        </Text>
        <Slider {...buySliderSettings}>
          {propertiesForSale.map((property, index) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </Slider>
      </Box>

      {/* Featured Properties for Rent */}
      <Box id="rent" py={16} px={8} bg={themeColors.darkBg} color="white">
        <Text
          fontSize={{ base: "3xl", md: "4xl" }}
          textAlign="center"
          fontWeight="bold"
          mb={2}
        >
          Featured Properties for Rent
        </Text>
        <Text textAlign="center" color={themeColors.accent} mb={12}>
          Discover our handpicked selection of premium properties
        </Text>
        <Slider {...rentSliderSettings}>
          {propertiesForRent.map((property, index) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </Slider>
      </Box>

      <Highlights />
    </Box>
  );
}

// export async function getStaticProps() {
//   const propertyForSale = await fetchApi(
//     `${baseUrl}/properties/list?locationExternalIDs=5002&purpose=for-sale&hitsPerPage=6`
//   );
//   const propertyForRent = await fetchApi(
//     `${baseUrl}/properties/list?locationExternalIDs=5002&purpose=for-rent&hitsPerPage=6`
//   );

//   return {
//     props: {
//       propertiesForSale: propertyForSale?.hits,
//       propertiesForRent: propertyForRent?.hits,
//     },
//   };
// }
