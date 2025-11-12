// demo/App.tsx
import { useState } from "react";
// @ts-ignore
import { LoginForm, ForgetPassword, RegisterForm } from "../../dist/index.es.js";
import "./App.css";

/**
 * Demo App to showcase all functionality of Login, Register, and Forget Password forms.
 * This is ready for CodeCanyon demo.
 */
const App = () => {
  // State to control whether the Forget Password modal is open
  const [isForgetPasswordModalOpen, setForgetPasswordModalOpen] =
    useState(false);

  // State to control whether the Register form is open
  const [isRegisterFormOpen, setRegisterFormOpen] = useState(false);

  /**
   * Handles form submission for Login, Register, and Forget Password forms.
   * For demo purposes, it logs data to the console and shows an alert.
   */
  const handleFormSubmit = (formData: any) => {
    console.log("Form Submitted:", formData);
    alert("Form Submitted! Check console for data.");
  };

  /** Opens the Forget Password modal */
  const openForgetPasswordModal = () => setForgetPasswordModalOpen(true);

  /** Closes the Forget Password modal */
  const closeForgetPasswordModal = () => setForgetPasswordModalOpen(false);

  /** Toggles between Login form and Register form */
  const toggleRegisterForm = () => setRegisterFormOpen((prev) => !prev);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Show Login Form if neither Forget Password nor Register form is open */}
      {!isForgetPasswordModalOpen && !isRegisterFormOpen && (
        <LoginForm
          onSubmit={handleFormSubmit} // Called when login form is submitted
          onForgotPassword={openForgetPasswordModal} // Opens the Forget Password modal
          onRegisterClick={toggleRegisterForm} // Opens the Register form
          passwordMinLength={6} // Demo minimum password length
          socialOptions={{ google: true, facebook: true, apple: true }} // Social login demo
          onSocialLogin={(provider:string) => alert(`Login with ${provider}`)} // Social login demo
        />
      )}

      {/* Forget Password Modal */}
      <ForgetPassword
        isOpen={isForgetPasswordModalOpen} // Controls visibility
        onClose={closeForgetPasswordModal} // Closes modal
        onSubmit={handleFormSubmit} // Called when submitting email
        // formStyle={{ width: "00px" }} // Demo custom style
        // labelStyles={{marginBottom:"2rem"}}
      />

      {/* Register Form */}
      {isRegisterFormOpen && (
        <RegisterForm
          onSubmit={handleFormSubmit} // Called when registration form is submitted
          onLoginClick={toggleRegisterForm} // Goes back to Login form
          passwordMinLength={6} // Demo minimum password length
          socialOptions={{ google: true, facebook: true, twitter: true }} // Social login demo
          onSocialLogin={(provider:string) => alert(`Register with ${provider}`)}
          onOpenTerms={() => alert("Open Terms of Use")} // Terms click demo
          onOpenPrivacy={() => alert("Open Privacy Policy")} // Privacy click demo
          onAcceptTerms={(accepted:string) => console.log("Accepted Terms:", accepted)} // Checkbox demo
        />
      )}
    </div>
  );
};

export default App;
