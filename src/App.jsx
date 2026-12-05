import React from "react";
import "./App.css";
import Card from "./Commponets/Card";
const App = () => {
  return (
    <>
      <div className="main bg-gray-500 min-h-screen flex gap-18 justify-center items-center flex-wrap">
       
       
        <Card
          img={
            "https://cdn.pixabay.com/photo/2016/10/09/16/33/mobile-1726138_960_720.jpg"
          }
          title={"Mobile"}
          price={189.99}
          disc={
            "Enjoy stunning visuals, smooth performance, and advanced features."
          }
        />

        <Card
          img="https://cdn.pixabay.com/photo/2016/10/09/16/33/mobile-1726138_960_720.jpg"
          title="Mobile"
          price={189.99}
          disc="Enjoy stunning visuals, smooth performance, and advanced features."
        />

        <Card
          img="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
          title="Headphones"
          price={79.99}
          disc="Experience immersive sound with comfortable wireless listening."
        />

        <Card
          img="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
          title="Smart Watch"
          price={129.99}
          disc="Track your fitness, monitor activity, and stay connected."
        />

        <Card
          img="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
          title="Laptop"
          price={899.99}
          disc="Powerful performance for productivity, creativity, and entertainment."
        />

        <Card
          img="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
          title="Sneakers"
          price={59.99}
          disc="Stay comfortable and stylish with these everyday sneakers."
        />

        <Card
          img="https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600"
          title="Speaker"
          price={99.99}
          disc="Enjoy powerful bass and crystal-clear sound wherever you go."
        />
      </div>
    </>
  );
};

export default App;
