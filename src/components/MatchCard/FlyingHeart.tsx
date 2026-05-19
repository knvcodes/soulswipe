import { motion } from "motion/react";
import { Heart } from "lucide-react";
import { FlyingHeartProps } from "../../utils/types";

export const FlyingHeart = ({ heart }: FlyingHeartProps) => (
  <motion.div
    key={heart.id}
    initial={{ opacity: 1, y: 0, x: heart.x, scale: 0 }}
    animate={{ opacity: 0, y: -400, scale: 3 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    style={{
      position: "absolute",
      bottom: "20%",
      left: "50%",
      marginLeft: -40,
      pointerEvents: "none",
      zIndex: 2000,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <Heart size={80} color="#ef4444" fill="#ef4444" />
  </motion.div>
);
