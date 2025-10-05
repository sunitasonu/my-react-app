import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";
import Layout from "./components/Layout";
import Index from "./pages/Index";
import FinancialDashboard from "./pages/FinancialDashboard";
// import InvoiceList from "./pages/InvoiceList";
// import CreateInvoice from "./pages/CreateInvoice";
// import ViewInvoice from "./pages/ViewInvoice";
// import EditInvoice from "./pages/EditInvoice";
// import CustomerList from "./pages/CustomerList";
// import CreateCustomer from "./pages/CreateCustomer";
// import ViewCustomer from "./pages/ViewCustomer";
// import EditCustomer from "./pages/EditCustomer";
// import CustomerDirectory from "./pages/CustomerDirectory";
// import VegetableMaster from "./pages/VegetableMaster";
// import FarmerMaster from "./pages/FarmerMaster";
// import ProductCatalog from "./pages/ProductCatalog";
// import TaxRates from "./pages/TaxRates";
// import PaymentRecording from "./pages/PaymentRecording";
import UserManagement from "./pages/UserManagement";
// import SystemSettings from "./pages/SystemSettings";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import LoginMinimal from "./pages/LoginMinimal";
import LoginCorporate from "./pages/LoginCorporate";
import LoginCreative from "./pages/LoginCreative";
import ForgotPassword from "./pages/ForgotPassword";
import NotFound from "./pages/NotFound";
import PostList from "./pages/PostList";
import PostCreate from "./pages/PostCreate";
// import AavakCreateAlt from "./pages/AavakCreateAlt";
// import ViewAavak from "./pages/AavakView";
import PostEdit from "./pages/PostEdit";

// import PrintAavak from "./pages/AavakPrint";
// import AavakPayment from "./pages/AavakPayment";
// import AavakPaymentHistory from "./pages/AavakPaymentHistory";

function App() {
  return (
    <Router>
      <SidebarProvider>
        <div className="min-h-screen flex w-full">
          <Routes>
            {/* Authentication Routes */}
            <Route path="/" element={<Login />} />
            <Route path="/login/minimal" element={<LoginMinimal />} />
            <Route path="/login/corporate" element={<LoginCorporate />} />
            <Route path="/login/creative" element={<LoginCreative />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />

            {/* Main Application Routes */}
            <Route
              path="/*"
              element={
                <Layout>
                  <Routes>
                    <Route path="/" element={<Index />} />
                    <Route path="/dashboard" element={<FinancialDashboard />} />


                    {/* Aavak Routes */}
                    <Route path="/post" element={<PostList />} />
                    
                    <Route path="/post/create" element={<PostCreate />} />
               
                    {/* <Route path="/aavak/:id" element={<ViewAavak />} /> */}
                    <Route path="/post/:id/edit" element={<PostEdit />} />
                 
                    {/* Admin Routes */}
                    <Route path="/users" element={<UserManagement />} />
             
                    <Route path="/profile" element={<Profile />} />

                    {/* Catch all route */}
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Layout>
              }
            />
          </Routes>
        </div>
      </SidebarProvider>
    </Router>
  );
}

export default App;











