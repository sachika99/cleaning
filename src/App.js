// import logo from './logo.svg';
// import './App.css';
// import Main from './components/main/Main';

// function App() {
//   return (
//    <Main/>
//   );
// }

// export default App;


import { useEffect, useState } from "react";
import "./App.css";
import Main from "./components/main/Main";
import Loadingpage from "./components/loadingpage/Laodingpage";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate full app load (API, assets, etc.)
    const timer = setTimeout(() => {
      setLoading(false);
    }, 4000); // 2.5 seconds

    return () => clearTimeout(timer);
  }, []);

 return (
    <>
      {/* {loading ? (
        <Loadingpage />
      ) : ( */}
        <>
          <Header />
          <Main />
          <Footer/>
        </>
      {/* )} */}
    </>
  );
}

export default App;
