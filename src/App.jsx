import axios from "axios";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Navbar1 from "./components/Navbar/Navbar1";
import { Suspense } from "react";
import MarksChart from "./components/MarksChart/MarksChart";
import Banner from "./components/Banner/Banner";
import { Outlet, useNavigation } from "react-router";

const marksPromise = axios.get("marksData.json");

function App() {
  const navigation = useNavigation();
  const isNavigating = Boolean(navigation.location);
  return (
    <>
      <header>
        <Navbar></Navbar>
        {/* <Navbar1></Navbar1> */}
        {/* <Banner></Banner> */}
      </header>
      {isNavigating && <span>Loading...</span>}
      <Outlet></Outlet>
      {/* <Suspense
        fallback={<span className="loading loading-spinner loading-lg"></span>}
      >
        <MarksChart marksPromise={marksPromise}></MarksChart>
      </Suspense> */}
    </>
  );
}

export default App;
