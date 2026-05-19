import { useState } from "react";
import { View, Text, TouchableOpacity, TextInput } from "react-native";
import { Heart } from "lucide-react";
import { COLORS, globalStyles } from "@/src/styles/theme";
import React from "react";

interface LoginViewProps {
  onLogin: (name: string) => void;
}

export const LoginView = ({ onLogin }: LoginViewProps) => {
  const [name, setName] = useState("");

  return (
    <View style={[globalStyles.root, globalStyles.centered]}>
      <View style={styles.logoBox}>
        <Heart size={40} color="white" fill="white" />
      </View>
      <Text style={styles.matchTitle}>Lumina</Text>
      <Text style={[styles.matchSub, { marginBottom: 40 }]}>
        Glassmorphism meets Dating
      </Text>

      <View style={{ width: "100%", maxWidth: 300 }}>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Enter your name"
          placeholderTextColor="rgba(255,255,255,0.3)"
          style={globalStyles.textInput}
        />
        <TouchableOpacity
          style={[styles.loginBtn, { marginTop: 20 }]}
          onPress={() => onLogin(name)}
          disabled={!name.trim()}
        >
          <Text style={[globalStyles.primaryBtnText, { color: "white" }]}>
            Continue
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = {
  logoBox: {
    width: 60,
    height: 60,
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  } as React.CSSProperties,
  matchTitle: {
    fontSize: 48,
    fontWeight: "900",
    color: "#ff7eb3",
    fontStyle: "italic",
    textAlign: "center",
  } as React.CSSProperties,
  matchSub: {
    color: "white",
    fontSize: 18,
    marginTop: 10,
    opacity: 0.6,
    textAlign: "center",
  } as React.CSSProperties,
  loginBtn: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    width: "100%",
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",
  } as React.CSSProperties,
};
