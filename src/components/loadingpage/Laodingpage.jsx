import React from "react";
import { Player } from "@lottiefiles/react-lottie-player";
import welcomeAnimation from "../../assets/Welcome.json";

export default function Loadingpage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#ffc84d",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Player
        autoplay
        loop
        src={welcomeAnimation}
        style={{
          width: "70vw",     // responsive width
          maxWidth: "420px", // desktop limit
          height: "auto",
        }}
      />
    </div>
  );
}
