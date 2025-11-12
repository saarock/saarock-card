# React Login & Registration Forms (Saarock-card)

## Description
Saarock-card is a fully functional and customizable **Login, Registration, and Forgot Password form library** built with React.js.  
It features a clean UI, modern design, and full TypeScript support, making it easy to integrate into any React project.

### This package includes:
- Login form with email/password validation
- Registration form with username, email, phone, and password
- Forgot password modal
- Optional social login buttons (Google, Facebook, Apple)
- Fully customizable via props, inline styles, and className

## Features
- Responsive and mobile-friendly design
- Easy integration in any React project
- TypeScript support for safer development
- Fully customizable buttons, inputs, and form layout
- Optional social login support
- Toggle between Login, Register, and Forgot Password modals

## Installation

### Using the `dist` folder
1. Download the zip file.
2. Copy the `dist/` folder into your project.
3. Import the components in your React project:

\`\`\`tsx
import { LoginForm, RegisterForm, ForgetPassword } from "./dist/index.es.js";
import "./dist/index.css";
\`\`\`

### Using source code
\`\`\`bash
npm install
npm run dev
\`\`\`

---

## Usage

### Example `App.tsx` for demo

\`\`\`tsx
import { useState } from "react";
import { LoginForm, RegisterForm, ForgetPassword } from "./dist/index.es.js";
import "./dist/index.css";

const App = () => {
  const [isForgetPasswordOpen, setForgetPasswordOpen] = useState(false);
  const [isRegisterOpen, setRegisterOpen] = useState(false);

  const handleFormSubmit = (data: any) => {
    console.log("Form Submitted:", data);
    alert("Form Submitted! Check console.");
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
      {!isForgetPasswordOpen && !isRegisterOpen && (
        <LoginForm
          onSubmit={handleFormSubmit}
          onForgotPassword={() => setForgetPasswordOpen(true)}
          onRegisterClick={() => setRegisterOpen(true)}
          passwordMinLength={6}
          socialOptions={{ google: true, facebook: true, apple: true }}
          onSocialLogin={(provider) => alert(`Login with ${provider}`)}
        />
      )}

      <ForgetPassword
        isOpen={isForgetPasswordOpen}
        onClose={() => setForgetPasswordOpen(false)}
        onSubmit={handleFormSubmit}
      />

      {isRegisterOpen && (
        <RegisterForm
          onSubmit={handleFormSubmit}
          onLoginClick={() => setRegisterOpen(false)}
          passwordMinLength={6}
          socialOptions={{ google: true, facebook: true, twitter: true }}
          onSocialLogin={(provider) => alert(`Register with ${provider}`)}
          onOpenTerms={() => alert("Open Terms of Use")}
          onOpenPrivacy={() => alert("Open Privacy Policy")}
          onAcceptTerms={(accepted) => console.log("Accepted Terms:", accepted)}
        />
      )}
    </div>
  );
};

export default App;
\`\`\`

---

## Props

### `LoginForm`
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `onSubmit` | `(data: any) => void` | ✅ | Called when login form is submitted |
| `onForgotPassword` | `() => void` | ❌ | Called when "Forgot Password" is clicked |
| `onRegisterClick` | `() => void` | ❌ | Called when "Register" link is clicked |
| `passwordMinLength` | `number` | ❌ | Minimum password length for validation |
| `socialOptions` | `{ google?: boolean, facebook?: boolean, apple?: boolean }` | ❌ | Enable social login buttons |
| `onSocialLogin` | `(provider: string) => void` | ❌ | Called when a social login button is clicked |

### `RegisterForm`
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `onSubmit` | `(data: any) => void` | ✅ | Called when registration form is submitted |
| `onLoginClick` | `() => void` | ❌ | Called when "Login" link is clicked |
| `passwordMinLength` | `number` | ❌ | Minimum password length for validation |
| `socialOptions` | `{ google?: boolean, facebook?: boolean, twitter?: boolean }` | ❌ | Enable social login buttons |
| `onSocialLogin` | `(provider: string) => void` | ❌ | Called when a social login button is clicked |
| `onOpenTerms` | `() => void` | ❌ | Called when Terms of Use is clicked |
| `onOpenPrivacy` | `() => void` | ❌ | Called when Privacy Policy is clicked |
| `onAcceptTerms` | `(accepted: boolean) => void` | ❌ | Called when terms checkbox is toggled |

### `ForgetPassword`
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `isOpen` | `boolean` | ✅ | Controls whether the modal is visible |
| `onClose` | `() => void` | ✅ | Called to close the modal |
| `onSubmit` | `(data: any) => void` | ✅ | Called when submitting email for password reset |

---

## Styling & Customization
- All components come with default CSS in `index.css`.
- You can override styles using:
  - `className` prop
  - `style` prop
  - Custom input/button components if needed

---

## Demo
- Copy the `demo/` folder to see a full working example.
- Run the demo with:

\`\`\`bash
npm install
npm run dev
\`\`\`

---

## Support
- Open an issue on GitHub for any bugs or feature requests.
- Works with React 18+ and TypeScript.

---

## License
- Licensed under MIT. You can sell this on CodeCanyon or use in personal/commercial projects.
