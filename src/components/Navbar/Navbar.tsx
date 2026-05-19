import { View, Text } from "react-native";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { COLORS, globalStyles } from "@/src/styles/theme";
import React from "react";

export const Navbar = () => (
  <View style={styles.navbar}>
    <Link to="/" style={{ textDecorationLine: "none" }}>
      <View style={styles.logoRow}>
        <View style={globalStyles.badge}>
          <Heart size={20} color="white" fill="white" />
        </View>
        <Text style={styles.logoText}>Lumina</Text>
      </View>
    </Link>
    <View style={styles.userCircle}>
      <View style={styles.userCircleInner} />
    </View>
  </View>
);

const styles = {
  navbar: {
    height: 70,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.05)",
    zIndex: 40,
    backdropFilter: "blur(10px)",
    backgroundColor: "rgba(255,255,255,0.02)",
  } as React.CSSProperties,
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
  } as React.CSSProperties,
  logoText: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: "bold",
    marginLeft: 10,
    letterSpacing: -0.5,
  } as React.CSSProperties,
  userCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.1)",
    padding: 2,
  } as React.CSSProperties,
  userCircleInner: {
    flex: 1,
    borderRadius: 20,
    backgroundColor: COLORS.accent,
  } as React.CSSProperties,
};
