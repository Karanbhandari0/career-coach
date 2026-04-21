"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { UserButton, useUser } from "@clerk/nextjs";
import {
  ChevronDown,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Stars,
  PenBox,
} from "lucide-react";
import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

const Header = () => {
  const { isSignedIn, isLoaded } = useUser();

  if (!isLoaded) return null; // ✅ prevents flicker

  return (
    <header className="fixed top-0 w-full border-b bg-background/80 backdrop-blur-md z-50 supports-[backdrop-filter]:bg-background/60">
      <nav className="w-full px-6 h-16 flex items-center justify-between">

        <Link href="/">
          <Image
            src="/logo.png"
            alt="Career-Coach logo"
            width={200}
            height={60}
            className="h-12 py-1 w-auto object-contain"
          />
        </Link>

        <div className="flex items-center gap-3">

          {isSignedIn && (
            <Link href="/dashboard">
              <Button variant="outline">
                <LayoutDashboard className="h-4 w-4 mr-2" />
                <span className="hidden md:block">Industry Insights</span>
              </Button>
            </Link>
          )}

          {isSignedIn && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button>
                  <Stars className="h-4 w-4 mr-2" />
                  <span className="hidden md:block">Growth Tools</span>
                  <ChevronDown className="h-4 w-4 ml-2" />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent>
                <DropdownMenuGroup>

                  <DropdownMenuItem>
                    <Link href="/resume" className="flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      <span>Build Resume</span>
                    </Link>
                  </DropdownMenuItem>

                  <DropdownMenuItem>
                    <Link href="/ai-cover-letter" className="flex items-center gap-2">
                      <PenBox className="h-4 w-4" />
                      <span>AI Cover Letter</span>
                    </Link>
                  </DropdownMenuItem>

                  <DropdownMenuItem>
                    <Link href="/interview" className="flex items-center gap-2">
                      <GraduationCap className="h-4 w-4" />
                      <span>Interview Prep</span>
                    </Link>
                  </DropdownMenuItem>

                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {!isSignedIn && (
            <Link href="/sign-in">
              <Button variant="outline">Sign In</Button>
            </Link>
          )}

          {isSignedIn && (
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-10 h-10",
                  userButtonPopoverCard: "shadow-xl bg-white text-black",
                  userPreviewMainIdentifier: "font-semibold",
                },
              }}
              afterSignOutUrl="/"
            />
          )}

        </div>
      </nav>
    </header>
  );
};

export default Header;