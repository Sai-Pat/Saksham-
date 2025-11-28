import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import AdminLogin from './pages/admin/Login'
import AdminVerify from './pages/admin/Verify'
import AdminDashboard from './pages/admin/Dashboard'
import OfficerLogin from './pages/officer/Login'
import OfficerVerify from './pages/officer/Verify'
import OfficerDashboard from './pages/officer/dashboard/Dashboard'
import DocumentVerification from './pages/officer/dashboard/DocumentVerification'
import FieldEnumerator from './pages/officer/dashboard/FieldEnumerator'
import BeneficiaryProfiling from './pages/officer/dashboard/BeneficiaryProfiling'
import PrivateRoute from './protected/PrivateRoute'

function App() {
    return (
        <Routes>
            {/* Landing Page with Role Selection */}
            <Route path="/" element={<Landing />} />

            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/verify" element={<AdminVerify />} />
            <Route element={<PrivateRoute />}>
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
            </Route>

            {/* Officer Routes */}
            <Route path="/officer/login" element={<OfficerLogin />} />
            <Route path="/officer/verify" element={<OfficerVerify />} />
            <Route element={<PrivateRoute />}>
                <Route path="/officer/dashboard" element={<OfficerDashboard />} />
                <Route path="/officer/document-verification" element={<DocumentVerification />} />
                <Route path="/officer/field-enumerator" element={<FieldEnumerator />} />
                <Route path="/officer/beneficiary-profiling" element={<BeneficiaryProfiling />} />
            </Route>
        </Routes>
    )
}

export default App
