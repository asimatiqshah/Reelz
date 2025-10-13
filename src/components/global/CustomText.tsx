
import { StyleSheet, Text, TextStyle, View } from "react-native"
import { Colors } from "../../constants/Colors"
import React, { FC, ReactNode } from "react"
import { RFValue } from "react-native-responsive-fontsize"

// 1.ReactNode = ya kuch bhi hosakta ha (text,image,view etc)


interface CustomTextProps {
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'h7' | 'h8' | 'h9';
  children?: ReactNode;
  style?: TextStyle | TextStyle[];
  fontSize?: number;
  onLayout?: (event: object) => void;
  numberOfLines?: number
}


const CustomText: FC<CustomTextProps> = ({ children, style, variant, fontSize, onLayout, numberOfLines }) => {

  //NOW COMPUTE THE FONT SIZE

  let computedFontSize: number;

  switch (variant) {
    case 'h1':
      computedFontSize = RFValue(fontSize || 22);
      break;
    case 'h2':
      computedFontSize = RFValue(fontSize || 20);
      break;
    case 'h3':
      computedFontSize = RFValue(fontSize || 18);
      break;
    case 'h4':
      computedFontSize = RFValue(fontSize || 16);
      break;
    case 'h5':
      computedFontSize = RFValue(fontSize || 14);
      break;
    case 'h6':
      computedFontSize = RFValue(fontSize || 12);
      break;
    case 'h7':
      computedFontSize = RFValue(fontSize || 10);
      break;
    case 'h8':
      computedFontSize = RFValue(fontSize || 8);
      break;
    case 'h9':
      computedFontSize = RFValue(fontSize || 6);
      break;
    default:
      computedFontSize = RFValue(fontSize || 14);
      break;
  }


  return (
    <View style={[styles.container, style]}>
      <Text
        onLayout={onLayout}
        numberOfLines={numberOfLines === undefined ? undefined : numberOfLines}
        style={[styles.text, { color: Colors.text, fontSize: computedFontSize }, style]}>
        {children}
      </Text>
    </View>
  )
}

export default CustomText;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  text: {
    textAlign: 'left',
  },
})
