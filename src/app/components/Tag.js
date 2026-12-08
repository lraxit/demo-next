export default function Tag({content = "!", classNames = ""}){return(
  <div className = {`fixed px-2 font-mono text-centered text-white rounded-full bg-red-600 pr-2 ${classNames}`} >
    {content}
  </div>
)}
