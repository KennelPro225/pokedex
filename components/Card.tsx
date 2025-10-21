import { Background } from "@react-navigation/elements";
import { View, type ViewProps, type ViewStyle } from "react-native";
import { Shadows } from "../constants/Shadows";
import { useThemeColors } from "../hooks/useThemeColors";

type Props = ViewProps


export default function Card({style, ...rest}: Props) {
    const colors = useThemeColors();
  return (
    <View  style={[style, {backgroundColor:colors.grayWhite}]} {...rest} ></View>
  )
}

const styles = {
    overflow: 'hidden',
    borderRadius: 8,
    ...Shadows.dp2,
} satisfies ViewStyle