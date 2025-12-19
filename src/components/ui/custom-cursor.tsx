"use client"
import React, { useEffect, useState } from "react"

export function CustomCursor() {
    const [position, setPosition] = useState({ x: 0, y: 0 })
    const [isHoveringKeyElement, setIsHoveringKeyElement] = useState(false)

    useEffect(() => {
        const updateCursor = (e: MouseEvent) => {
            setPosition({ x: e.clientX, y: e.clientY })
        }

        const handleMouseOver = (e: MouseEvent) => {
            // Check if hovering over a clickable element or specific interactive elements
            const target = e.target as HTMLElement
            const isClickable =
                target.tagName === 'BUTTON' ||
                target.tagName === 'A' ||
                target.closest('button') ||
                target.closest('a') ||
                target.style.cursor === 'pointer'

            setIsHoveringKeyElement(!!isClickable)
        }

        window.addEventListener("mousemove", updateCursor)
        window.addEventListener("mouseover", handleMouseOver)

        return () => {
            window.removeEventListener("mousemove", updateCursor)
            window.removeEventListener("mouseover", handleMouseOver)
        }
    }, [])

    return (
        <div
            className="fixed pointer-events-none z-[9999] rounded-full bg-black will-change-transform"
            style={{
                left: position.x,
                top: position.y,
                width: isHoveringKeyElement ? "24px" : "16px",
                height: isHoveringKeyElement ? "24px" : "16px",
                transform: "translate(-50%, -50%)",
                transition: "width 0.2s, height 0.2s",
            }}
        />
    )
}
