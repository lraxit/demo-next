export default function Divider({ w = '100%', h = "1px", className=""}) {
  return (
    <div
      style={{ width: w, height: h }}
      className={`${className} bg-linear-to-r from-[#092477] to-[#B8C2D0]`}
    />
  )
}
