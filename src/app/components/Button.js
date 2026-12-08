export default function Button({ href = null, children, classNameProp = '', onClick = function(){}}) {
  const classNames = `px-6 py-4 bg-slate-200 border-blue-700 hover:text-blue-700 hover:font-bold active:bg-indigo-300 shadow-md transition-all cursor-pointer border-0 rounded-md ${classNameProp}`
  return href ? (
    <a href={href} className={classNames}>
      {children}
    </a>
  ) : (
    <button className={classNames} onClick = {onClick}>{children}</button>
  )
}
