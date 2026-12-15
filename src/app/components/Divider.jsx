export default function Divider({ w = '100%', h = '1px', className = '', start = 'from-primary', end = 'to-divider' }) {
  return <div style={{ width: w, height: h }} className={`bg-linear-to-r ${start} ${end} ${className}`} />
}
