import "react";
import { BrowserRouter, Link, Navigate, Routes, Route } from "react-router-dom";
import ClassComponenet from "./lab_15/ClassComponenet";
import FunComponent from "./lab_15/FunComponent";
import ConRender from "./lab_16/ConRender";
import EveHand from "./lab_16/EveHand";
import Props from "./lab_16/Props";
import Faculty from "./lab_17/Faculty";
import MapDemo from "./lab_17/MapDemo";
import Students from "./lab_17/Students";
import Layout18 from "./lab_18/Layout";
import App18a from "./lab_18/lab_18a/App18a";
import App18b from "./lab_18/lab_18b/App18b";
import App19 from "./lab_19/App19";
import Layout20 from "./lab_20/Layout";
import Home20 from "./lab_20/Home";
import About20 from "./lab_20/About";
import Services20 from "./lab_20/Services";
import Layout21 from "./lab_21/Layout";
import UseState from "./lab_21/useState";
import UseEffect from "./lab_21/useEffect";
import A1 from "./lab_22/A1";
import Layout23 from "./lab_23/Layout";
import Lab23A1 from "./lab_23/A1";
import Lab23B2 from "./lab_23/B2";
// import Lab23C3 from "./lab_23/c3";
import Layout24 from "./lab_24/Layout";
import Lab24A1 from "./lab_24/A1";
import Lab24B2 from "./lab_24/B2";

const Lab14 = () => (
  <main>
    <h1>Lab 14</h1>
    <p>No active component is available for this lab yet.</p>
  </main>
);

const LabNavigation = () => (
  <main style={{ padding: "24px" }}>
    <h1>React Labs</h1>
    <nav style={{ display: "grid", gap: "8px", maxWidth: "240px" }}>
      {Array.from({ length: 11 }, (_, index) => {
        const labNumber = index + 14;
        return (
          <Link key={labNumber} to={`/lab_${labNumber}`}>
            Lab {labNumber}
          </Link>
        );
      })}
    </nav>
  </main>
);

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LabNavigation />} />
          <Route path="/lab_14" element={<Lab14 />} />
          <Route path="/lab_15">
            <Route index element={<FunComponent />} />
            <Route path="class" element={<ClassComponenet />} />
            <Route path="function" element={<FunComponent />} />
          </Route>
          <Route path="/lab_16">
            <Route index element={<ConRender />} />
            <Route path="conditional-rendering" element={<ConRender />} />
            <Route path="event-handling" element={<EveHand />} />
            <Route path="props" element={<Props name="Krish" course="B.Sc (H)" />} />
          </Route>
          <Route path="/lab_17">
            <Route index element={<Students />} />
            <Route path="students" element={<Students />} />
            <Route path="faculty" element={<Faculty />} />
            <Route path="map" element={<MapDemo />} />
          </Route>
          <Route path="/lab_18" element={<Layout18 />}>
            <Route index element={<Navigate to="lab_18a" replace />} />
            <Route path="lab_18a" element={<App18a />} />
            <Route path="lab_18b" element={<App18b />} />
          </Route>
          <Route path="/lab_19" element={<App19 />} />
          <Route path="/lab_20" element={<Layout20 />}>
            <Route index element={<Home20 />} />
            <Route path="about" element={<About20 />} />
            <Route path="services" element={<Services20 />} />
          </Route>
          <Route path="/lab_21" element={<Layout21 />}>
            <Route index element={<Navigate to="use-state" replace />} />
            <Route path="use-state" element={<UseState />} />
            <Route path="use-effect" element={<UseEffect />} />
          </Route>
          <Route path="/lab_22" element={<A1 />} />
          <Route path="/lab_23" element={<Layout23 />}>
            <Route index element={<Navigate to="a1" replace />} />
            <Route path="a1" element={<Lab23A1 />} />
            <Route path="b2" element={<Lab23B2 />} />
            {/* <Route path="b1" element={<Lab23B2 />} /> */}
            {/* <Route path="c3" element={<Lab23C3 />} /> */}
            {/* <Route path="c1" element={<Lab23C3 />} /> */}
          </Route>
          <Route path="/lab_24" element={<Layout24 />}>
            <Route index element={<Navigate to="a1" replace />} />
            <Route path="a1" element={<Lab24A1 />} />
            <Route path="b2" element={<Lab24B2 />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
