import "./index.css"

import logoIcon from "../../assets/img/logo.svg"

import { SettingsButton } from "../../components/settingsButton/settingsButton"
import { SearchBlock } from "../../components/searchBock/searchblock"

import { useState } from "react"

export const Index = (): React.JSX.Element => {
    const [isCelsius, setisCelsius] = useState<boolean>(true)
    const [isKm, setisKm] = useState<boolean>(true)
    const [isMili, setisMili] = useState<boolean>(true)
    const switchUnitGroup = (): void => {

    }
    return (<>
        <div className="div-index-fullcontext flex-column-style">
            <header className="header-index flex-row-style">
                <img src={logoIcon} alt="Weather Now" />
                <SettingsButton parameters={{
                    iscelsius: isCelsius,
                    isKm: isKm,
                    isMili: isMili
                }} functions={{
                    setiscelsius: setisCelsius,
                    setiskm: setisKm,
                    setismili: setisMili,
                    switchUnitGroup: switchUnitGroup
                }} />
            </header>
            <h1 className="h1-index-pagetitle">How's the sky looking today?</h1>
            <SearchBlock />
        </div>
    </>)
}