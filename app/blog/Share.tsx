"use client";

import { useState } from "react";

import {
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPinterestP,
  FaTelegramPlane,
  FaRedditAlien,
  FaEnvelope,
  FaSms,
  FaLink,
  FaShareAlt,
  FaCheck
} from "react-icons/fa";

import { FaXTwitter, FaThreads } from "react-icons/fa6";

type ShareProps = {
  url: string;
  title: string;
  image?: string;
};

export default function Share({ url, title, image }: ShareProps) {
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState("");

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const shareText = encodeURIComponent(`${title}\n\n${url}`);

  const imageUrl = image ? encodeURIComponent(new URL(image, url).href) : "";

  const showMessage = (text: string) => {
    setMessage(text);

    window.setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  // Copy article link
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);

      setCopied(true);

      showMessage("Article link copied successfully!");

      window.setTimeout(() => {
        setCopied(false);
      }, 2500);

      return true;
    } catch {
      setMessage(`Copy this link manually: ${url}`);
      return false;
    }
  };

  // Instagram sharing
  const shareInstagram = async () => {
    const success = await copyLink();

    if (success) {
      showMessage("Link copied! Paste it in your Instagram message or story.");
    }
  };

  // Native device sharing
  const nativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: title,
          url
        });
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          await copyLink();
        }
      }
    } else {
      await copyLink();
    }
  };

  const platforms = [
    {
      name: "WhatsApp",
      icon: FaWhatsapp,
      color: "#25D366",
      href: `https://wa.me/?text=${shareText}`
    },
    {
      name: "Facebook",
      icon: FaFacebookF,
      color: "#1877F2",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`
    },

    {
      name: "Pinterest",
      icon: FaPinterestP,
      color: "#E60023",
      href: `https://www.pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedTitle}${
        imageUrl ? `&media=${imageUrl}` : ""
      }`
    },
    {
      name: "Reddit",
      icon: FaRedditAlien,
      color: "#FF4500",
      href: `https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`
    },
    {
      name: "Email",
      icon: FaEnvelope,
      color: "#EA4335",
      href: `mailto:?subject=${encodedTitle}&body=${shareText}`
    }
  ];

  const buttonStyle =
    "flex h-11 w-11 items-center justify-center rounded-full text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:shadow-lg active:scale-95";

  return (
    <section
      aria-label="Share this article"
      className="my-8 rounded-3xl border border-[#f1e3e0] bg-white p-5 shadow-sm sm:p-6"
    >
      {/* Heading */}
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fff6f4] text-[#f95b48]">
          <FaShareAlt size={17} />
        </div>

        <div>
          <h3 className="text-lg font-semibold text-[#1a1a1a]">
            Share this article
          </h3>

          <p className="text-xs text-[#7a7a7a]">
            Share these interior design ideas with others.
          </p>
        </div>
      </div>

      {/* Social media buttons */}
      <div className="flex flex-wrap items-center gap-3">
        {platforms.map((platform) => {
          const Icon = platform.icon;

          const isExternal = platform.href.startsWith("https://");

          return (
            <a
              key={platform.name}
              href={platform.href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              aria-label={`Share on ${platform.name}`}
              title={`Share on ${platform.name}`}
              style={{
                backgroundColor: platform.color
              }}
              className={buttonStyle}
            >
              <Icon size={20} />
            </a>
          );
        })}

        {/* Instagram */}
        <button
          type="button"
          onClick={shareInstagram}
          aria-label="Copy link for Instagram"
          title="Copy link for Instagram"
          className={`${buttonStyle} bg-[linear-gradient(135deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5)]`}
        >
          <FaInstagram size={21} />
        </button>

        {/* Copy link */}
        <button
          type="button"
          onClick={copyLink}
          aria-label="Copy article link"
          title="Copy link"
          className={`${buttonStyle} ${
            copied ? "bg-green-600" : "bg-[#64748b]"
          }`}
        >
          {copied ? <FaCheck size={18} /> : <FaLink size={18} />}
        </button>
      </div>

      {/* Success or error feedback */}
      <div aria-live="polite">
        {message && (
          <p className="mt-3 break-words text-center text-sm font-medium text-[#4b4b4b]">
            {message}
          </p>
        )}
      </div>

      {message.includes("Instagram") && (
        <a
          href="https://www.instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 block text-center text-sm font-semibold text-[#d62976] hover:underline"
        >
          Open Instagram →
        </a>
      )}
    </section>
  );
}
