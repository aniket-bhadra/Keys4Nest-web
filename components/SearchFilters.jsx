import { useEffect, useState } from "react";
import { Box, Select, Stack, Text, Divider } from "@chakra-ui/react";
import { useRouter } from "next/router";
import { filterData, getFilterValues } from "../utils/filterData";
import themeColors from "../utils/theme";

const SearchFilters = () => {
  const [filters] = useState(filterData);
  const router = useRouter();

  const searchProperties = (filterValues) => {
    const path = router.pathname;
    const { query } = router;
    const values = getFilterValues(filterValues);
    values.forEach((item) => {
      if (item.value && filterValues?.[item.name]) {
        query[item.name] = item.value;
      }
    });
    router.push({ pathname: path, query: query });
  };

  return (
    <Box
      sx={{
        "&::-webkit-scrollbar": {
          width: "6px",
        },
        "&::-webkit-scrollbar-track": {
          background: themeColors.lightAccent,
          borderRadius: "10px",
        },
        "&::-webkit-scrollbar-thumb": {
          background: themeColors.button,
          borderRadius: "10px",
          "&:hover": {
            background: themeColors.buttonHover,
          },
        },
      }}
      maxH="calc(100vh - 200px)"
      overflowY="auto"
      pr={4}
      pb={6}
    >
      <Stack spacing={6}>
        {filters?.map((filter, index) => (
          <Box key={filter.queryName}>
            <Box
              bg="white"
              borderRadius="lg"
              p={4}
              boxShadow="0 2px 4px rgba(0,0,0,0.04)"
              transition="all 0.3s ease"
              _hover={{
                boxShadow: "0 4px 8px rgba(0,0,0,0.08)",
                transform: "translateY(-1px)",
              }}
            >
              <Text
                fontSize="sm"
                fontWeight="600"
                color={themeColors.darkBg}
                mb={3}
                textTransform="uppercase"
                letterSpacing="0.5px"
              >
                {filter.placeholder}
              </Text>

              <Select
                onChange={(e) =>
                  searchProperties({ [filter.queryName]: e.target.value })
                }
                placeholder={`Select ${filter.placeholder}`}
                bg="white"
                border="1px"
                borderColor={themeColors.button}
                borderRadius="md"
                size="md"
                fontSize="sm"
                _hover={{
                  borderColor: themeColors.action,
                }}
                _focus={{
                  borderColor: themeColors.action,
                  boxShadow: `0 0 0 1px ${themeColors.action}`,
                }}
                sx={{
                  "&::-webkit-scrollbar": {
                    width: "6px",
                  },
                  "&::-webkit-scrollbar-track": {
                    background: themeColors.lightAccent,
                  },
                  "&::-webkit-scrollbar-thumb": {
                    background: themeColors.button,
                    borderRadius: "10px",
                    "&:hover": {
                      background: themeColors.buttonHover,
                    },
                  },
                }}
              >
                {filter?.items?.map((item) => (
                  <option value={item.value} key={item.value}>
                    {item.name}
                  </option>
                ))}
              </Select>
            </Box>

            {index < filters.length - 1 && (
              <Box px={4} py={2}>
                <Divider borderColor={themeColors.button} opacity={0.3} />
              </Box>
            )}
          </Box>
        ))}
      </Stack>
    </Box>
  );
};

export default SearchFilters;
