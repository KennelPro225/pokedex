import { ActivityIndicator, FlatList, Image, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Card from "@/components/Card";
import PokemonCard from "@/components/pokemon/PokemonCard";
import ThemedText from "@/components/ThemedText";
import { getPokemonId } from "@/functions/pokemon";
import { useFetchQueryInfinite } from "@/hooks/useFetchQuery";
import { useThemeColors } from "@/hooks/useThemeColors";

export default function Index() {
  const colors = useThemeColors();
  const {data, isFetching, fetchNextPage} = useFetchQueryInfinite('/pokemon?limit=21');
  const pokemons = data?.pages.flatMap(page => page.results) ?? [];
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.tint }]}>
      <View style={styles.header}>
        <Image source={require("@/assets/images/pokeball.png")} width={24} height={24} />
        <ThemedText variant="headline" color="grayLight">Pokedex</ThemedText>
      </View>
      <Card style={styles.body}>
        <FlatList
          numColumns={3}
          columnWrapperStyle={styles.gridGap}
          contentContainerStyle={[styles.gridGap, styles.list]}
          data={pokemons}
          onEndReached={() => fetchNextPage()}
          renderItem={({ item }) => <PokemonCard id={getPokemonId(item.url)} name={item.name} style={{ flex: 1 / 3 }} />}
          keyExtractor={(item) => item.url} 
          ListFooterComponent={
            isFetching ? <ActivityIndicator size="large" color={colors.grayDark} style={{ marginVertical: 16 }} /> : null
          }/>
      </Card>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 12
  },
  body: {
    flex: 1,
  },
  gridGap: {
    gap: 8
  },
  list: {
    padding: 12
  }
})
