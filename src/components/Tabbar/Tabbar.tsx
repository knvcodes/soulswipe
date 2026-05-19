import { View, Text } from "react-native";
import { Link, useLocation } from "react-router-dom";
import { Heart, MessageCircle, User } from "lucide-react";
import React from "react";
import { COLORS } from "@/src/styles/theme";

export const TabBar = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <View style={styles.tabBar}>
      <Link to="/" style={styles.tabItem}>
        <Heart
          size={24}
          color={isActive("/") ? COLORS.accent : COLORS.glass.textMuted}
        />
        <Text
          style={[styles.tabLabel, isActive("/") && { color: COLORS.accent }]}
        >
          DISCOVER
        </Text>
      </Link>
      <Link to="/matches" style={styles.tabItem}>
        <MessageCircle
          size={24}
          color={isActive("/matches") ? COLORS.accent : COLORS.glass.textMuted}
        />
        <Text
          style={[
            styles.tabLabel,
            isActive("/matches") && { color: COLORS.accent },
          ]}
        >
          CHATS
        </Text>
      </Link>
      <Link to="/profile" style={styles.tabItem}>
        <User
          size={24}
          color={isActive("/profile") ? COLORS.accent : COLORS.glass.textMuted}
        />
        <Text
          style={[
            styles.tabLabel,
            isActive("/profile") && { color: COLORS.accent },
          ]}
        >
          PROFILE
        </Text>
      </Link>
    </View>
  );
};

const styles = {
  tabBar: {
    height: 80,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "rgba(15, 23, 42, 0.8)",
    backdropFilter: "blur(20px)",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    borderColor: "rgba(255,255,255,0.05)",
    borderWidth: 1,
  } as React.CSSProperties,
  tabItem: {
    alignItems: "center",
    textDecorationLine: "none",
  } as React.CSSProperties,
  tabLabel: {
    fontSize: 10,
    fontWeight: "bold",
    marginTop: 6,
    color: COLORS.glass.textMuted,
    letterSpacing: 1,
  } as React.CSSProperties,
};
