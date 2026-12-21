import ReadingPrepare from './pages/ReadingPrepare';
import ReadingDraw from './pages/ReadingDraw';
import Footer from "./components/Footer"
import CatMascot from "./components/CatMascot"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Atmosphere from "./components/Atmosphere"

import Intro from "./pages/Intro"
import Home from "./pages/Home"
import TarotReading from "./pages/TarotReading"
import TarotLibrary from "./pages/TarotLibrary"
import CatUniverse from "./pages/CatUniverse"
import MoonCoins from "./pages/MoonCoins"
import MyWallet from "./pages/MyWallet"
import MyHistory from "./pages/MyHistory"
import Account from "./pages/Account"
import Admin from "./pages/Admin"
import Privacy from "./pages/Privacy"

function App() {
  return (
    <BrowserRouter>
      <Atmosphere />
      <Navbar />
      <CatMascot />

      <Routes>
        <Route path="/tarot-reading/prepare" element={<ReadingPrepare />} />
<Route path="/tarot-reading/draw" element={<ReadingDraw />} />
        <Route path="/" element={<Intro />} />
        <Route path="/home" element={<Home />} />
        <Route path="/tarot-reading" element={<TarotReading />} />
        <Route path="/tarot-library" element={<TarotLibrary />} />
        <Route path="/cat-universe" element={<CatUniverse />} />
        <Route path="/moon-coins" element={<MoonCoins />} />
        <Route path="/my-wallet" element={<MyWallet />} />
        <Route path="/my-history" element={<MyHistory />} />
        <Route path="/account" element={<Account />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/privacy" element={<Privacy />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}

export default App
