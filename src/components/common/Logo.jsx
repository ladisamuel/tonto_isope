
import logo from '../../assets/logo.jpg'
import { Link } from 'react-router-dom'


export default function Logo() {
  return (
        <>
            <Link to="/">
            <div className="flex flex-wrap items-center">
                <img src={logo} alt="Tonto Isope Global Services LTD" className="h-14" />
                <div>
                <p className="text-[rgb(6,43,104)] font-bold uppercase">tonto isope</p>
                <p className="uppercase text-[rgb(229,172,24)] text-xs font-bold spacing-2">global services ltd</p>
                <ul className="flex text-[rgb(6,43,104)] text-[10px] gap-1 capitalize">
                    <li>manpower</li>
                    <li>recruitment</li>
                    <li>workforce</li>
                </ul>
                </div>
            </div>
            </Link>
        </>
        

  )
}