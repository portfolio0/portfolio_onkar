'use client';

import React from 'react';

interface TechLogoProps {
  name: string;
  className?: string;
  size?: number;
}

export function TechLogo({ name, className = 'h-4 w-4', size = 16 }: TechLogoProps) {
  const normalized = name.toLowerCase().replace(/[^a-z0-9]/g, '');

  switch (true) {
    case normalized.includes('reactnative'):
      return (
        <svg
          viewBox="-11.5 -10.23174 23 20.46348"
          width={size}
          height={size}
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="0" cy="0" r="2.05" fill="#38BDF8" />
          <g stroke="#38BDF8" strokeWidth="1.2" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      );

    case normalized.includes('react'):
      return (
        <svg
          viewBox="-11.5 -10.23174 23 20.46348"
          width={size}
          height={size}
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
          <g stroke="#61DAFB" strokeWidth="1.2" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      );

    case normalized.includes('node'):
      return (
        <svg
          viewBox="0 0 256 289"
          width={size}
          height={size}
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M128 0L256 73.9V215.1L128 289L0 215.1V73.9L128 0Z"
            fill="#339933"
          />
          <path
            d="M128 16.5L241.7 82.2V206.8L128 272.5L14.3 206.8V82.2L128 16.5Z"
            fill="#215732"
          />
          <path
            d="M128 47.9L214.5 97.8V197.6L128 247.5L41.5 197.6V97.8L128 47.9Z"
            fill="#339933"
          />
          <path
            d="M128 72L193 109.5V184.5L128 222L63 184.5V109.5L128 72Z"
            fill="#689F63"
          />
        </svg>
      );

    case normalized.includes('express'):
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={className}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M4 8h16M4 12h12M4 16h16" stroke="#F6F3EC" />
          <circle cx="19" cy="12" r="2" fill="#E05A38" stroke="none" />
        </svg>
      );

    case normalized.includes('mongodb') || normalized.includes('mongo'):
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 1.5C12 1.5 6.5 7.5 6.5 13.5C6.5 18 10 21.5 12 22.5C14 21.5 17.5 18 17.5 13.5C17.5 7.5 12 1.5 12 1.5Z"
            fill="#47A248"
          />
          <path
            d="M12 22.5V1.5C12 1.5 17.5 7.5 17.5 13.5C17.5 18 14 21.5 12 22.5Z"
            fill="#499D4A"
          />
          <path
            d="M11.8 13.5V22C11.8 22 11.5 21.8 11.2 21.5C11.2 21.5 11.8 17.5 11.8 13.5Z"
            fill="#F6F3EC"
          />
        </svg>
      );

    case normalized.includes('php'):
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="1" y="5" width="22" height="14" rx="7" fill="#777BB4" />
          <path
            d="M5 9h3c1 0 1.5.5 1.5 1.5S9 12 8 12H6.5v2H5V9zm1.5 2H8c.3 0 .5-.2.5-.5s-.2-.5-.5-.5H6.5v1zM11 9h1.5v2H14v-2h1.5v5H14v-2h-1.5v2H11V9zm6.5 0h3c1 0 1.5.5 1.5 1.5s-.5 1.5-1.5 1.5H19v2h-1.5V9zm1.5 2h1.5c.3 0 .5-.2.5-.5s-.2-.5-.5-.5H19v1z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case normalized.includes('mysql') || normalized.includes('sql'):
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <ellipse cx="12" cy="6" rx="9" ry="3" fill="#00758F" />
          <path
            d="M3 6v6c0 1.66 4.03 3 9 3s9-1.34 9-3V6"
            stroke="#F29111"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M3 12v6c0 1.66 4.03 3 9 3s9-1.34 9-3v-6"
            stroke="#00758F"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      );

    case normalized.includes('javascript') || normalized === 'js' || normalized.includes('es6'):
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="24" height="24" rx="4" fill="#F7DF1E" />
          <path
            d="M6.5 17.5l2-1.2c.4.8.9 1.4 1.8 1.4.9 0 1.5-.4 1.5-1.2 0-.8-.6-1.1-1.6-1.5l-.6-.2c-1.6-.7-2.7-1.5-2.7-3.3 0-1.7 1.3-3 3.3-3 1.4 0 2.4.6 3.1 1.9l-1.9 1.2c-.3-.6-.7-.9-1.3-.9-.6 0-1 .4-1 .9 0 .6.4.9 1.3 1.3l.6.2c1.9.8 3 1.6 3 3.5 0 2-1.6 3.2-3.8 3.2-2.1 0-3.3-1.1-3.8-2.4zm10.5.2c-.5.8-1.2 1.3-2.3 1.3-1.5 0-2.5-.9-2.5-2.5V8.5h2.3v7.6c0 .5.3.8.7.8.4 0 .7-.2.9-.6l.9 1.4z"
            fill="#000000"
          />
        </svg>
      );

    case normalized.includes('typescript') || normalized === 'ts':
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="24" height="24" rx="4" fill="#3178C6" />
          <path
            d="M4.5 10h6v2h-2v7h-2v-7h-2v-2zm7.5 4.5h2c0 .8.6 1.4 1.5 1.4.8 0 1.3-.4 1.3-1 0-.6-.4-.9-1.5-1.3l-.6-.2c-1.5-.6-2.4-1.3-2.4-2.8 0-1.5 1.2-2.6 2.9-2.6 1.7 0 2.8 1 2.8 2.5h-2c0-.6-.4-1-1-1-.5 0-.9.3-.9.7 0 .5.4.8 1.3 1.1l.6.2c1.7.6 2.6 1.4 2.6 3 0 1.7-1.3 2.8-3.3 2.8-2 0-3.3-1.1-3.3-2.8z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case normalized.includes('tailwind'):
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.335 6.182 14.974 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.335 13.382 8.974 12 6.001 12z"
            fill="#38BDF8"
          />
        </svg>
      );

    case normalized.includes('html5') || normalized.includes('html'):
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M3 2l1.6 18.2L12 22.5l7.4-2.3L21 2H3z" fill="#E34F26" />
          <path d="M12 20.7l6-1.8 1.4-15.1H12v16.9z" fill="#EF652A" />
          <path
            d="M12 7.2H7.4l.3 3.5h4.3v3.4H8.2l.2 2.5 3.6 1v-2.3l-1.8-.5-.1-1.3h5.7l-.4 5.3-3.4.9-3.4-.9-.3-3.5h2.4v-1.1H7l-.5-6h11l-.3 3.5H12V7.2z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case normalized.includes('css3') || normalized.includes('css'):
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M3 2l1.6 18.2L12 22.5l7.4-2.3L21 2H3z" fill="#1572B6" />
          <path d="M12 20.7l6-1.8 1.4-15.1H12v16.9z" fill="#33A9DC" />
          <path
            d="M12 7.2h4.5l-.2 2.3h-4.3v2.3h4.1l-.4 5.2-3.7 1v-2.3l1.8-.5.1-1.8H9.6l-.2-2.3h4.7V7.2H7.3l-.3-3.4h10l-.2 2.3H12v1.1z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case normalized.includes('next'):
      return (
        <svg
          viewBox="0 0 180 180"
          width={size}
          height={size}
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="90" cy="90" r="90" fill="#141311" stroke="rgba(246,243,236,0.3)" strokeWidth="4" />
          <path
            d="M149.508 157.438L69.147 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.134 149.508 157.438Z"
            fill="#FFFFFF"
          />
          <rect x="115" y="54" width="12" height="72" fill="#FFFFFF" />
        </svg>
      );

    case normalized.includes('git') && !normalized.includes('github'):
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M22.5 10.9L13.1 1.5c-.7-.7-1.8-.7-2.5 0L8.8 3.3l3.2 3.2c.8-.3 1.7-.1 2.2.5.6.6.7 1.5.4 2.2l3.1 3.1c.8-.3 1.7-.1 2.2.5.8.8.8 2.1 0 2.9s-2.1.8-2.9 0c-.6-.6-.7-1.5-.4-2.2l-2.9-2.9v5.9c.3.2.5.6.5 1 0 .8-.7 1.5-1.5 1.5s-1.5-.7-1.5-1.5c0-.4.2-.8.5-1v-6c-.3-.2-.5-.6-.5-1 0-.6.3-1.1.8-1.3L8.8 6.5 1.5 13.8c-.7.7-.7 1.8 0 2.5l9.4 9.4c.7.7 1.8.7 2.5 0l9.1-9.1c.7-.9.7-2.1 0-2.8z"
            fill="#F05032"
          />
        </svg>
      );

    case normalized.includes('github'):
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={className}
          fill="#F6F3EC"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      );

    case normalized.includes('postman'):
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="12" cy="12" r="10" fill="#FF6C37" />
          <path
            d="M15.5 8.5L8 12.5l3.5 1.5 4-5.5z"
            fill="#FFFFFF"
          />
          <path
            d="M11.5 14l-1.5 3 2.5-2.2-1-.8z"
            fill="#FFE0D2"
          />
        </svg>
      );

    case normalized.includes('bootstrap'):
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="24" height="24" rx="5" fill="#7952B3" />
          <path
            d="M7.5 6.5h4.2c1.7 0 2.8.8 2.8 2.1 0 .9-.5 1.6-1.3 1.9 1.1.3 1.8 1.1 1.8 2.2 0 1.5-1.2 2.4-3.1 2.4H7.5V6.5zm2.1 3.4h1.9c.7 0 1.1-.3 1.1-.9s-.4-.9-1.1-.9H9.6v1.8zm0 3.5h2.1c.8 0 1.3-.4 1.3-1s-.5-1-1.3-1H9.6v2z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case normalized.includes('jwt') || normalized.includes('auth'):
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="6" cy="12" r="3" fill="#FB015B" />
          <circle cx="12" cy="12" r="3" fill="#00B9F1" />
          <circle cx="18" cy="12" r="3" fill="#D63AFF" />
        </svg>
      );

    case normalized.includes('vite'):
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M21.5 3.5L12.7 21a.8.8 0 01-1.4 0L2.5 3.5a.8.8 0 01.9-1.1l8.6 1.8 8.6-1.8a.8.8 0 01.9 1.1z"
            fill="#BD34FE"
          />
          <path
            d="M13.5 2.5L7 12h4l-1.5 6.5 6.5-9.5h-4l1.5-6.5z"
            fill="#FFD62E"
          />
        </svg>
      );

    case normalized.includes('rest') || normalized.includes('api'):
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={className}
          fill="none"
          stroke="#E05A38"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="2" y="3" width="20" height="7" rx="2" fill="#1C1B18" />
          <rect x="2" y="14" width="20" height="7" rx="2" fill="#1C1B18" />
          <line x1="6" y1="6.5" x2="6.01" y2="6.5" stroke="#E05A38" strokeWidth="2.5" />
          <line x1="6" y1="17.5" x2="6.01" y2="17.5" stroke="#E05A38" strokeWidth="2.5" />
        </svg>
      );

    case normalized.includes('mern'):
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="6" cy="6" r="3.5" fill="#47A248" />
          <circle cx="18" cy="6" r="3.5" fill="#339933" />
          <circle cx="6" cy="18" r="3.5" fill="#61DAFB" />
          <circle cx="18" cy="18" r="3.5" fill="#F7DF1E" />
          <path d="M6 9.5v5M9.5 6h5M18 9.5v5M9.5 18h5" stroke="rgba(246,243,236,0.4)" strokeWidth="1.5" />
        </svg>
      );

    default:
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className={className}
          fill="none"
          stroke="#E05A38"
          strokeWidth="2"
          xmlns="http://www.w3.org/2000/svg"
        >
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
  }
}
