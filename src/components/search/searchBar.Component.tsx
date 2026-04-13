import { useState } from "react";
import { View } from "react-native";
import { Searchbar } from "react-native-paper";
import { styled } from "styled-components/native";

const SearchbarContainer = styled(Searchbar)(({ theme }) => ({
  // marginTop: theme.space[2],
  backgroundColor: theme.colors.bg.primary,
  borderWidth: theme.space[0], // must be a number
  borderColor: theme.colors.ui.primary,
  borderRadius: 15,
}));
const SearchView = styled(View)(({ theme }) => ({
  paddingLeft: theme.space[3],
  paddingRight: theme.space[3],
  paddingBottom: theme.space[0],
  color: theme.colors.ui.primary,
}));

export const SearchBarComponent = () => {
  const [searchQuery, setSearchQuery] = useState("");
  return (
    <SearchView>
      <SearchbarContainer value={searchQuery} onChangeText={setSearchQuery} />
    </SearchView>
  );
};
