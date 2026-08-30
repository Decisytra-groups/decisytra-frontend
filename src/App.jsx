import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LoginPage from './loginpage'
import SignUpPage from './signuppage'
import OTPPage from './otppage'
import ForgotPasswordPage from './forgotpasswordpage'
import ResetPasswordPage from './resetpasswordpage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/otp" element={<OTPPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App