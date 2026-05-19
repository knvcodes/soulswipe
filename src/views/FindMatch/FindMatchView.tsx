import { useState } from "react";
import { View, Text, Image, FlatList } from "react-native";
import { AnimatePresence } from "motion/react";
import { Sparkles } from "lucide-react";
import React from "react";
import { FlyingHeartData, UserData } from "@/src/utils/types";
import { FEED_USERS } from "@/src/utils/staticData";
import { COLORS, globalStyles } from "@/src/styles/theme";
import { PhotoCarousel } from "@/src/components/MatchCard/PhotoCarousal";
import { CardActions } from "@/src/components/MatchCard/CardAction";
import { FlyingHeart } from "@/src/components/MatchCard/FlyingHeart";

const CARD_HEIGHT = 700;
const CARD_SPACING = 50;

export const FindMatchView = () => {
  const [feed] = useState<UserData[]>(FEED_USERS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showMatch, setShowMatch] = useState<UserData | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [showInfo, setShowInfo] = useState(false);
  const [flyingHearts, setFlyingHearts] = useState<FlyingHeartData[]>([]);

  const handleSwipe = (direction: "left" | "right", user: UserData) => {
    // Simulate match on right swipe for demo
    if (direction === "right" && Math.random() > 0.7) {
      setShowMatch(user);
    }
    setCurrentIndex((prev: number) => prev + 1);
    setPhotoIndex(0);
    setShowInfo(false);
  };

  const handleHeartClick = (user: UserData) => {
    const id = Date.now();
    setFlyingHearts((prev: FlyingHeartData[]) => [
      ...prev,
      { id, x: Math.random() * 40 - 20 },
    ]);
    setTimeout(() => {
      setFlyingHearts((prev: FlyingHeartData[]) =>
        prev.filter((h: { id: number }) => h.id !== id),
      );
      handleSwipe("right", user);
    }, 600);
  };

  if (currentIndex >= feed.length) {
    return (
      <View style={[globalStyles.centered, { flex: 1 }]}>
        <View style={styles.endIconContainer}>
          <Sparkles size={48} color={COLORS.accent} />
        </View>
        <Text style={styles.endTitle}>End of Discovery</Text>
        <Text style={styles.endSub}>Check back later for more profiles.</Text>
      </View>
    );
  }

  const currentUser = feed[currentIndex];
  const photos = currentUser.photos || [currentUser.image_url];

  return (
    <View style={[styles.swipeContainer]}>
      <AnimatePresence mode="popLayout">
        {feed.length > 0 && (
          <FlatList
            data={feed}
            keyExtractor={(item: UserData) => item.id.toString()}
            pagingEnabled
            showsVerticalScrollIndicator={false}
            decelerationRate="fast"
            snapToInterval={CARD_HEIGHT + CARD_SPACING}
            snapToAlignment="start"
            contentContainerStyle={{
              paddingVertical: 20,
              gap: CARD_SPACING,
            }}
            renderItem={({ item }) => {
              const currentUser: UserData = item;
              return (
                <View style={styles.card} key={currentUser.id} id="view">
                  <Image
                    source={{
                      uri:
                        currentUser.photos[photoIndex] || currentUser.image_url,
                    }}
                    style={styles.cardImage}
                    resizeMode="cover"
                  />
                  <PhotoCarousel
                    photos={photos}
                    currentIndex={photoIndex}
                    onChange={setPhotoIndex}
                  />
                  <View style={styles.cardOverlay} />
                  <View style={[styles.cardInfo, showInfo && styles.showInfo]}>
                    <View style={globalStyles.badge}>
                      <Text style={globalStyles.badgeText}>VERIFIED</Text>
                    </View>
                    <View style={styles.nameRow}>
                      <Text style={styles.cardName}>{currentUser.name}</Text>
                      <Text style={styles.cardAge}>{currentUser.age}</Text>
                    </View>
                    {showInfo && (
                      <View style={styles.bioContainer}>
                        <Text style={styles.cardBio}>"{currentUser.bio}"</Text>
                      </View>
                    )}
                  </View>
                  {flyingHearts.map((heart: FlyingHeartData) => (
                    <FlyingHeart key={heart.id} heart={heart} />
                  ))}
                  <CardActions
                    user={currentUser}
                    onSwipeLeft={(user) => handleSwipe("left", user)}
                    onSwipeRight={(user) => handleSwipe("right", user)}
                    onToggleInfo={() => setShowInfo(!showInfo)}
                  />
                </View>
              );
            }}
          ></FlatList>
        )}
      </AnimatePresence>
    </View>
  );
};

const styles = {
  showInfo: {
    background: "rgba(0,0,0,0.2)",
    width: "100%",
    paddingBlock: 20,
  },
  swipeContainer: {
    // padding: 20,
    height: "100%",
  } as React.CSSProperties,
  scrollContainer: {
    height: "100%",
    display: "flex",
    flexFlow: "column",
  },
  card: {
    overflow: "hidden",
    backgroundColor: "rgba(255,255,255,0.05)",
    position: "relative",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    height: CARD_HEIGHT,
    marginBottom: CARD_SPACING,
  } as React.CSSProperties,
  cardImage: {
    width: "100%",
    height: "100%",
  } as React.CSSProperties,
  cardOverlay: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundImage:
      "linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 60%)",
  } as React.CSSProperties,
  cardInfo: {
    position: "absolute",
    bottom: 0,
    paddingInline: 20,
    paddingBottom: 80,
  } as React.CSSProperties,
  nameRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 10,
  } as React.CSSProperties,
  cardName: {
    color: "white",
    fontSize: 42,
    fontWeight: "bold",
    letterSpacing: -1,
  } as React.CSSProperties,
  cardAge: {
    color: "white",
    fontSize: 28,
    fontFamily: "serif",
    opacity: 0.7,
    fontWeight: "300",
  } as React.CSSProperties,
  cardBio: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 16,
    fontStyle: "italic",
    marginTop: 8,
    lineHeight: 22,
  } as React.CSSProperties,
  bioContainer: {
    padding: 12,
    marginTop: 10,
  } as React.CSSProperties,
  endIconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "rgba(129, 140, 248, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  } as React.CSSProperties,
  endTitle: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  } as React.CSSProperties,
  endSub: {
    color: "rgba(255,255,255,0.4)",
    marginTop: 10,
  } as React.CSSProperties,
};
