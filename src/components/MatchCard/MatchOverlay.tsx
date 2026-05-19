import { View, Text, Image, TouchableOpacity } from "react-native";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles } from "lucide-react";
import React from "react";
import { UserData } from "@/src/utils/types";
import { globalStyles } from "@/src/styles/theme";

interface Props {
  match: UserData | null;
  onClose: () => void;
}

export const MatchOverlay = ({ match, onClose }: Props) => {
  if (!match) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={styles.overlay}
      >
        <Sparkles size={64} color="#fbbf24" style={{ marginBottom: 16 }} />
        <Text style={styles.title}>IT'S A MATCH!</Text>
        <Text style={styles.subtitle}>
          You and {match.name} found each other.
        </Text>

        <View style={styles.images}>
          <Image
            source={{
              uri: "https://api.dicebear.com/7.x/avataaars/svg?seed=currentUser",
            }}
            style={styles.avatar}
          />
          <Image source={{ uri: match.image_url }} style={styles.avatar} />
        </View>

        <TouchableOpacity onPress={onClose} style={globalStyles.primaryBtn}>
          <Text style={globalStyles.primaryBtnText}>Keep Discovering</Text>
        </TouchableOpacity>
      </motion.div>
    </AnimatePresence>
  );
};

const styles = {
  overlay: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: "rgba(0,0,0,0.95)",
    zIndex: 100,
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
  } as React.CSSProperties,
  title: {
    fontSize: 48,
    fontWeight: "900",
    color: "#ff7eb3",
    fontStyle: "italic",
    textAlign: "center",
  } as React.CSSProperties,
  subtitle: {
    color: "white",
    fontSize: 18,
    marginTop: 10,
    opacity: 0.6,
    textAlign: "center",
  } as React.CSSProperties,
  images: {
    flexDirection: "row",
    gap: 20,
    marginVertical: 40,
  } as React.CSSProperties,
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: "rgba(255,255,255,0.1)",
  } as React.CSSProperties,
};
