import { View, TouchableOpacity } from "react-native";
import { motion } from "motion/react";
import { Heart, X, Info } from "lucide-react";
import { CardActionsProps, UserData } from "@/src/utils/types";
import React from "react";

export const CardActions = ({
  user,
  onSwipeLeft,
  onSwipeRight,
  onToggleInfo,
}: CardActionsProps) => (
  <View style={styles.actionRow} pointerEvents="box-none">
    <TouchableOpacity
      onPress={() => onSwipeLeft(user)}
      style={styles.circleBtn}
    >
      <X size={32} color="white" />
    </TouchableOpacity>
    <TouchableOpacity onPress={() => onSwipeRight(user)} style={styles.iconBtn}>
      <motion.div whileTap={{ scale: 0.7 }} transition={{ duration: 0.15 }}>
        <Heart size={32} color="#ef4444" fill="#ef4444" />
      </motion.div>
    </TouchableOpacity>
    <TouchableOpacity onPress={onToggleInfo} style={styles.circleBtn}>
      <Info size={32} color="white" strokeWidth={1} />
    </TouchableOpacity>
  </View>
);

const styles = {
  actionRow: {
    position: "absolute",
    bottom: 20,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
  } as React.CSSProperties,
  circleBtn: {
    width: 48,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "transparent",
  } as React.CSSProperties,
  iconBtn: {
    width: 48,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
  } as React.CSSProperties,
};
