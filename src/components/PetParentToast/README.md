# Pet Parent Custom Toast System

## Overview
A custom toast notification system specifically designed for Pet Parent registration that appears above modals with beautiful animations and pet-themed styling.

## Features
- 🐾 **Pet-themed Design**: Custom styling with pet emojis and PetJio branding colors
- 🎨 **Multiple Toast Types**: Success, Error, Info, and Celebration toasts
- 📱 **Responsive**: Works perfectly on mobile and desktop
- ⚡ **High Z-Index**: Appears above modals (z-index: 10001)
- 🎭 **Smooth Animations**: Slide-in and slide-out effects
- 🎯 **Positioned**: Fixed positioning at top-center of viewport

## Components

### PetParentToast Component
Located: `src/components/PetParentToast/PetParentToast.jsx`

```jsx
<PetParentToast
    isVisible={toast.isVisible}
    message={toast.message}
    type={toast.type}
    onClose={hideToast}
/>
```

### usePetParentToast Hook
Located: `src/hooks/usePetParentToast.js`

```jsx
const petParentToast = usePetParentToast();

// Show different types of toasts
petParentToast.showSuccessToast('Registration successful! 🎉');
petParentToast.showCelebrationToast('Welcome to the PetJio family! 🐾✨');
petParentToast.showErrorToast('Something went wrong. Please try again.');
petParentToast.showAddressAutoFillToast('Address auto-filled successfully! 📍');
```

## Toast Types

### 1. Success Toast
- **Color**: Green gradient (#10b981 → #059669)
- **Icon**: 🎉
- **Use Case**: General success messages

### 2. Error Toast
- **Color**: Red gradient (#ef4444 → #dc2626)
- **Icon**: ❌
- **Use Case**: Error messages and validation failures

### 3. Info Toast
- **Color**: Blue gradient (#58b9d0 → #3b82f6)
- **Icon**: ℹ️
- **Use Case**: Informational messages like address auto-fill

### 4. Celebration Toast
- **Color**: Rainbow gradient (#ff59d8 → #58b9d0 → #10b981)
- **Icon**: 🐾
- **Use Case**: Registration success and welcome messages
- **Duration**: 6 seconds (longer than others)

## Implementation

### In Pet Parent Registration Modal
The toast is automatically integrated into the Pet Parent registration process:

1. **Address Auto-fill**: Shows info toast when pincode auto-fills address
2. **Registration Success**: Shows celebration toast with welcome message
3. **Error Handling**: Shows error toast for any registration failures

### Positioning
- **Fixed Position**: `top: 20px, left: 50%, transform: translateX(-50%)`
- **Z-Index**: `10001` (above modals)
- **Responsive**: Adjusts size on mobile devices

## Styling
- **CSS File**: `src/components/PetParentToast/PetParentToast.css`
- **Animations**: Smooth slide-in/slide-out effects
- **Backdrop Filter**: Blur effect for modern glass-morphism look
- **Border**: Semi-transparent white border for elegance

## Auto-Hide Behavior
- **Default Duration**: 5 seconds
- **Celebration Duration**: 6 seconds
- **Manual Close**: Click anywhere on toast or close button
- **No Auto-hide**: For error messages (user must manually close)

## Integration with Pet Parent Registration
The toast system is fully integrated with the Pet Parent registration flow in `ResgisterModal.jsx`:

- ✅ Pincode auto-fill notifications
- ✅ Registration success celebration
- ✅ Error handling and display
- ✅ Network error notifications

This creates a delightful and engaging user experience specifically tailored for pet parents joining the PetJio platform! 🚀🐾