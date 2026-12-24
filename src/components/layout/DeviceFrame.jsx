import React from 'react'

/**
 * Responsive device container:
 * - Desktop (>= 1024px): Centered realistic mobile-device frame with internal scrolling only
 * - Tablet (768px - 1023px): Full-viewport adaptive layout without external frame
 * - Mobile (< 768px): 100% native-like viewport with safe area support
 */
export default function DeviceFrame({ children }) {
  return (
    <div className="h-dvh w-full lg:flex lg:items-center lg:justify-center lg:p-4 overflow-hidden">
      <div
        id="aci-device-frame"
        className="@container relative flex flex-col w-full h-full bg-white overflow-hidden lg:w-[392px] lg:h-[min(844px,calc(100vh-32px))] lg:rounded-[44px] lg:border-[7px] lg:border-[#0B1C30] lg:shadow-[0_30px_80px_rgba(4,12,28,0.65),0_0_0_1px_rgba(255,255,255,0.14)]"
      >
        {children}
      </div>
    </div>
  )
}
