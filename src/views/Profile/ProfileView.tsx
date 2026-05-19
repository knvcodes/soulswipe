import { useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { Sparkles, LogOut } from "lucide-react";
import React from "react";
import { CURRENT_USER } from "@/src/utils/staticData";
import { COLORS, globalStyles } from "@/src/styles/theme";

interface Props {
  onLogout: () => void;
}

export const ProfileView = ({ onLogout }: Props) => {
  const [user] = useState(CURRENT_USER);
  const [traits, setTraits] = useState("");
  const [bio, setBio] = useState(user.bio);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateBio = async () => {
    if (!traits) return;
    setIsGenerating(true);
    // Simulate AI generation
    setTimeout(() => {
      const generated = `Living life through ${traits}. Always chasing the next adventure.`;
      setBio(generated);
      setIsGenerating(false);
    }, 1000);
  };

  return (
    <ScrollView style={globalStyles.container}>
      <View style={styles.profileHeader}>
        <View style={styles.avatarContainer}>
          <Image source={{ uri: user.image_url }} style={styles.avatar} />
          <View style={styles.avatarBadge}>
            <Sparkles size={16} color="white" />
          </View>
        </View>
        <Text style={styles.profileName}>
          {user.name}, {user.age}
        </Text>
        <View style={styles.goldBadge}>
          <Text style={styles.goldBadgeText}>LUMINA GOLD</Text>
        </View>
      </View>

      <View style={globalStyles.section}>
        <View style={styles.sectionTitleRow}>
          <Sparkles size={16} color={COLORS.accent} />
          <Text style={globalStyles.sectionTitle}>AI BRAINSTORM</Text>
        </View>
        <Text style={styles.sectionDesc}>
          Let our AI rewrite your vibe based on traits:
        </Text>
        <View style={styles.inputRow}>
          <input
            value={traits}
            placeholder="Adventurous, Coffee, etc."
            onChange={(e) => setTraits(e.target.value)}
            style={styles.webInput}
          />
          <TouchableOpacity
            onPress={generateBio}
            disabled={isGenerating}
            style={styles.magicBtn}
          >
            <Text style={styles.magicBtnText}>
              {isGenerating ? "..." : "Magic"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={globalStyles.section}>
        <Text style={globalStyles.sectionTitle}>ABOUT ME</Text>
        <Text style={styles.bioText}>"{bio}"</Text>
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={onLogout}>
        <LogOut size={20} color="rgba(255,255,255,0.4)" />
        <Text style={styles.logoutBtnText}>Log Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = {
  profileHeader: {
    alignItems: "center",
    marginBottom: 40,
  } as React.CSSProperties,
  avatarContainer: {
    position: "relative",
    marginBottom: 20,
  } as React.CSSProperties,
  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 4,
    borderColor: "rgba(255,255,255,0.1)",
    padding: 4,
  } as React.CSSProperties,
  avatarBadge: {
    position: "absolute",
    bottom: 5,
    right: 5,
    backgroundColor: COLORS.primary,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "rgba(15, 23, 42, 1)",
  } as React.CSSProperties,
  profileName: {
    fontSize: 32,
    fontWeight: "bold",
    color: "white",
  } as React.CSSProperties,
  goldBadge: {
    backgroundColor: "rgba(129, 140, 248, 0.15)",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginTop: 8,
    borderWidth: 1,
    borderColor: "rgba(129, 140, 248, 0.3)",
  } as React.CSSProperties,
  goldBadgeText: {
    color: COLORS.accent,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.5,
  } as React.CSSProperties,
  sectionTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  } as React.CSSProperties,
  sectionDesc: {
    fontSize: 13,
    color: "rgba(255,255,255,0.6)",
    marginBottom: 15,
  } as React.CSSProperties,
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  } as React.CSSProperties,
  webInput: {
    backgroundColor: "rgba(255,255,255,0.05)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 12,
    color: "white",
    fontSize: 14,
    flex: 1,
    outlineStyle: "none",
  } as React.CSSProperties,
  magicBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 15,
  } as React.CSSProperties,
  magicBtnText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14,
  } as React.CSSProperties,
  bioText: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 16,
    fontStyle: "italic",
    lineHeight: 24,
  } as React.CSSProperties,
  logoutBtn: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 20,
    marginTop: 20,
    marginBottom: 60,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
    borderStyle: "dashed",
    borderRadius: 30,
  } as React.CSSProperties,
  logoutBtnText: {
    color: "rgba(255,255,255,0.4)",
    fontWeight: "bold",
    marginLeft: 10,
  } as React.CSSProperties,
};
