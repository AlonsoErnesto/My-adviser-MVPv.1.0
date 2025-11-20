import {
  CompassIcon,
  FeatherIcon,
  HouseIcon,
  PlusIcon,
  SearchIcon,
} from 'lucide-react';

import NotificationMenu from './navbar-components/notification-menu';
import TeamSwitcher from './navbar-components/team-switcher';
import UserMenu from './navbar-components/user-menu';
import { Button } from '@/components/ui/button';
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '@/components/origin-ui/ui/navigation-menu';
import { Popover, PopoverContent } from '@/components/origin-ui/ui/popover';
import ThemeToggleButton from '@/components/ui/theme-togle-button';
import UserButtonCmp from './navbar-components/user-button';
const teams = ['Ernesto Alonso.', 'Pro', 'Junon'];

// Navigation links array to be used in both desktop and mobile menus
const navigationLinks = [
  { href: '#', label: 'Dashboard', icon: HouseIcon },
  { href: '#', label: 'Explore', icon: CompassIcon },
  { href: '#', label: 'Write', icon: FeatherIcon },
  { href: '#', label: 'Search', icon: SearchIcon },
];

export default function Component({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <header className="mb-[clamp(2rem,3vw,8rem)] border-b px-4 md:px-6">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Left side */}
          <div className="flex flex-1 items-center gap-2">
            {/* Mobile menu trigger */}
            <Popover>
              <UserButtonCmp />
              <PopoverContent align="start" className="w-48 p-1 md:hidden">
                <NavigationMenu className="max-w-none *:w-full">
                  <NavigationMenuList className="flex-col items-start gap-0 md:gap-2">
                    {navigationLinks.map((link, index) => {
                      const Icon = link.icon;
                      return (
                        <NavigationMenuItem key={index} className="w-full">
                          <NavigationMenuLink
                            href={link.href}
                            className="flex-row items-center gap-2 py-1.5"
                          >
                            <Icon
                              size={16}
                              className="text-muted-foreground"
                              aria-hidden="true"
                            />
                            <span>{link.label}</span>
                          </NavigationMenuLink>
                        </NavigationMenuItem>
                      );
                    })}
                  </NavigationMenuList>
                </NavigationMenu>
              </PopoverContent>
            </Popover>
            <TeamSwitcher teams={teams} defaultTeam={teams[0]} />
          </div>
          {/* Middle area */}
          <NavigationMenu className="max-md:hidden">
            <NavigationMenuList className="gap-2">
              {navigationLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <NavigationMenuItem key={index}>
                    <NavigationMenuLink
                      href={link.href}
                      className="flex size-8 items-center justify-center p-1.5"
                      title={link.label}
                    >
                      <Icon aria-hidden="true" />
                      <span className="sr-only">{link.label}</span>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                );
              })}
            </NavigationMenuList>
          </NavigationMenu>
          {/* Right side */}
          <div className="flex flex-1 items-center justify-end gap-4">
            <Button
              size="sm"
              className="text-sm max-sm:aspect-square max-sm:p-0"
            >
              <PlusIcon
                className="opacity-60 sm:-ms-1"
                size={16}
                aria-hidden="true"
              />
              <span className="max-sm:sr-only">Post</span>
            </Button>
            <ThemeToggleButton variant="rectangle" start="top-down" />
            <NotificationMenu />
            <UserMenu />
          </div>
        </div>
      </header>
      {children}
    </div>
  );
}
