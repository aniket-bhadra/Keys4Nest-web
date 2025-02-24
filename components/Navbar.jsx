import Link from "next/link";
import { useRouter } from "next/router";
import { Flex, Box, Button, Text, useBreakpointValue } from "@chakra-ui/react";
import themeColors from "../utils/theme";
import Image from "next/image";

const Navbar = () => {
  const router = useRouter();
  const isSearchPage = router.pathname === "/search";

  const logoWidth = useBreakpointValue({ base: 120, md: 180 });

  return (
    <Flex
      justify="space-between"
      align="center"
      p={{ base: 2, md: 2 }}
      bg="rgba(255, 255, 255, 0.6)"
      position="fixed"
      top="0"
      width="100%"
      zIndex="10"
      boxShadow="sm"
    >
      {/* logo */}
      <Link href="/" passHref>
        <Box>
          <Image
            src="/logo.png"
            alt="Logo"
            width={logoWidth}
            height={40}
            style={{ width: "auto", height: "auto" }}
          />
        </Box>
      </Link>

      {/* Rest of the code remains the same */}
      <Flex gap={{ base: 4, md: 8 }} align="center">
        {["Buy", "Rent"].map((item, index) => (
          <Link
            key={index}
            href={
              item === "Rent"
                ? `/search?purpose=for-rent`
                : `/search?purpose=for-sale`
            }
            passHref
            style={{ position: "relative" }}
          >
            <Text
              as="span"
              fontWeight="bold"
              fontSize={{ base: "md", md: "lg" }}
              position="relative"
              _hover={{
                color: themeColors.action,
                fontWeight: "extrabold",
                _after: { width: "100%" },
              }}
              color="#2f2f2f"
              _after={{
                content: '""',
                position: "absolute",
                width: "0%",
                height: "2px",
                bottom: "-4px",
                left: "0",
                bg: themeColors.action,
                transition: "all 0.3s ease",
              }}
            >
              {item}
            </Text>
          </Link>
        ))}

        {!isSearchPage && (
          <Link href="/search" passHref>
            <Button
              bg={themeColors.action}
              color="white"
              _hover={{ bg: themeColors.actionHover }}
              size={{ base: "sm", md: "md" }}
              px={{ base: 4, md: 6 }}
              borderRadius="full"
            >
              Explore
            </Button>
          </Link>
        )}
      </Flex>
    </Flex>
  );
};

export default Navbar;
