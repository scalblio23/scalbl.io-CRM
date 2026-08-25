"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BuildingIcon, ChatIcon, PhoneIcon, UserIcon } from "./icons";

const NAV_ITEMS = [
  { label: "Powerdialler", href: "/powerdialler", icon: PhoneIcon },
  { label: "Conversations", href: "/conversations", icon: ChatIcon },
  { label: "Contacts", href: "/contacts", icon: UserIcon },
  { label: "Clients", href: "/clients", icon: BuildingIcon },
] as const;

export function Sidebar() {
  const pathname = usePathname();

  return (
    <nav className="flex h-screen w-56 shrink-0 flex-col border-r border-gray-200 bg-white py-4">
      <div className="px-4 pb-6">
        <span className="text-lg font-semibold tracking-tight">scalbl.io</span>
      </div>

      <ul className="flex flex-col gap-1 px-2">
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);

          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-gray-900 text-white"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
