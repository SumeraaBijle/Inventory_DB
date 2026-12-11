import styles from './product-thumbnail.module.css'

type ProductThumbnailProps = {
  name: string
  category: string
  image?: string
}

function getArtwork(name: string, category: string) {
  const product = name.toLowerCase()

  if (product.includes('laptop')) return 'laptop'
  if (product.includes('mouse')) return 'mouse'
  if (product.includes('keyboard')) return 'keyboard'
  if (product.includes('monitor')) return 'monitor'
  if (product.includes('printer')) return 'printer'
  if (product.includes('headphone')) return 'headphones'
  if (product.includes('webcam')) return 'camera'
  if (product.includes('pendrive') || product.includes('usb')) return 'drive'
  if (product.includes('router')) return 'router'
  if (product.includes('speaker')) return 'speaker'
  if (product.includes('butter') || product.includes('curd') || product.includes('cream')) return 'tub'
  if (product.includes('cheese')) return 'cheese'
  if (product.includes('paneer')) return 'cubes'
  if (product.includes('ghee')) return 'jar'
  if (product.includes('lassi') || product.includes('milk')) return 'bottle'

  switch (category.toLowerCase()) {
    case 'snacks': return 'snack'
    case 'beverages': return 'bottle'
    case 'personal care': return 'bottle'
    case 'cleaning': return 'spray'
    case 'fruits': return 'fruit'
    case 'vegetables': return 'carrot'
    case 'bakery': return 'loaf'
    case 'frozen foods': return 'frozen'
    case 'staples': return 'grain'
    default: return 'carton'
  }
}

function Artwork({ variant }: { variant: string }) {
  switch (variant) {
    case 'laptop':
      return <><rect x="14" y="12" width="28" height="22" rx="3" fill="#596174"/><rect x="17" y="15" width="22" height="16" rx="1" fill="#a9d8dd"/><path d="M10 38h36l-4 5H14z" fill="#747d91"/></>
    case 'mouse':
      return <><path d="M28 11c-8 0-13 6-13 15v4c0 9 5 15 13 15s13-6 13-15v-4c0-9-5-15-13-15Z" fill="#e9e9ee"/><path d="M28 12v13" stroke="#b1b5c3" strokeWidth="2"/><rect x="26.5" y="17" width="3" height="5" rx="1.5" fill="#8d94a8"/></>
    case 'keyboard':
      return <><rect x="9" y="17" width="38" height="23" rx="4" fill="#687187"/>{Array.from({ length: 3 }, (_, row) => Array.from({ length: 7 }, (_, col) => <rect key={`${row}-${col}`} x={13 + col * 4.7} y={21 + row * 5} width="3.3" height="2.8" rx=".7" fill="#e8eaf0"/>))}</>
    case 'monitor':
      return <><rect x="10" y="10" width="36" height="27" rx="3" fill="#5b6477"/><rect x="13" y="13" width="30" height="21" rx="1.5" fill="#b5dce1"/><path d="M25 37h6v5h-6zM19 43h18" stroke="#747d91" strokeWidth="2.5" strokeLinecap="round"/></>
    case 'printer':
      return <><path d="M17 15h22v12H17z" fill="#e7e8ee"/><rect x="11" y="24" width="34" height="17" rx="4" fill="#687187"/><path d="M18 34h20v11H18z" fill="#fff"/><path d="M20 37h15M20 40h12" stroke="#c6cad4" strokeWidth="1.5"/></>
    case 'headphones':
      return <><path d="M14 30v-4a14 14 0 0 1 28 0v4" fill="none" stroke="#555f76" strokeWidth="5" strokeLinecap="round"/><rect x="11" y="28" width="9" height="16" rx="4" fill="#8b75b5"/><rect x="36" y="28" width="9" height="16" rx="4" fill="#8b75b5"/></>
    case 'camera':
      return <><rect x="11" y="19" width="34" height="22" rx="5" fill="#596174"/><circle cx="28" cy="30" r="8" fill="#d2e7e7"/><circle cx="28" cy="30" r="4.5" fill="#7185a0"/><path d="m19 19 3-4h12l3 4" fill="#747d91"/></>
    case 'drive':
      return <><rect x="20" y="11" width="16" height="34" rx="5" fill="#8e79b8"/><rect x="24" y="15" width="8" height="6" rx="2" fill="#d9d3e6"/><path d="M24 39h8" stroke="#d9d3e6" strokeWidth="2" strokeLinecap="round"/></>
    case 'router':
      return <><path d="M18 24 14 11M38 24l4-13" stroke="#626c81" strokeWidth="2.5" strokeLinecap="round"/><rect x="10" y="23" width="36" height="19" rx="5" fill="#657087"/><circle cx="18" cy="34" r="1.5" fill="#a9dfbf"/><circle cx="24" cy="34" r="1.5" fill="#a9dfbf"/><path d="M31 34h8" stroke="#d9e3ed" strokeWidth="1.5" strokeLinecap="round"/></>
    case 'speaker':
      return <><rect x="15" y="10" width="26" height="36" rx="7" fill="#596174"/><circle cx="28" cy="25" r="7" fill="#cad0dc"/><circle cx="28" cy="25" r="4" fill="#737e94"/><circle cx="28" cy="38" r="4" fill="#c6ccd8"/></>
    case 'tub':
      return <><path d="M15 20h26l-3 24H18z" fill="#fff"/><path d="M15 20h26v5H15z" fill="#e7a847"/><path d="M20 30h16" stroke="#c9d6d2" strokeWidth="2"/></>
    case 'cheese':
      return <><path d="m12 38 6-19 26 10-2 12H12z" fill="#f2c65e"/><circle cx="25" cy="31" r="2" fill="#dfa83d"/><circle cx="35" cy="35" r="1.7" fill="#dfa83d"/><circle cx="21" cy="39" r="1.5" fill="#dfa83d"/></>
    case 'cubes':
      return <><path d="m15 26 13-8 14 8-14 8z" fill="#fff"/><path d="M15 26v14l13 7V33z" fill="#e9ece8"/><path d="M42 26v14l-14 7V33z" fill="#d9dfdb"/><path d="m29 15 11-6 11 6-11 6z" fill="#fff"/><path d="M29 15v11l11 6V21z" fill="#e9ece8"/><path d="M51 15v11l-11 6V21z" fill="#d9dfdb"/></>
    case 'jar':
      return <><rect x="18" y="18" width="20" height="27" rx="5" fill="#edc976"/><path d="M18 20h20v7H18z" fill="#d89e44"/><path d="M21 13h14v5H21z" rx="2" fill="#77866a"/><path d="M22 33h12" stroke="#fff1ce" strokeWidth="2"/></>
    case 'snack':
      return <><path d="m18 12 20 2 4 30H14z" fill="#eb9d61"/><path d="m18 12 4 5-6 2M38 14l-3 5 7 2" fill="#f2bc75"/><circle cx="28" cy="29" r="6" fill="#ffe2a8"/><path d="M22 39h12" stroke="#fff0d4" strokeWidth="2"/></>
    case 'spray':
      return <><path d="M22 19h17l3 26H18z" fill="#91c5b5"/><path d="M25 13h11v6H25zM31 13V9h11v4" fill="none" stroke="#647889" strokeWidth="3" strokeLinejoin="round"/><path d="M24 29h13" stroke="#e8f4ec" strokeWidth="2"/></>
    case 'fruit':
      return <><path d="M28 18c-9-8-18 0-15 12 2 10 8 16 15 12 7 4 13-2 15-12 3-12-6-20-15-12Z" fill="#e17b76"/><path d="M28 18c0-6 3-9 8-10" fill="none" stroke="#658a69" strokeWidth="3" strokeLinecap="round"/><path d="M29 13c4-5 9-4 11-2-2 4-6 6-11 5" fill="#8eb685"/></>
    case 'carrot':
      return <><path d="M23 18 39 15 29 44 20 25z" fill="#e98d52"/><path d="M25 19c-4-7-2-10 1-12 4 5 4 8 2 12M29 17c0-8 4-10 8-10 1 5-2 9-6 12" fill="#85a970"/><path d="m25 27 5 2M23 34l5 2" stroke="#ffd19e" strokeWidth="1.5"/></>
    case 'loaf':
      return <><path d="M12 30c0-9 6-15 16-15s16 6 16 15v14H12z" fill="#d59b60"/><path d="M20 22c3 2 4 5 4 8M29 20c3 2 4 5 4 8M37 22c2 2 3 5 3 8" fill="none" stroke="#f4d2a4" strokeWidth="2" strokeLinecap="round"/></>
    case 'frozen':
      return <><path d="M19 14h18l5 6v24H14V20z" fill="#9fc6dc"/><path d="M19 14v8h23M20 31h16" fill="none" stroke="#edf7fb" strokeWidth="2"/><path d="M28 26v12M23 29l10 6M33 29l-10 6" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/></>
    case 'grain':
      return <><path d="M17 18h22l-2 27H19z" fill="#d2b37b"/><path d="M17 18h22v5H17z" fill="#ae8f61"/><path d="M23 31c3-4 8-4 11 0-3 4-8 4-11 0Z" fill="#f0dda8"/><path d="M25 37c2-3 5-3 7 0-2 3-5 3-7 0Z" fill="#f0dda8"/></>
    case 'bottle':
      return <><path d="M23 11h10v7l5 5v20H18V23l5-5z" fill="#a6c8b9"/><path d="M23 11h10v5H23z" fill="#758a78"/><path d="M19 29h18v9H19z" fill="#edf2e8"/><path d="M23 33h10" stroke="#88a98f" strokeWidth="2"/></>
    default:
      return <><path d="M17 17h22l-3 7v21H20V24z" fill="#fff"/><path d="m17 17 5 7h14l3-7" fill="#d8e4de"/><path d="M23 32h10" stroke="#a9c5b4" strokeWidth="2"/></>
  }
}

export default function ProductThumbnail({ name, category, image }: ProductThumbnailProps) {
  const artwork = getArtwork(name, category)

  return (
    <span className={styles.thumbnail} aria-hidden="true">
      <svg className={styles.artwork} viewBox="0 0 56 56" focusable="false">
        <rect width="56" height="56" rx="11" fill="var(--thumbnail-background)" />
        <Artwork variant={artwork} />
      </svg>
      {image && <img className={styles.photo} src={image} alt="" />}
    </span>
  )
}
