import { 
  MagnifyingGlassIcon, 
  HeartIcon, 
  ShoppingBagIcon, 
  UserIcon 
} from "@heroicons/react/24/outline";
import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <h1 className="logo">ShopEase</h1>

      <div className="icons-container">
        <MagnifyingGlassIcon className="icon" />
        <HeartIcon className="icon" />
        <ShoppingBagIcon className="icon" />
        <UserIcon className="icon" />
      </div>
    </header>
  );
}