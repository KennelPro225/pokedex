import { useThemeColors } from '@/hooks/useThemeColors'
import { Link } from 'expo-router'
import React from 'react'
import { Image, Pressable, StyleSheet, View, ViewStyle } from 'react-native'
import Card from '../Card'
import ThemedText from '../ThemedText'
type Props = {
    style?: ViewStyle,
    id: number,
    name: string
}
export default function PokemonCard({ style, id, name }: Props) {
    const colors = useThemeColors();

    return (
        
            <Pressable style={{ flex: 1 / 3 }}>
                <Card style={[style, styles.card]}>
                    <View style={[styles.shadow, { backgroundColor: colors.grayLight }]} />
                    <ThemedText style={styles.id} variant="caption" color="grayMedium">#{id.toString().padStart(3, '0')}</ThemedText>
                    <Image source={{ uri: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png` }}
                        width={72}
                        height={72}
                    />
                    <ThemedText>
                        {name}
                    </ThemedText>
                </Card>
            </Pressable>
   
    )
}

const styles = StyleSheet.create({
    card: {
        alignItems: 'center',
        padding: 4
    },
    id: {
        alignSelf: 'flex-end',
    },
    shadow: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 44,
        borderRadius: 7
    }

})