import Navbar from "./navbar"
import { Link } from "@tanstack/react-router"
import { Button } from "@workspace/ui/components/button"
import { ShoppingBag } from "lucide-react"
import { ModeToggle } from "../provider/mode-toggle"

const navigationItems = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/categories", label: "Categories" },
]

export default function Header() {
  return (
    <header className="@container sticky top-0 z-40 w-full border-b border-dashed bg-background backdrop-blur supports-filter:bg-background/80">
      <div className="@container container mx-auto grid grid-cols-2 items-center px-4 py-7 @6xl:grid-cols-3">
        <Navbar items={navigationItems} />
        <div className="flex items-center justify-start @6xl:justify-center">
          <Link
            to="/"
            className="text-xl font-bold tracking-tight @6xl:text-4xl dark:text-white"
          >
            Shop
            <span className="text-4xl text-primary">.</span>
            Stack
          </Link>
        </div>

        <div className="flex items-center justify-end gap-2">
          <div className="hidden items-center gap-2 @6xl:flex">
            <Button
              variant="outline"
              size="icon-lg"
              type="button"
              aria-label="Open Cart"
              className="relative"
            >
              <ShoppingBag className="size-[1.2rem]" />
              {/* {totalItems} */}
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                {/* {totalItems} */}
                10
              </span>
            </Button>
            <ModeToggle/>
            {/* {user ? (
              <Button variant="outline" size="icon-lg" type="button">
                Log out
              </Button>
            ) : (
              <Button variant="outline" size="icon-lg" type="button">
                Login
              </Button>
            )} */}
              <Link to="/auth/sign-in">
            <Button variant="default" size="lg"  type="button"className="px-6 py-3 text-lg font-medium transition-all hover:bg-primary/90">
              Sign In
            </Button>
              </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
