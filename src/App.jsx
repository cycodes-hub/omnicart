import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import OmniLogin from "./pages/omniLogin.jsx";
import OmniSignup from "./pages/omniSignup.jsx";
import OmniHome from "./pages/omniHome.jsx";
import OmniProducts from "./pages/omniProducts.jsx";
import YourCart from "./pages/YourCart.jsx";
import PlaceOrder from "./pages/PlaceOrder.jsx";
import Confirmation from "./pages/Confirmation.jsx";
import StorePage from "./pages/StorePage.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import MyAccount from './pages/MyAccount.jsx';
import TrackOrder from './pages/TrackOrder.jsx';
import LiveTrackDetails from './pages/LiveTrackDetails.jsx';
import ViewOrders from './pages/ViewOrders.jsx';
import ChangeInfo from './pages/ChangeInfo.jsx';
import ChatPage from './pages/ChatPage.jsx';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<OmniLogin />} />
                <Route path="/signup" element={<OmniSignup />} />
                <Route path="/home" element={<OmniHome />} />
                <Route path="/products" element={<OmniProducts />} />
                <Route path="/cart" element={<YourCart />} />
                <Route path="/place-order" element={<PlaceOrder />} />
                <Route path="/confirmation" element={<Confirmation />} />
                <Route path="/store" element={<StorePage />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/my-account" element={<MyAccount />} />
                <Route path="/track-order/:orderId" element={<TrackOrder />} />
                <Route path="/live-track-details/:orderId" element={<LiveTrackDetails />} />
                <Route path="/view-orders" element={<ViewOrders />} />
                <Route path="/change-info" element={<ChangeInfo />} />
                <Route path="/chat/:orderId" element={<ChatPage />} />
            </Routes>
        </Router>
    );
}
 
export default App;