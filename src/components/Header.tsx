import logo from '../assets/logo.svg'
import { useCart } from '../contexts/cart/useCart';
import { useTheme } from '../contexts/theme/useTheme';

export function Header () {

    //* Acceder al contexto desde useTheme
    const { theme, toggleTheme} = useTheme();

    //*Acceder al contexto desde useCart
    // Extraer elementos del contexto:
    const {totalItems} = useCart();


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
                        {theme === "dark" ? "☀️" : "🌙"}

                    </button>
                </div>
            </div>
        </header>
    );
}

export default Header
