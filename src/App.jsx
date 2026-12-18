import { useEffect, useRef, useState } from "react"
import Lenis from "lenis"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowDownIcon, ArrowRightIcon } from "@radix-ui/react-icons"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

gsap.registerPlugin(ScrollTrigger)

const img = (name) => `/img/${encodeURIComponent(name)}`

const NAV = [
  { id: "rumah", no: "01", label: "Rumah" },
  { id: "konsep", no: "02", label: "Konsep" },
  { id: "karya", no: "03", label: "Karya" },
  { id: "galeri", no: "04", label: "Galeri" },
  { id: "contact", no: "05", label: "Kontak" },
]

const PRINCIPLES = [
  ["Isi dulu", "Tata letak lahir dari naskah, bukan dari template."],
  ["Satu aksen", "Warna berani dipakai hemat supaya tetap punya arti."],
  ["Gerak senyap", "Animasi hanya di transform dan opacity, tanpa drama."],
]

const CARDS = [
  {
    no: "A",
    title: "Berpijak pada cetak",
    body: "Kami meminjam disiplin majalah: grid ketat, hierarki tegas, dan ruang kosong yang berani. Hasilnya terasa akrab tanpa terasa usang.",
    meta: "Editorial · Grid · Tipografi",
  },
  {
    no: "B",
    title: "Sistem sebelum halaman",
    body: "Token warna, skala huruf, dan komponen disusun sebagai satu bahasa. Halaman baru lahir cepat karena aturannya sudah jelas.",
    meta: "Design token · Komponen · Dokumentasi",
  },
  {
    no: "C",
    title: "Gerak yang menghormati pembaca",
    body: "Parallax, pinning, dan skew hanya dipakai kalau membantu orientasi. Semua tunduk pada prefers-reduced-motion.",
    meta: "GSAP · ScrollTrigger · Lenis",
  },
]

const FEATURES = [
  {
    no: "01",
    tag: "Riset",
    title: "Riset & Arah",
    body: "Kami mulai dengan membaca: audiens, pesaing, dan isi yang sudah ada. Keluarannya satu arah yang disepakati sebelum satu piksel pun digambar.",
    items: ["Wawancara", "Peta konten", "Moodboard"],
    image: "foto 3.jpg",
    aspect: "aspect-square",
    alt: "Poster tipografi brutalist hitam merah bertuliskan Poster everyday / Exploring type",
  },
  {
    no: "02",
    tag: "Desain",
    title: "Desain Editorial",
    body: "Tipografi besar, grid yang bisa dibaca, dan warna aksen tunggal. Setiap halaman dirancang sebagai halaman majalah yang hidup.",
    items: ["Tipografi", "Grid", "Ilustrasi"],
    image: "foto 1.jpg",
    aspect: "aspect-[4/3]",
    alt: "Spread editorial monokrom kontras tinggi bertajuk HIGH-RISE HIGH-FALL",
  },
  {
    no: "03",
    tag: "Rekayasa",
    title: "Rekayasa Frontend",
    body: "Tailwind v4 dengan token di @theme, komponen yang bisa dirawat, dan animasi yang diuji di perangkat nyata.",
    items: ["React", "Tailwind v4", "GSAP"],
    image: "foto 2.jpg",
    aspect: "aspect-[4/3]",
    alt: "Tata letak web tipografi Swiss dengan judul DESIGN IS THE SILENT AMBASSADOR",
  },
  {
    no: "04",
    tag: "Skala",
    title: "Sistem & Skala",
    body: "Satu pustaka token dan komponen untuk semua produk. Tim Anda bisa menambah halaman tanpa kehilangan karakter.",
    items: ["Design system", "Dokumentasi", "QA visual"],
    image: "foto 4.jpg",
    aspect: "aspect-[4/3]",
    alt: "Tangkapan layar dasbor antarmuka produk gelap transparan",
  },
]

const WORKS = [
  {
    no: "01",
    title: "Katalog Seni Rupa",
    kind: "Situs editorial",
    note: "Grid cetak, kertas hangat, arsip 300 karya.",
    image: "foto 6.jpg",
    alt: "Spread buku tipografi Swiss minimalis bertuliskan deshalb.",
  },
  {
    no: "02",
    title: "Studio Riset Iklim",
    kind: "Data storytelling",
    note: "Grafik padat dengan narasi bergulir.",
    image: "foto 3.jpg",
    alt: "Poster tipografi brutalist hitam merah bertuliskan Poster everyday / Exploring type",
  },
  {
    no: "03",
    title: "Rumah Penerbitan",
    kind: "Identitas digital",
    note: "Serif tebal dan ritme vertikal yang tenang.",
    image: "foto 1.jpg",
    alt: "Spread editorial monokrom kontras tinggi bertajuk HIGH-RISE HIGH-FALL",
  },
  {
    no: "04",
    title: "Aplikasi Catatan",
    kind: "Produk web",
    note: "Sistem komponen untuk tim kecil yang cepat.",
    image: "foto 4.jpg",
    alt: "Tangkapan layar dasbor antarmuka produk gelap transparan",
  },
]

function WorkArt({ image, alt }) {
  return (
    <div className="card-media absolute inset-0">
      <img
        src={img(image)}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/25"
      />
    </div>
  )
}

export default function App() {
  const rootRef = useRef(null)
  const galleryRef = useRef(null)
  const trackRef = useRef(null)
  const labels = useRef([])
  const lenisRef = useRef(null)
  const menuBtnRef = useRef(null)
  const closeBtnRef = useRef(null)
  const menuRef = useRef(null)
  const menuTlRef = useRef(null)
  const menuCloseRef = useRef(null)
  const dotRailRef = useRef(null)
  const copyBtnRef = useRef(null)
  const copyTimer = useRef(null)
  const [copied, setCopied] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => () => clearTimeout(copyTimer.current), [])

  const copyEmail = async () => {
    const email = "halo@ruangreka.studio"
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      const ta = document.createElement("textarea")
      ta.value = email
      ta.style.position = "fixed"
      ta.style.opacity = "0"
      document.body.appendChild(ta)
      ta.select()
      document.execCommand("copy")
      ta.remove()
    }
    setCopied(true)
    if (
      copyBtnRef.current &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      gsap.fromTo(
        copyBtnRef.current,
        { scale: 0.94 },
        { scale: 1, duration: 0.35, ease: "back.out(2.4)", clearProps: "scale" }
      )
    }
    clearTimeout(copyTimer.current)
    copyTimer.current = setTimeout(() => setCopied(false), 1800)
  }

  useEffect(() => {
    const root = rootRef.current
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let lenis = null
    const cleanups = []

    const paint = (progress) => {
      const p = Math.min(1, Math.max(0, progress))
      const text = String(Math.round(p * 100)).padStart(2, "0") + "%"
      labels.current.forEach((el) => {
        if (el) el.textContent = text
      })
    }

    if (!reduce) {
      lenis = new Lenis({ duration: 1.1 })
      lenisRef.current = lenis
      window.lenis = lenis
      lenis.on("scroll", ScrollTrigger.update)
      const tick = (time) => lenis.raf(time * 1000)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
      cleanups.push(() => {
        gsap.ticker.remove(tick)
        lenis.destroy()
        lenisRef.current = null
        delete window.lenis
      })
    }

    const progressTrigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => paint(self.progress),
      onRefresh: (self) => paint(self.progress),
    })
    paint(0)

    // Overlay menu timeline (opacity + staggered vertical items)
    const menu = menuRef.current
    if (!reduce && menu) {
      const tl = gsap.timeline({ paused: true })
      tl.fromTo(
        menu,
        { opacity: 0 },
        { opacity: 1, duration: 0.22, ease: "power1.out", immediateRender: true }
      ).fromTo(
        menu.querySelectorAll("[data-menu-item]"),
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: "power3.out",
          immediateRender: true,
        },
        0.04
      )
      menuTlRef.current = tl
      cleanups.push(() => {
        tl.kill()
        menuCloseRef.current?.kill()
        menuTlRef.current = null
      })
    }

    // Active link detection for overlay nav
    const navLinks = [...root.querySelectorAll("[data-nav-link], [data-dot-link]")]
    const setActive = (id) => {
      navLinks.forEach((a) => {
        const on = (a.dataset.navLink ?? a.dataset.dotLink) === id
        if (on) {
          a.dataset.active = "true"
          a.setAttribute("aria-current", "location")
        } else {
          delete a.dataset.active
          a.removeAttribute("aria-current")
        }
      })
    }
    setActive("rumah")

    if (!reduce) {
      // Magnetic pullback on primary CTAs (pointer devices only)
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        gsap.utils.toArray("[data-magnetic]").forEach((el) => {
          const qx = gsap.quickTo(el, "x", { duration: 0.2, ease: "power3" })
          const qy = gsap.quickTo(el, "y", { duration: 0.2, ease: "power3" })
          const move = (e) => {
            const r = el.getBoundingClientRect()
            const dx = (e.clientX - (r.left + r.width / 2)) * 0.22
            const dy = (e.clientY - (r.top + r.height / 2)) * 0.3
            qx(gsap.utils.clamp(-8, 8, dx))
            qy(gsap.utils.clamp(-8, 8, dy))
          }
          const leave = () => {
            qx(0)
            qy(0)
          }
          el.addEventListener("pointermove", move)
          el.addEventListener("pointerleave", leave)
          cleanups.push(() => {
            el.removeEventListener("pointermove", move)
            el.removeEventListener("pointerleave", leave)
          })
        })
      }
    }

    // Dot indicator kontras saat #contact (ink) memenuhi layar — termasuk selama pin.
    const dotRail = dotRailRef.current
    const contactEl = document.getElementById("contact")
    const setDotDark = (on) => {
      if (!dotRail) return
      if (on) dotRail.dataset.dark = "true"
      else delete dotRail.dataset.dark
    }

    let ctx = null
    if (!reduce) {
      ctx = gsap.context(() => {
        // 0. Hero background parallax (lebih lambat dari foreground)
        const heroBg = root.querySelector("[data-hero-bg]")
        if (heroBg) {
          gsap.fromTo(
            heroBg,
            { yPercent: -6, scale: 1.14 },
            {
              yPercent: 6,
              scale: 1.04,
              ease: "none",
              scrollTrigger: {
                trigger: "#rumah",
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            }
          )
        }

        // 0b. Orb kaca: parallax berlawanan arah dari background hero
        const heroOrb = root.querySelector("[data-hero-orb]")
        if (heroOrb) {
          gsap.fromTo(
            heroOrb,
            { yPercent: 8, scale: 0.96 },
            {
              yPercent: -10,
              scale: 1.06,
              ease: "none",
              scrollTrigger: {
                trigger: "#rumah",
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            }
          )
        }

        // 1. Hero: entrance stagger (title handled by mask reveal)
        gsap.from("[data-hero-item]", {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power2.out",
        })

        // Headings: masked line reveal
        gsap.utils.toArray("[data-mask-inner]").forEach((el) => {
          const inHero = !!el.closest("[data-hero]")
          gsap.fromTo(
            el,
            { yPercent: 100 },
            {
              yPercent: 0,
              duration: 0.7,
              ease: "power3.out",
              scrollTrigger: inHero
                ? undefined
                : { trigger: el, start: "top 88%", once: true },
            }
          )
        })

        // Cards: staggered entrance per group
        gsap.utils.toArray("[data-reveal-group]").forEach((group) => {
          const items = group.querySelectorAll("[data-reveal]")
          if (!items.length) return
          gsap.from(items, {
            y: 24,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: { trigger: group, start: "top 82%", once: true },
          })
        })

        // 2. Parallax layers (hero + concept)
        gsap.utils.toArray("[data-parallax]").forEach((el) => {
          const amp = parseFloat(el.dataset.parallax || "10")
          const scope = el.closest("[data-parallax-scope]") || el
          gsap.fromTo(
            el,
            { yPercent: -amp },
            {
              yPercent: amp,
              ease: "none",
              scrollTrigger: {
                trigger: scope,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.5,
              },
            }
          )
        })

        // 2b. Hero words: sway mengikuti velocity scroll Lenis
        const heroWords = gsap.utils.toArray("[data-hero-word]")
        if (heroWords.length && lenis) {
          const wordSetters = heroWords.map((word, i) => ({
            weight: 1 + i * 0.04,
            rot: gsap.quickTo(word, "rotation", {
              duration: 0.5,
              ease: "power3.out",
            }),
            skew: gsap.quickTo(word, "skewX", {
              duration: 0.55,
              ease: "power3.out",
            }),
          }))
          // Searah scroll: turun → miring kiri (negatif), naik → miring kanan (positif)
          const onSway = ({ velocity }) => {
            const amp = gsap.utils.clamp(-6, 6, -velocity * 0.3)
            wordSetters.forEach((w) => {
              w.rot(amp * w.weight)
              w.skew(amp * 0.3 * w.weight)
            })
          }
          lenis.on("scroll", onSway)
          cleanups.push(() => lenis.off("scroll", onSway))
        }

        // 3a. Stacked sticky cards: shrink the card being covered (tetap solid)
        const cards = gsap.utils.toArray("[data-stack-card]")
        cards.forEach((card, i) => {
          if (i === cards.length - 1) return
          gsap.to(card, {
            scale: 0.94,
            ease: "none",
            scrollTrigger: {
              trigger: cards[i + 1],
              start: "top bottom",
              end: "top top",
              scrub: 0.5,
            },
          })
        })

        // 3b. Velocity skew on marquee + kartu stack #karya
        const skewTargets = gsap.utils.toArray(
          "[data-marquee], [data-stack-card]"
        )
        if (skewTargets.length) {
          const setters = skewTargets.map((el) => ({
            card: el.hasAttribute("data-stack-card"),
            set: gsap.quickTo(el, "skewY", { duration: 0.42, ease: "power3" }),
          }))
          if (lenis) {
            const onScroll = ({ velocity }) => {
              setters.forEach(({ card, set }) => {
                const skew = card
                  ? gsap.utils.clamp(-3.5, 3.5, velocity * 0.16)
                  : gsap.utils.clamp(-5, 5, velocity * 0.2)
                set(skew)
              })
            }
            lenis.on("scroll", onScroll)
            cleanups.push(() => lenis.off("scroll", onScroll))
          }
        }

        // 4. Pinned horizontal gallery + recede menjelang #contact
        const gallery = galleryRef.current
        const track = trackRef.current
        if (gallery && track) {
          const distance = () => Math.max(0, track.scrollWidth - window.innerWidth)
          const galleryTl = gsap.timeline({
            scrollTrigger: {
              trigger: gallery,
              start: "top top",
              end: () =>
                "+=" + (distance() * 1.5 + window.innerHeight * 0.5),
              pin: true,
              scrub: 1.4,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          })
          galleryTl.to(
            track,
            { x: () => -distance(), ease: "none", duration: 1 },
            0
          )
          const galleryContent = gallery.querySelector("[data-gallery-content]")
          if (galleryContent) {
            // ~30% terakhir runway: gallery mengecil & meredup, lalu contact iris menutupinya
            galleryTl.fromTo(
              galleryContent,
              { scale: 1, opacity: 1, yPercent: 0 },
              {
                scale: 0.94,
                opacity: 0.45,
                yPercent: -4,
                ease: "none",
                duration: 0.3,
              },
              0.7
            )
          }
        }

        // 5. Contact: iris circle reveal + staggered content
        const contact = document.getElementById("contact")
        if (contact) {
          const circle = contact.querySelector("[data-contact-circle]")
          const items = contact.querySelectorAll("[data-contact-item]")
          const title = contact.querySelector("[data-contact-title]")
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: contact,
              start: "top top",
              end: "+=140%",
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          })
          tl.fromTo(
            circle,
            { clipPath: "circle(1.2% at 50% 50%)" },
            {
              clipPath: "circle(150% at 50% 50%)",
              ease: "power1.inOut",
              duration: 1.05,
            },
            0
          )
            .fromTo(
              items,
              { y: 26, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.24,
                stagger: 0.05,
                ease: "power2.out",
              },
              1.0
            )
            .fromTo(
              title,
              { yPercent: 100 },
              { yPercent: 0, duration: 0.34, ease: "power3.out" },
              1.0
            )
        }
      }, root)
      // Font web (Syne/Space Grotesk/JetBrains Mono) swap setelah ST pertama → ukur ulang posisi pin
      document.fonts?.ready.then(() => ctx && ScrollTrigger.refresh())
    }

    // Trigger aktif per section. Dibuat setelah ctx supaya pin-spacer #contact sudah ada;
    // section yang dipin memakai pin-spacer agar tetap aktif selama seluruh transisi.
    const sectionTriggers = NAV.map((n) => {
      let el = document.getElementById(n.id)
      if (!el) return null
      if (el.parentElement?.classList.contains("pin-spacer")) el = el.parentElement
      return ScrollTrigger.create({
        trigger: el,
        start: "top center",
        end: "bottom center",
        onToggle: (self) => {
          if (self.isActive) setActive(n.id)
        },
        onRefresh: (self) => {
          if (self.isActive) setActive(n.id)
        },
      })
    }).filter(Boolean)
    cleanups.push(() => sectionTriggers.forEach((t) => t.kill()))

    // Rail mengikuti seluruh rentang #contact: pin-spacer bila dipin (animasi), elemen section bila reduced.
    if (dotRail && contactEl) {
      const pinWrap = contactEl.parentElement
      const darkTrigger = ScrollTrigger.create({
        trigger:
          pinWrap && pinWrap.classList.contains("pin-spacer")
            ? pinWrap
            : contactEl,
        start: "top top",
        end: "bottom top",
        onToggle: (self) => setDotDark(self.isActive),
        onRefresh: (self) => setDotDark(self.isActive),
      })
      cleanups.push(() => {
        darkTrigger.kill()
        setDotDark(false)
      })
    }

    return () => {
      if (ctx) ctx.revert()
      progressTrigger.kill()
      cleanups.forEach((fn) => fn())
      document.documentElement.classList.remove("menu-open")
      if (dotRailRef.current) delete dotRailRef.current.dataset.dark
    }
  }, [])

  const jump = (e, id) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (!el) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el)
    } else {
      el.scrollIntoView({ block: "start" })
    }
  }

  const openMenu = () => {
    const menu = menuRef.current
    if (!menu) return
    setMenuOpen(true)
    menu.hidden = false
    document.documentElement.classList.add("menu-open")
    lenisRef.current?.stop()
    menuCloseRef.current?.kill()
    if (menuTlRef.current) menuTlRef.current.play(0)
    if (closeBtnRef.current)
      requestAnimationFrame(() => closeBtnRef.current?.focus({ preventScroll: true }))
  }

  const closeMenu = ({ restoreFocus = true, onDone } = {}) => {
    const menu = menuRef.current
    setMenuOpen(false)
    document.documentElement.classList.remove("menu-open")
    const finish = () => {
      if (menu) menu.hidden = true
      menuTlRef.current?.pause(0)
      // Lenis baru jalan setelah overlay selesai menutup → scroll mulus
      lenisRef.current?.start()
      onDone?.()
    }
    if (menuTlRef.current && menu) {
      menuCloseRef.current?.kill()
      const items = menu.querySelectorAll("[data-menu-item]")
      const tl = gsap.timeline({ onComplete: finish })
      tl.to(
        items,
        {
          yPercent: 60,
          opacity: 0,
          duration: 0.24,
          stagger: 0.03,
          ease: "power2.in",
        },
        0
      ).to(menu, { opacity: 0, duration: 0.22, ease: "power2.inOut" }, 0.06)
      menuCloseRef.current = tl
    } else {
      finish()
    }
    if (restoreFocus) menuBtnRef.current?.focus({ preventScroll: true })
  }

  const go = (e, id) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (!el) return
    closeMenu({
      restoreFocus: false,
      onDone: () => {
        if (lenisRef.current) lenisRef.current.scrollTo(el)
        else el.scrollIntoView({ block: "start" })
      },
    })
  }

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => {
      if (e.key === "Escape") closeMenu()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [menuOpen])

  return (
    <div ref={rootRef} className="min-h-screen bg-background text-foreground">
      {/* Right-edge dot progress indicator (closed state) */}
      <nav
        ref={dotRailRef}
        aria-label="Indikator bagian"
        className={`dot-rail fixed right-6 top-1/2 z-50 flex -translate-y-1/2 flex-col items-center gap-0.5 ${
          menuOpen
            ? "pointer-events-none translate-x-4 opacity-0"
            : "opacity-100"
        }`}
      >
        {NAV.map((n) => (
          <button
            key={n.id}
            type="button"
            data-dot-link={n.id}
            onClick={(e) => jump(e, n.id)}
            aria-label={`Ke bagian ${n.no} — ${n.label}`}
            title={n.label}
            className="dot-btn group rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span aria-hidden="true" className="dot-ring" />
            <span aria-hidden="true" className="dot-core" />
          </button>
        ))}
        <span
          data-progress
          aria-label="Progres gulir"
          ref={(el) => (labels.current[0] = el)}
          className="mt-1 font-mono text-[0.6rem] leading-none tabular-nums text-primary"
        >
          00%
        </span>
      </nav>

      {/* Full-height overlay menu */}
      <div
        id="site-menu"
        ref={menuRef}
        hidden
        role="dialog"
        aria-modal="true"
        aria-label="Menu navigasi"
        className="fixed inset-0 z-[60] overflow-hidden bg-foreground text-background"
      >
        <button
          ref={closeBtnRef}
          type="button"
          aria-label="Tutup menu"
          onClick={() => closeMenu()}
          className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-background/25 text-background transition-colors duration-200 hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95 md:right-8 md:top-7"
        >
          <span aria-hidden="true" className="relative block h-4 w-4">
            <span className="absolute left-0 top-1/2 h-[1.5px] w-full rotate-45 bg-current" />
            <span className="absolute left-0 top-1/2 h-[1.5px] w-full -rotate-45 bg-current" />
          </span>
        </button>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-primary/20"
        />
        <div className="relative flex h-full w-full items-stretch justify-between gap-6 px-5 pb-6 pt-6 md:px-12 md:pb-10 md:pt-8">
          <div
            data-menu-item
            className="hidden flex-col justify-end gap-3 self-start pt-20 md:flex"
          >
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-background/50">
              Studio
            </span>
            <p className="max-w-[24ch] text-sm leading-relaxed text-background/70">
              Desain editorial dan rekayasa web dari Kendari.
            </p>
            <a
              href="mailto:halo@ruangreka.studio"
              className="link-underline w-fit text-sm text-background/80 transition-colors duration-200 hover:text-background"
            >
              halo@ruangreka.studio
            </a>
          </div>

          <nav
            aria-label="Navigasi utama"
            className="flex h-full w-full items-end justify-between gap-2 sm:gap-8 md:w-auto md:justify-end md:gap-12"
          >
            {NAV.map((n) => (
              <div
                key={n.id}
                className="flex h-full items-end overflow-hidden pb-1"
              >
                <a
                  data-menu-item
                  href={`#${n.id}`}
                  data-nav-link={n.id}
                  onClick={(e) => go(e, n.id)}
                  className="group flex h-full flex-col items-center justify-end gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  <span className="nav-no font-mono text-[0.68rem] tracking-[0.2em] text-background/50 transition-colors duration-200 group-hover:text-primary">
                    {n.no}
                  </span>
                  <span className="nav-label rail-text font-display text-[clamp(2.5rem,7.5vw,6.5rem)] font-extrabold leading-none tracking-tight text-background/85 transition-colors duration-200 group-hover:text-primary">
                    {n.label}
                  </span>
                </a>
              </div>
            ))}
          </nav>
        </div>
      </div>

      <main>
        {/* 1. Home */}
        <section
          id="rumah"
          data-parallax-scope
          className="relative flex min-h-[100svh] flex-col justify-between gap-12 overflow-hidden border-b border-border pb-14 pl-5 pr-12 pt-6 md:px-12 md:pb-20 md:pt-8"
        >
          {/* Latar hero: gambar arsitektur + scrim terang netral */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          >
            <div
              data-hero-bg
              className="absolute inset-[-8%] scale-105 will-change-transform"
            >
              <img
                src={img("hero section.jpg")}
                alt=""
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/65 to-background" />
          </div>

          {/* Baris atas: wordmark + counter + burger, ikut ter-scroll keluar */}
          <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between">
            <a
              href="#rumah"
              onClick={(e) => jump(e, "rumah")}
              className="font-display text-xl font-extrabold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary md:text-2xl"
            >
              Ruang Reka
            </a>
            <div className="flex items-center gap-5">
              <button
                ref={menuBtnRef}
                type="button"
                aria-label="Buka menu"
                aria-expanded={menuOpen}
                aria-controls="site-menu"
                onClick={openMenu}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-foreground/25 text-foreground transition-colors duration-200 hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95"
              >
                <span aria-hidden="true" className="relative block h-3.5 w-5">
                  <span className="absolute left-0 top-0 h-[1.5px] w-full bg-current" />
                  <span className="absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 bg-current" />
                  <span className="absolute bottom-0 left-0 h-[1.5px] w-full bg-current" />
                </span>
              </button>
            </div>
          </div>
          <div
            aria-hidden="true"
            data-hero-orb
            className="pointer-events-none absolute -right-28 top-8 z-0 w-[24rem] max-w-none select-none opacity-85 mix-blend-multiply [mask-image:radial-gradient(closest-side,black_58%,transparent_100%)] md:-right-16 md:top-0 md:w-[44rem]"
          >
            <img
              src={img("circle.png")}
              alt=""
              loading="eager"
              decoding="async"
              draggable="false"
              className="h-auto w-full will-change-transform"
            />
          </div>
          <div
            aria-hidden="true"
            data-parallax="28"
            className="pointer-events-none absolute left-4 top-24 hidden select-none font-display text-[18vw] leading-none text-transparent [-webkit-text-stroke:1px_var(--border)] md:block"
          >
            RR
          </div>
          <div
            aria-hidden="true"
            data-parallax="36"
            className="pointer-events-none absolute -left-16 bottom-24 h-40 w-40 rounded-full border border-primary/35 md:left-8 md:bottom-16 md:h-52 md:w-52"
          />

          <div
            data-parallax="7"
            className="relative z-10 mx-auto w-full max-w-6xl"
          >
            <div data-hero className="grid gap-8">
              <div data-hero-item className="flex flex-wrap items-center gap-3">
                <Badge variant="outline" className="chip-pop font-mono">
                  Studio digital · Kendari
                </Badge>
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-muted-foreground">
                  Est. 2026
                </span>
              </div>
              <h1 className="max-w-[16ch] font-display text-[clamp(2.25rem,9.2vw,4rem)] font-extrabold leading-[0.95] md:text-[clamp(2.7rem,7.6vw,6.4rem)]">
                <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                  <span data-mask-inner className="block will-change-transform">
                    {["Kami", "bentuk", "yang", "terasa", "manusiawi."].map(
                      (word, i) => (
                        <span key={word}>
                          {i === 2 && (
                            <>
                              <span
                                data-hero-word
                                className="inline-block origin-bottom will-change-transform italic text-primary"
                              >
                                antarmuka
                              </span>{" "}
                            </>
                          )}
                          <span
                            data-hero-word
                            className="inline-block origin-bottom will-change-transform"
                          >
                            {word}
                          </span>{" "}
                        </span>
                      )
                    )}
                  </span>
                </span>
              </h1>
              <div
                data-hero-item
                className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
              >
                <p className="max-w-[46ch] text-base text-muted-foreground md:text-lg">
                  Ruang Reka adalah studio desain editorial dan rekayasa web.
                  Kami menggabungkan tipografi tegas, sistem yang rapi, dan
                  gerak yang tidak berisik.
                </p>
                <div className="flex flex-wrap gap-3">
                  <span data-magnetic className="magnetic">
                    <Button asChild className="group active:scale-[0.96]">
                      <a href="#galeri" onClick={(e) => jump(e, "galeri")}>
                        Lihat galeri{" "}
                        <ArrowDownIcon className="transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0.5" />
                      </a>
                    </Button>
                  </span>
                  <Button
                    variant="outline"
                    asChild
                    className="wipe-outline active:scale-[0.96]"
                  >
                    <a href="#konsep" onClick={(e) => jump(e, "konsep")}>
                      Baca konsep
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. About / Concept */}
        <section
          id="konsep"
          data-parallax-scope
          className="relative overflow-hidden border-b border-border px-5 py-24 md:px-12 md:py-32"
        >
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="md:sticky md:top-24">
                <div data-parallax="4">
                  <Badge variant="outline" className="chip-pop font-mono">
                    02 — Konsep
                  </Badge>
                  <h2 className="mt-5 max-w-[18ch] font-display text-4xl font-extrabold leading-[1.02] md:text-5xl">
                    <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                      <span
                        data-mask-inner
                        className="block will-change-transform"
                      >
                        Desain yang berpijak pada isi, bukan tren.
                      </span>
                    </span>
                  </h2>
                  <p className="mt-5 max-w-[44ch] text-muted-foreground">
                    Setiap proyek dimulai dari pertanyaan yang sama: apa yang
                    perlu pembaca pahami lebih dulu? Sisanya mengikuti.
                  </p>
                  <ul className="mt-9 grid gap-4">
                    {PRINCIPLES.map(([title, body]) => (
                      <li key={title} className="border-t border-border pt-4">
                        <p className="font-display text-lg font-bold">
                          {title}
                        </p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {body}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="md:col-span-7">
              <div
                data-parallax="-7"
                data-reveal-group
                className="grid gap-5"
              >
                {CARDS.map((card) => (
                  <article
                    key={card.no}
                    className="card-lift card-glow relative rounded-2xl border border-border bg-card p-7 shadow-[0_1px_0_rgba(0,0,0,.03),0_18px_40px_-28px_rgba(0,0,0,.3)] md:p-9"
                  >
                    <div data-reveal>
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-mono text-xs text-primary">
                          {card.no}
                        </span>
                        <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
                          {card.meta}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-2xl font-extrabold md:text-3xl">
                        {card.title}
                      </h3>
                      <p className="mt-3 max-w-[48ch] text-muted-foreground">
                        {card.body}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Feature showcase */}
        <section
          id="karya"
          data-parallax-scope
          className="relative border-b border-border py-24 md:py-32"
        >
          <div className="px-5 md:px-12">
            <div className="mx-auto max-w-6xl">
              <Badge variant="outline" className="chip-pop font-mono">
                03 — Karya
              </Badge>
              <h2 className="mt-5 max-w-[20ch] font-display text-4xl font-extrabold leading-[1.02] md:text-5xl">
                <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                  <span data-mask-inner className="block will-change-transform">
                    Empat lapisan, satu proses yang tenang.
                  </span>
                </span>
              </h2>
              <p className="mt-4 max-w-[50ch] text-muted-foreground">
                Kartu-kartu di bawah menumpuk saat digulir. Baris teks di atas
                miring mengikuti kecepatan gulir Anda.
              </p>
            </div>

            <figure
              data-parallax="8"
              className="mx-auto mt-10 aspect-[16/10] w-full max-w-6xl overflow-hidden rounded-3xl border border-border bg-card shadow-[0_1px_0_rgba(0,0,0,.03),0_18px_40px_-24px_rgba(0,0,0,.28)] md:mt-14"
            >
              <img
                src={img("foto 7.png")}
                alt="Tampilan menyeluruh situs portofolio editorial Ruang Reka bertajuk Portofolio Pilihan"
                loading="lazy"
                decoding="async"
                className="card-media h-full w-full object-cover"
              />
            </figure>
          </div>

          <div
            aria-hidden="true"
            className="mt-12 overflow-hidden border-y border-border py-4"
          >
            <div data-marquee className="will-change-transform">
              <div className="marquee-track flex w-max items-center gap-8 font-display text-2xl italic md:text-4xl">
                {[0, 1].map((k) => (
                  <span
                    key={k}
                    className="flex items-center gap-8 whitespace-nowrap"
                  >
                    <span>Desain Editorial</span>
                    <span className="text-primary">/</span>
                    <span>Rekayasa Web</span>
                    <span className="text-primary">/</span>
                    <span>Sistem Desain</span>
                    <span className="text-primary">/</span>
                    <span>Tipografi</span>
                    <span className="text-primary">/</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mx-auto mt-12 max-w-5xl px-5 md:mt-16 md:px-12">
            {FEATURES.map((f, i) => (
              <div
                key={f.no}
                data-stack-card
                data-reveal-group
                className="card-glow sticky mb-6 grid min-h-[54vh] grid-cols-1 content-between gap-6 rounded-3xl border border-border bg-card p-7 shadow-[0_1px_0_rgba(0,0,0,.03),0_18px_40px_-24px_rgba(0,0,0,.28)] md:mb-8 md:grid-cols-[1.05fr_0.95fr] md:grid-rows-[auto_1fr_auto] md:gap-x-10 md:p-12"
                style={{ top: `calc(5rem + ${i * 1.25}rem)` }}
              >
                <div
                  data-reveal
                  className="flex items-center justify-between gap-4 md:col-start-1 md:row-start-1"
                >
                  <Badge variant="secondary" className="chip-pop font-mono">
                    {f.tag}
                  </Badge>
                  <span className="font-mono text-xs text-muted-foreground">
                    {f.no} / 04
                  </span>
                </div>
                <figure
                  data-reveal
                  className={`overflow-hidden rounded-2xl border border-border bg-card ${f.aspect} md:col-start-2 md:row-span-3 md:row-start-1 md:self-center`}
                >
                  <img
                    src={img(f.image)}
                    alt={f.alt}
                    loading="lazy"
                    decoding="async"
                    className="card-media h-full w-full object-cover"
                  />
                </figure>
                <div data-reveal className="md:col-start-1 md:row-start-2 md:self-center">
                  <h3 className="max-w-[18ch] font-display text-3xl font-extrabold leading-[1.02] md:text-5xl">
                    {f.title}
                  </h3>
                  <p className="mt-4 max-w-[52ch] text-muted-foreground md:text-lg">
                    {f.body}
                  </p>
                </div>
                <ul data-reveal className="flex flex-wrap gap-2 md:col-start-1 md:row-start-3">
                  {f.items.map((item) => (
                    <li
                      key={item}
                      className="tag-pop rounded-full border border-border px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Horizontal gallery (pinned) */}
        <section
          id="galeri"
          ref={galleryRef}
          className="relative flex h-[100svh] flex-col justify-center overflow-hidden border-b border-border"
        >
          <div
            data-gallery-content
            className="flex h-full flex-col justify-center will-change-transform"
          >
            <div className="px-5 md:px-12">
              <Badge variant="outline" className="chip-pop font-mono">
                04 — Galeri
              </Badge>
              <h2 className="mt-4 max-w-[20ch] font-display text-3xl font-extrabold leading-[1.02] md:text-5xl">
                <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                  <span data-mask-inner className="block will-change-transform">
                    Empat arah visual yang pernah kami garap.
                  </span>
                </span>
              </h2>
            </div>

            <div
              ref={trackRef}
              data-reveal-group
              className="mt-8 flex w-max items-stretch gap-5 px-5 will-change-transform md:mt-10 md:gap-8 md:px-12"
            >
            {WORKS.map((w) => (
              <article
                key={w.no}
                className="group card-lift card-glow relative h-[48vh] w-[78vw] overflow-hidden rounded-3xl border border-border bg-card p-6 md:h-[54vh] md:w-[42vw] md:p-8 lg:w-[34vw]"
              >
                <WorkArt image={w.image} alt={w.alt} />
                <div
                  data-reveal
                  className="relative z-10 flex h-full flex-col justify-between"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-primary">
                      {w.no}
                    </span>
                    <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
                      {w.kind}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-extrabold md:text-3xl">
                      {w.title}
                    </h3>
                    <p className="mt-2 max-w-[34ch] text-sm text-muted-foreground">
                      {w.note}
                    </p>
                  </div>
                </div>
              </article>
            ))}
            <div className="w-[6vw] shrink-0" aria-hidden="true" />
          </div>
          </div>
        </section>

        {/* 5. Contact — iris circle reveal */}
        <section
          id="contact"
          className="relative flex h-[100svh] items-center justify-center overflow-hidden"
        >
          <div
            aria-hidden="true"
            data-contact-circle
            style={{ clipPath: "circle(150% at 50% 50%)" }}
            className="absolute inset-0 bg-foreground will-change-[clip-path]"
          />
          <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-start gap-7 pb-16 pl-5 pr-12 text-background md:gap-9 md:px-12 md:pb-0">
            <div data-contact-item>
              <Badge
                variant="outline"
                className="chip-pop border-background/25 font-mono text-background/80"
              >
                05 — Kontak
              </Badge>
            </div>
            <h2
              data-contact-item
              className="max-w-[15ch] font-display text-[clamp(2.5rem,8.5vw,7.5rem)] font-extrabold uppercase leading-[0.9] tracking-tight"
            >
              <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                <span
                  data-contact-title
                  className="block will-change-transform"
                >
                  Mari bangun sesuatu yang nyata.
                </span>
              </span>
            </h2>
            <div
              data-contact-item
              className="flex flex-wrap items-center gap-x-8 gap-y-5"
            >
              <a
                href="https://github.com/ruangreka"
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline font-display text-xl font-bold uppercase tracking-tight text-background transition-colors duration-200 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary md:text-2xl"
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <a
                href="https://instagram.com/ruangreka"
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline font-display text-xl font-bold uppercase tracking-tight text-background transition-colors duration-200 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary md:text-2xl"
              >
                Instagram <span aria-hidden="true">↗</span>
              </a>
              <button
                ref={copyBtnRef}
                type="button"
                onClick={copyEmail}
                aria-live="polite"
                className="rounded-full border border-background/30 px-5 py-2.5 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-background transition-colors duration-200 hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.96]"
              >
                {copied ? "Tersalin ✓" : "Copy Email"}
              </button>
            </div>
            <div
              data-contact-item
              className="flex flex-col gap-1 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-background/50 sm:flex-row sm:gap-4"
            >
              <span>Kendari · WIB (GMT+7)</span>
              <span aria-hidden="true">—</span>
              <span>Balas ≤ 2 hari kerja</span>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border bg-foreground px-5 py-12 text-background md:px-12">
          <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-display text-2xl font-extrabold">Ruang Reka</p>
              <p className="mt-3 max-w-[36ch] text-sm text-background/65">
                Studio desain editorial dan rekayasa web di Kendari. Bekerja
                untuk tim yang peduli detail.
              </p>
            </div>
            <div className="md:col-span-3">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.28em] text-background/50">
                Menu
              </p>
              <ul className="mt-4 grid gap-2 text-sm">
                {NAV.map((n) => (
                  <li key={n.id}>
                    <a
                      href={`#${n.id}`}
                      onClick={(e) => jump(e, n.id)}
                      className="link-underline text-background/80 transition-colors duration-200 hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-4">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.28em] text-background/50">
                Kontak
              </p>
              <ul className="mt-4 grid gap-2 text-sm text-background/80">
                <li>
                  <a
                    className="link-underline transition-colors duration-200 hover:text-background"
                    href="mailto:halo@ruangreka.studio"
                  >
                    halo@ruangreka.studio
                  </a>
                </li>
                <li>Instagram — @ruangreka</li>
                <li>GitHub — ruangreka</li>
              </ul>
            </div>
          </div>
          <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-2 border-t border-background/15 pt-6 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-background/50 sm:flex-row sm:justify-between">
            <span>© 2026 Ruang Reka</span>
            <span>Dibuat dengan tenang</span>
          </div>
        </footer>
      </main>
    </div>
  )
}
