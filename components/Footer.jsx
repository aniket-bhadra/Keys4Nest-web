import { Box, Button, Flex, Grid, Input, Link, Text } from "@chakra-ui/react";

import themeColors from "../utils/theme";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";
import Image from "next/image";

const Footer = () => (
  <Box bg={themeColors.darkBg} color="white">
    <Box maxW="1200px" mx="auto" p={12}>
      <Grid templateColumns={{ base: "1fr", md: "2fr 1fr 1fr 1.5fr" }} gap={12}>
        {/* Brand Section */}
        <Box>
          <Text fontSize="2xl" fontWeight="bold" mb={4}>
            <Text as="span" color={themeColors.accent} display="inline">
              K
            </Text>
            eys
            <Text as="span" color={themeColors.action} display="inline">
              4
            </Text>
            Nest
          </Text>
          <Image
            src="/footer.png"
            alt="Logo"
            width={20}
            height={40}
            style={{
              width: "auto",
              height: "auto",
              display: "inline-block",
              position: "relative",
              bottom: "21px",
              left: "18px",
            }}
          />
          <Text color="gray.400" mb={6} mt={-3}>
            Your trusted partner in finding the perfect home. We make property
            dreams come true.
          </Text>
          <Flex gap={4}>
            {[FaFacebook, FaTwitter, FaInstagram, FaLinkedin].map(
              (Icon, index) => (
                <Box
                  key={index}
                  as="button"
                  p={3}
                  bg="rgba(255,255,255,0.1)"
                  borderRadius="md"
                  transition="all 0.3s"
                  _hover={{ bg: themeColors.action }}
                >
                  <Icon size={20} />
                </Box>
              )
            )}
          </Flex>
        </Box>

        {/* Quick Links */}
        <Box>
          <Text fontSize="lg" fontWeight="bold" mb={4}>
            Quick Links
          </Text>
          {["About Us", "Properties", "Contact", "Blog"].map((link, index) => (
            <Link
              key={index}
              display="block"
              mb={3}
              color="gray.400"
              _hover={{ color: themeColors.action }}
            >
              {link}
            </Link>
          ))}
        </Box>

        {/* Contact Info */}
        <Box>
          <Text fontSize="lg" fontWeight="bold" mb={4}>
            Contact Us
          </Text>
          <Text color="gray.400" mb={3}>
            Follow us for the latest listings & updates.
          </Text>
          <Text color="gray.400" mb={3}>
            123-456-7890
          </Text>
          <Text color="gray.400">dummy@keys4nest</Text>
        </Box>

        {/* Newsletter */}
        <Box>
          <Text fontSize="lg" fontWeight="bold" mb={4}>
            Newsletter
          </Text>
          <Text color="gray.400" mb={4}>
            Subscribe to get the latest updates and news.
          </Text>
          <Flex gap={2}>
            <Input
              placeholder="Your email"
              bg="rgba(255,255,255,0.1)"
              border="none"
              _placeholder={{ color: "gray.400" }}
              _focus={{ bg: "rgba(255,255,255,0.15)" }}
            />
            <Button
              bg={themeColors.action}
              color="white"
              _hover={{ bg: themeColors.actionHover }}
            >
              Subscribe
            </Button>
          </Flex>
        </Box>
      </Grid>

      <Flex
        borderTop="1px"
        borderColor="gray.700"
        mt={12}
        pt={6}
        justify="space-between"
        direction={{ base: "column", md: "row" }}
        align="center"
        gap={4}
      >
        <Text color="gray.400">2025 Keys4Nest.</Text>
        <Flex gap={6} color="gray.400">
          <Link _hover={{ color: themeColors.action }}>Privacy Policy</Link>
          <Link _hover={{ color: themeColors.action }}>Terms of Service</Link>
        </Flex>
      </Flex>
    </Box>
  </Box>
);

export default Footer;
