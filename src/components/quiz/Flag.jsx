/** The widths flagcdn.com has flags in */
const FLAG_WIDTHS = { small: 40, medium: 80 }

// A country's flag, which hides itself if it won't load. country is a code such as fr or gb-eng.
export default function Flag({ country, name = '', size = 'small', className }) {
  return (
    <img
      className={className} src={`https://flagcdn.com/w${FLAG_WIDTHS[size]}/${country}.png`} alt={name}
      onError={e => { e.target.style.display = 'none' }}
    />
  )
}
