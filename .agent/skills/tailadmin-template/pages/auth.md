# Authentication Pages Reference

> Auth pages in TailAdmin.

---

## Overview

| Page | Route | Purpose |
|------|-------|---------|
| Sign In | `/signin` | User login |
| Sign Up | `/signup` | User registration |
| Reset Password | `/reset-password` | Password recovery |
| Two-Step Verification | `/two-step-verification` | 2FA code entry |

**Path:** `pages/AuthPages/`

---

## Sign In

**Path:** `pages/AuthPages/SignIn.tsx`

### Layout

```tsx
<div className="flex min-h-screen">
  {/* Left side - Form */}
  <div className="flex w-full flex-col justify-center px-6 py-12 lg:w-1/2 xl:px-20">
    <div className="mx-auto w-full max-w-md">
      {/* Logo */}
      <Link to="/">
        <img src="/images/logo/logo.svg" alt="Logo" />
      </Link>
      
      <h1 className="mt-8 text-2xl font-bold text-gray-800 dark:text-white">
        Sign in to your account
      </h1>
      
      <form className="mt-8 space-y-6">
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="Enter your email"
          />
        </div>
        
        <div>
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            placeholder="Enter your password"
          />
        </div>
        
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2">
            <Checkbox id="remember" />
            <span className="text-sm text-gray-600">Remember me</span>
          </label>
          <Link to="/reset-password" className="text-sm text-brand-500">
            Forgot password?
          </Link>
        </div>
        
        <Button type="submit" className="w-full">
          Sign In
        </Button>
      </form>
      
      {/* Social login */}
      <div className="mt-6">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200 dark:border-gray-800" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-white px-4 text-gray-500 dark:bg-gray-900">
              Or continue with
            </span>
          </div>
        </div>
        
        <div className="mt-6 grid grid-cols-2 gap-4">
          <Button variant="outline">
            <GoogleIcon /> Google
          </Button>
          <Button variant="outline">
            <AppleIcon /> Apple
          </Button>
        </div>
      </div>
      
      {/* Sign up link */}
      <p className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
        Don't have an account?{" "}
        <Link to="/signup" className="font-medium text-brand-500">
          Sign up
        </Link>
      </p>
    </div>
  </div>
  
  {/* Right side - Image/Branding */}
  <div className="hidden lg:block lg:w-1/2">
    <div className="relative h-full bg-brand-500">
      <GridShape className="absolute inset-0 opacity-30" />
      <div className="relative flex h-full flex-col items-center justify-center p-12 text-white">
        <h2 className="text-3xl font-bold">Welcome Back!</h2>
        <p className="mt-4 text-center text-lg opacity-80">
          Sign in to access your dashboard
        </p>
      </div>
    </div>
  </div>
</div>
```

---

## Sign Up

**Path:** `pages/AuthPages/SignUp.tsx`

### Form Fields

```tsx
<form className="mt-8 space-y-6">
  <div className="grid grid-cols-2 gap-4">
    <div>
      <Label htmlFor="firstName">First Name</Label>
      <Input id="firstName" placeholder="John" />
    </div>
    <div>
      <Label htmlFor="lastName">Last Name</Label>
      <Input id="lastName" placeholder="Doe" />
    </div>
  </div>
  
  <div>
    <Label htmlFor="email">Email</Label>
    <Input id="email" type="email" placeholder="john@example.com" />
  </div>
  
  <div>
    <Label htmlFor="password">Password</Label>
    <Input id="password" type="password" placeholder="Create a password" />
    <p className="mt-1 text-xs text-gray-500">
      Must be at least 8 characters
    </p>
  </div>
  
  <div>
    <Label htmlFor="confirmPassword">Confirm Password</Label>
    <Input id="confirmPassword" type="password" placeholder="Confirm password" />
  </div>
  
  <label className="flex items-start gap-2">
    <Checkbox id="terms" className="mt-1" />
    <span className="text-sm text-gray-600">
      I agree to the{" "}
      <Link to="/terms" className="text-brand-500">Terms of Service</Link>
      {" "}and{" "}
      <Link to="/privacy" className="text-brand-500">Privacy Policy</Link>
    </span>
  </label>
  
  <Button type="submit" className="w-full">
    Create Account
  </Button>
</form>
```

---

## Reset Password

**Path:** `pages/AuthPages/ResetPassword.tsx`

### Step 1: Enter Email

```tsx
<div className="mx-auto w-full max-w-md text-center">
  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-50">
    <MailIcon className="h-8 w-8 text-brand-500" />
  </div>
  
  <h1 className="mt-6 text-2xl font-bold">Reset your password</h1>
  <p className="mt-2 text-gray-500">
    Enter your email and we'll send you a reset link
  </p>
  
  <form className="mt-8">
    <Input
      type="email"
      placeholder="Enter your email"
      className="text-center"
    />
    <Button type="submit" className="mt-4 w-full">
      Send Reset Link
    </Button>
  </form>
  
  <Link to="/signin" className="mt-6 inline-flex items-center gap-2 text-gray-500">
    <ArrowLeftIcon /> Back to sign in
  </Link>
</div>
```

### Step 2: Check Email (Success state)

```tsx
<div className="text-center">
  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success-50">
    <CheckIcon className="h-8 w-8 text-success-500" />
  </div>
  
  <h1 className="mt-6 text-2xl font-bold">Check your email</h1>
  <p className="mt-2 text-gray-500">
    We've sent a reset link to {email}
  </p>
  
  <Button onClick={() => window.open("mailto:")} className="mt-6 w-full">
    Open Email App
  </Button>
  
  <p className="mt-4 text-sm text-gray-500">
    Didn't receive the email?{" "}
    <button onClick={resendEmail} className="text-brand-500">
      Click to resend
    </button>
  </p>
</div>
```

---

## Two-Step Verification

**Path:** `pages/AuthPages/TwoStepVerification.tsx`

### OTP Input

```tsx
<div className="mx-auto w-full max-w-md text-center">
  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-50">
    <LockIcon className="h-8 w-8 text-brand-500" />
  </div>
  
  <h1 className="mt-6 text-2xl font-bold">Two-Step Verification</h1>
  <p className="mt-2 text-gray-500">
    Enter the 6-digit code sent to your phone
  </p>
  
  <form className="mt-8">
    {/* 6-digit OTP input */}
    <div className="flex justify-center gap-3">
      {[0, 1, 2, 3, 4, 5].map((index) => (
        <input
          key={index}
          type="text"
          maxLength={1}
          className="h-14 w-12 rounded-lg border border-gray-300 text-center text-xl 
                     focus:border-brand-500 focus:ring-brand-500"
          ref={(el) => (inputRefs.current[index] = el)}
          onChange={(e) => handleOtpChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
        />
      ))}
    </div>
    
    <Button type="submit" className="mt-6 w-full">
      Verify
    </Button>
  </form>
  
  <p className="mt-6 text-sm text-gray-500">
    Didn't receive code?{" "}
    <button onClick={resendCode} className="text-brand-500">
      Resend
    </button>
  </p>
</div>
```

---

## Auth Layout Styles

### Full Page (No Dashboard Layout)

Auth pages render without the dashboard layout:

```tsx
// App.tsx
<Routes>
  {/* These render without AppLayout */}
  <Route path="/signin" element={<SignIn />} />
  <Route path="/signup" element={<SignUp />} />
  <Route path="/reset-password" element={<ResetPassword />} />
  <Route path="/two-step-verification" element={<TwoStepVerification />} />
</Routes>
```

### Common Auth Container

```tsx
<div className="min-h-screen bg-gray-50 dark:bg-gray-900">
  <div className="flex min-h-screen flex-col items-center justify-center px-6 py-12">
    <div className="w-full max-w-md">
      {/* Auth form content */}
    </div>
  </div>
</div>
```

### Split Layout (Form + Branding)

```tsx
<div className="flex min-h-screen">
  {/* Form side */}
  <div className="flex w-full flex-col justify-center lg:w-1/2">
    {/* Form */}
  </div>
  
  {/* Branding side */}
  <div className="hidden lg:block lg:w-1/2">
    <div className="h-full bg-brand-500">
      {/* Branding content */}
    </div>
  </div>
</div>
```

---

## Password Visibility Toggle

```tsx
const [showPassword, setShowPassword] = useState(false);

<div className="relative">
  <Input
    type={showPassword ? "text" : "password"}
    placeholder="Password"
  />
  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
  >
    {showPassword ? <EyeCloseIcon /> : <EyeIcon />}
  </button>
</div>
```

---

## Form Validation Pattern

```tsx
const [errors, setErrors] = useState({});

const validate = () => {
  const newErrors = {};
  
  if (!email) {
    newErrors.email = "Email is required";
  } else if (!/\S+@\S+\.\S+/.test(email)) {
    newErrors.email = "Invalid email format";
  }
  
  if (!password) {
    newErrors.password = "Password is required";
  } else if (password.length < 8) {
    newErrors.password = "Password must be at least 8 characters";
  }
  
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

<Input
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  error={!!errors.email}
  hint={errors.email}
/>
```
