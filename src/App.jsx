import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import Marketplace from "./pages/Marketplace";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Payment from "./pages/Payment";
import AddMedia from "./pages/AddMedia";
import TrendingPage from "./pages/TrendingPage";
import TopArtworksPage from "./pages/TopArtworksPage";
import ArtistsPage from "./pages/ArtistsPage";
import CollectionsPage from "./pages/CollectionsPage";
import CreateCollection from "./pages/CreateCollection";
import SharedPage from "./pages/SharedPage";
import Feed from "./pages/Feed";
import Subscription from "./pages/Subscription";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/trending" element={<TrendingPage />} />
<Route path="/collections" element={<CollectionsPage />} />

<Route path="/subscription" element={<Subscription />} />
 <Route path="/create-collection" element={<CreateCollection />} />
<Route path="/feed" element={<Feed />} />
        <Route path="/shared" element={<SharedPage />} />
        <Route path="/top-artworks" element={<TopArtworksPage />} />
        <Route
          path="
        /login"
          element={<Login />}
        />
        <Route path="/signup" element={<Signup />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/product" element={<Product />} />
        <Route path="/add-media" element={<AddMedia />} />
        <Route path="/artists" element={<ArtistsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
