import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { asset } from "../data/links";

export function Thumb({ image, className = "", onOpen }) {
  const { t, i18n } = useTranslation();
  return (
    <button type="button" className={`thumb ${className}`} aria-haspopup="dialog" aria-label={t("posters.enlarge", { name: image[i18n.language] })} onClick={onOpen}>
      <img src={asset(`${image.src}-s.webp`)} width={image.w} height={image.h} alt="" loading="lazy" />
    </button>
  );
}

export default function Lightbox({ items, index, onMove, onClose }) {
  const { t, i18n } = useTranslation();
  const ref = useRef(null);
  const image = items[index];
  const go = (step) => onMove((index + step + items.length) % items.length);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => { document.documentElement.style.overflow = ""; dialog.close(); };
  }, []);

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={image[i18n.language]}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => {
        if (items.length < 2) return;
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <img key={image.src} src={asset(`${image.src}.webp`)} width={image.w} height={image.h} alt={image[i18n.language]} />
      <div className="lightbox-bar">
        <p>{image[i18n.language]}</p>
        {items.length > 1 && <>
          <button type="button" className="btn" onClick={() => go(-1)}>{t("posters.previous")}</button>
          <button type="button" className="btn" onClick={() => go(1)}>{t("posters.next")}</button>
        </>}
        <button type="button" className="btn btn-main" onClick={onClose}>{t("posters.close")}</button>
      </div>
    </dialog>
  );
}
