import { useState } from "react";
import { View, StyleSheet } from "react-native";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { globalStyles, COLORS } from "./styles/theme";
// import { LoginView } from "./components/LoginView";
// import { SwipeView } from "./components/SwipeView";
// import { MatchesView } from "./components/MatchesView";
// import { ProfileView } from "./components/ProfileView";
import { Navbar } from "./components/Navbar/Navbar";
import { TabBar } from "./components/Tabbar/Tabbar";
import { MatchCard } from "./components/MatchCard/MatchCard";

export default function App() {
  const [userId, setUserId] = useState<string | null>(
    localStorage.getItem("userId"),
  );

  const handleLogin = (name: string) => {
    const id = `user_${Date.now()}`;
    localStorage.setItem("userId", id);
    setUserId(id);
  };

  const handleLogout = () => {
    localStorage.removeItem("userId");
    setUserId(null);
  };

  // if (!userId) {
  //   return <LoginView onLogin={handleLogin} />;
  // }

  return (
    <Router>
      <View style={globalStyles.root}>
        {/* Background Decorators */}
        <View style={styles.bgGradient} />
        <View style={styles.bgCircle1} />
        <View style={styles.bgCircle2} />

        <Navbar />

        <View style={styles.content}>
          <Routes>
            <Route path="/" element={<MatchCard />} />
            {/* <Route path="/matches" element={<MatchesView />} />
            <Route
              path="/profile"
              element={<ProfileView onLogout={handleLogout} />}
            />  */}
          </Routes>
        </View>

        <TabBar />
      </View>
    </Router>
  );
}

const styles = StyleSheet.create({
  bgGradient: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: "transparent",
    zIndex: 0,
  },
  bgCircle1: {
    position: "absolute",
    top: -50,
    left: -100,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: "rgba(79, 70, 229, 0.1)",
    filter: "blur(80px)",
  },
  bgCircle2: {
    position: "absolute",
    bottom: 100,
    right: -100,
    width: 350,
    height: 350,
    borderRadius: 175,
    backgroundColor: "rgba(236, 72, 153, 0.1)",
    filter: "blur(100px)",
  },
  content: {
    flex: 1,
    zIndex: 10,
  },
});
