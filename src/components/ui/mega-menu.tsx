"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export type MegaMenuItem = {
  id: number;
  label: string;
  subMenus?: {
    title: string;
    items: {
      label: string;
      description: string;
      icon: React.ElementType;
      href?: string;
    }[];
  }[];
  link?: string;
};

export interface MegaMenuProps extends React.HTMLAttributes<HTMLUListElement> {
  items: MegaMenuItem[];
  className?: string;
}

/* Light theme to match the CreAIve Labs redesign palette. */
const T = {
  text: "#0d1117",
  muted: "#444c56",
  subtle: "#d8dce2",
  pill: "#f0f2f5",
  red: "#cc2020",
};

const MegaMenu = React.forwardRef<HTMLUListElement, MegaMenuProps>(
  ({ items, className, ...props }, ref) => {
    const [openMenu, setOpenMenu] = React.useState<string | null>(null);
    const [isHover, setIsHover] = React.useState<number | null>(null);

    const triggerClass =
      "relative flex cursor-pointer items-center justify-center gap-1 py-2 px-4 text-[15px] font-bold transition-colors duration-300 group";

    const pill = (active: boolean) =>
      active && (
        <motion.div
          layoutId="hover-bg"
          className="absolute inset-0 -z-10 size-full"
          style={{ borderRadius: 99, background: T.pill }}
        />
      );

    return (
      <ul
        ref={ref}
        className={`relative isolate flex items-center space-x-0 ${className || ""}`}
        onKeyDown={(e) => e.key === "Escape" && setOpenMenu(null)}
        {...props}
      >
        {items.map((navItem) => {
          const active = isHover === navItem.id || openMenu === navItem.label;
          return (
            <li
              key={navItem.label}
              className="relative"
              onMouseEnter={() => {
                setOpenMenu(navItem.label);
                setIsHover(navItem.id);
              }}
              onMouseLeave={() => {
                setOpenMenu(null);
                setIsHover(null);
              }}
            >
              {navItem.subMenus ? (
                <button
                  type="button"
                  aria-expanded={openMenu === navItem.label}
                  className={triggerClass}
                  style={{ color: openMenu === navItem.label ? T.red : T.text }}
                  onClick={() =>
                    setOpenMenu((cur) => (cur === navItem.label ? null : navItem.label))
                  }
                >
                  <span>{navItem.label}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-300 ${
                      openMenu === navItem.label ? "rotate-180" : ""
                    }`}
                  />
                  {pill(active)}
                </button>
              ) : (
                <a href={navItem.link || "#"} className={triggerClass} style={{ color: T.text }}>
                  <span>{navItem.label}</span>
                  {pill(active)}
                </a>
              )}

              <AnimatePresence>
                {openMenu === navItem.label && navItem.subMenus && (
                  <div className="absolute left-0 top-full z-10 w-auto pt-2">
                    <motion.div
                      className="w-max border bg-white p-5 shadow-[0_18px_40px_rgba(13,17,23,.10)]"
                      style={{ borderRadius: 16, borderColor: T.subtle }}
                      layoutId="menu"
                    >
                      <div className="flex w-fit shrink-0 space-x-9 overflow-hidden">
                        {navItem.subMenus.map((sub) => (
                          <motion.div layout className="w-full" key={sub.title}>
                            <h3
                              className="mb-4 text-[11px] font-bold uppercase tracking-[1.3px]"
                              style={{ color: T.muted }}
                            >
                              {sub.title}
                            </h3>
                            <ul className="space-y-5">
                              {sub.items.map((item) => {
                                const Icon = item.icon;
                                return (
                                  <li key={item.label}>
                                    <a
                                      href={item.href || "#"}
                                      onClick={() => setOpenMenu(null)}
                                      className="group/item flex items-start space-x-3"
                                    >
                                      <div
                                        className="flex size-9 shrink-0 items-center justify-center rounded-md border border-[#d8dce2] text-[#0d1117] transition-colors duration-300 group-hover/item:border-[#cc2020] group-hover/item:bg-[#cc2020] group-hover/item:text-white"
                                      >
                                        <Icon className="h-5 w-5 flex-none" />
                                      </div>
                                      <div className="w-max leading-5">
                                        <p className="shrink-0 text-sm font-bold" style={{ color: T.text }}>
                                          {item.label}
                                        </p>
                                        <p
                                          className="shrink-0 text-xs text-[#444c56] transition-colors duration-300 group-hover/item:text-[#0d1117]"
                                        >
                                          {item.description}
                                        </p>
                                      </div>
                                    </a>
                                  </li>
                                );
                              })}
                            </ul>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    );
  }
);

MegaMenu.displayName = "MegaMenu";

export default MegaMenu;
