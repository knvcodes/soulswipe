import { View, TouchableOpacity } from "react-native";
import React from "react";

interface Props {
  photos: string[];
  currentIndex: number;
  onChange: (index: number) => void;
}

export const PhotoCarousel = ({ photos, currentIndex, onChange }: Props) => (
  <>
    <View style={styles.touchAreas}>
      <TouchableOpacity
        style={{ flex: 1 }}
        onPress={() => onChange(Math.max(0, currentIndex - 1))}
      />
      <TouchableOpacity
        style={{ flex: 1 }}
        onPress={() => onChange(Math.min(photos.length - 1, currentIndex + 1))}
      />
    </View>

    <View style={styles.photoIndicators}>
      {photos.map((_, idx) => (
        <View
          key={idx}
          style={[
            styles.photoDot,
            idx === currentIndex && styles.photoDotActive,
          ]}
        />
      ))}
    </View>
  </>
);

const styles = {
  touchAreas: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    flexDirection: "row",
    zIndex: 5,
    height: "80%",
  } as React.CSSProperties,
  photoIndicators: {
    position: "absolute",
    top: 10,
    left: 10,
    right: 10,
    flexDirection: "row",
    justifyContent: "center",
    gap: 4,
    zIndex: 10,
  } as React.CSSProperties,
  photoDot: {
    width: 10,
    height: 10,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 100,
  } as React.CSSProperties,
  photoDotActive: {
    backgroundColor: "white",
  } as React.CSSProperties,
};
