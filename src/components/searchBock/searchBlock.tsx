import "./searchblock.css"

import searchIcon from "../../assets/img/icon-search.svg"

export const SearchBlock = (): React.JSX.Element => {
    return (<>
        <form className="form-searchplace-context flex-row-style">
            <div className="div-searchplace-input-context flex-row-style">
                <img src={searchIcon} alt="" />
                <input type="text" className="input-searchplace" name="place" required placeholder="Search for a place..." />
            </div>
            <button className="button-searchplace-submit button-default-style" type="submit">Search</button>
            <div className="div-searchplace-suggestionblock flex-column-style">

            </div>
        </form>
    </>)
}