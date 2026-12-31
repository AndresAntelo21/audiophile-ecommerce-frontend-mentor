'use client';
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CartProvider, useCart } from '../cart/cart-context';
import { CartDialog } from '../cart/cart-dialog';
import { CategoryCards } from '../catalog/catalog-components';
import { styles } from '../style-classes';

function Navigation() {
  return <><a href="/">Home</a><a href="/headphones">Headphones</a><a href="/speakers">Speakers</a><a href="/earphones">Earphones</a></>;
}
function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const { count, setCartOpen } = useCart();
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && menuOpen) { setMenuOpen(false); menuButton.current?.focus(); }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);
  return <header className={styles.header}><div className={styles.nav}><button ref={menuButton} type="button" className={styles.menuButton} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(open => !open)}>&#9776;</button><a href="/" aria-label="Audiophile home"><img src="/assets/shared/desktop/logo.svg" alt="audiophile" /></a><nav className={styles.navigation} aria-label="Main navigation"><Navigation /></nav><div className={`${styles.mobileMenu} motion-safe:animate-[surface-enter_.22s_ease-out_both]`} id="mobile-menu" hidden={!menuOpen}><CategoryCards className={styles.mobileMenuGrid} /></div><button type="button" className={styles.cartButton} aria-label={`Open cart${count ? `, ${count} items` : ''}`} aria-haspopup="dialog" onClick={() => setCartOpen(true)}><img src="/assets/shared/desktop/icon-cart.svg" alt="" /><span className={styles.cartCount} aria-hidden="true">{count || ''}</span></button></div></header>;
}
function Footer() {
  return <footer className={styles.footer}><div className={`${styles.wrap} before:absolute before:-top-[75px] before:left-0 before:h-1 before:w-[101px] before:bg-[#d87d4a] before:content-[''] max-[600px]:before:left-1/2 max-[600px]:before:-translate-x-1/2`}><div className={styles.footerTop}><a href="/"><img src="/assets/shared/desktop/logo.svg" alt="audiophile" /></a><nav aria-label="Footer navigation"><Navigation /></nav></div><p>Audiophile is an all in one stop to fulfill your audio needs. We are a small team of music lovers and sound specialists who are devoted to helping you get the most out of personal audio. Come and visit our demo facility - we are open 7 days a week.</p><div className={styles.footerBottom}><span>Copyright 2021. All Rights Reserved</span><div className={styles.social}><a href="https://www.facebook.com/" aria-label="Facebook"><img src="/assets/shared/desktop/icon-facebook.svg" alt="" /></a><a href="https://twitter.com/" aria-label="Twitter"><img src="/assets/shared/desktop/icon-twitter.svg" alt="" /></a><a href="https://www.instagram.com/" aria-label="Instagram"><img src="/assets/shared/desktop/icon-instagram.svg" alt="" /></a></div></div></div></footer>;
}
export default function Storefront({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  return <CartProvider><a className={styles.skip} href="#main">Skip to content</a><Header /><motion.main id="main" initial={false} animate={reduceMotion ? undefined : { opacity: [0.96, 1], y: [5, 0] }} transition={{ duration: 0.4, ease: 'easeOut' }}>{children}</motion.main><Footer /><CartDialog /></CartProvider>;
}
