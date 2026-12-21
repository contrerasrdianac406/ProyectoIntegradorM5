import logo from '../assets/logo.svg'
import { useCart } from '../contexts/cart/useCart';

// Tomar valor desde sistema y aplicarlo:
const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
document.documentElement.classList.toggle("dark", isDark);
const toggleTheme = () => document.documentElement.classList.toggle("dark");

export function Header () {
    //*Acceder al contexto desde useCart
    // Extraer elementos del contexto:
    const {totalItems} = useCart()!;


    return (
        <header>
            <div>
                <div>
                    <img src={logo} alt="Commerce" />
                    <p>Mi tienda virtual</p>
                </div>
                <div>
                    <span>
                        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path d="M6.5 6H20.5L18.9 14.3A2 2 0 0 1 16.94 16H9.56A2 2 0 0 1 7.6 14.3L6.5 6Z" fill="currentColor" fillOpacity={0.16} stroke="currentColor" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
                            <path d="M2 3h3.2L6.5 6" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                            <circle cx="9.5" cy="19.5" r="1.4" stroke="currentColor" strokeWidth={2} />
                            <circle cx="17.5" cy="19.5" r="1.4" stroke="currentColor" strokeWidth={2} />
                        </svg>
                        {totalItems}
                    </span>
                    <button onClick={toggleTheme}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
                        </svg>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="4" />
                            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                        </svg>
                    </button>
                </div>
            </div>
        </header>
    );
}

export default Header
