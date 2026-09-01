import "./searchBlock.css"

import searchIcon from "../../assets/img/icon-search.svg"
import { useRef } from "react"

export const SearchBlock = (): React.JSX.Element => {
    const searchInput = useRef<HTMLInputElement>(null)
    return (<>
        <form className="form-searchplace-context flex-row-style">
            <div onClick={() => searchInput.current?.focus()} className="div-searchplace-input-context flex-row-style">
                <img className="img-searchicon img-centered-style" src={searchIcon} alt="" />
                <input ref={searchInput} type="text" className="input-searchplace" name="place" required placeholder="Search for a place..." maxLength={50} />
            </div>
            <button className="button-searchplace-submit button-default-style justify-center-style" type="submit">Search</button>
            <div className="div-searchplace-suggestionblock flex-column-style">

            </div>
        </form>
    </>)
}