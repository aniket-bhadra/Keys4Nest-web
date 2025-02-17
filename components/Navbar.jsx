import Link from "next/link";
import {
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  IconButton,
  Flex,
  Box,
  Spacer,
  Button,
  Text,
} from "@chakra-ui/react";
import { FcMenu, FcHome, FcAbout } from "react-icons/fc";
import { BsSearch } from "react-icons/bs";
import { FiKey } from "react-icons/fi";

import themeColors from "../utils/theme";

const Navbar = () => (
  <Flex
    justify="space-between"
    align="center"
    p={4}
    bg="rgba(255, 255, 255, 0.6)"
    position="fixed"
    top="0"
    width="100%"
    zIndex="10"
    boxShadow="sm"
  >
    <Text fontSize="2xl" fontWeight="bold">
      <Text as="span" color={themeColors.accent} display="inline">
        K
      </Text>
      eys
      <Text as="span" color={themeColors.action} display="inline">
        4
      </Text>
      Nest
    </Text>

    <Flex gap={8} align="center">
      <Link
        _hover={{
          color: themeColors.action,
          _after: {
            width: "100%",
          },
        }}
        fontSize="md"
        fontWeight="medium"
        position="relative"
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
        href="/search?purpose=for-sale"
        passHref
      >
        Buy Home
      </Link>
      <Link
        _hover={{
          color: themeColors.action,
          _after: {
            width: "100%",
          },
        }}
        fontSize="md"
        fontWeight="medium"
        position="relative"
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
        href="/search?purpose=for-rent"
        passHref
      >
        Rent Home
      </Link>
      <Link href="/search" passHref>
        <Button
          bg={themeColors.action}
          color="white"
          _hover={{ bg: themeColors.actionHover }}
          size="md"
          px={6}
          borderRadius="full"
        >
          Explore
        </Button>
      </Link>
    </Flex>
  </Flex>
);

export default Navbar;
