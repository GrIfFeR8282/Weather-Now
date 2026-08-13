import "./settingsButton.css"

import settingsIcon from "../../assets/img/icon-units.svg"
import arrowIcon from "../../assets/img/icon-dropdown.svg"
import checkedIcon from "../../assets/img/icon-checkmark.svg"

import { type SetStateAction, type Dispatch, useState } from "react"

type SettingsParameters = {
    iscelsius: boolean,
    isKm: boolean,
    isMili: boolean
}

type SettingFunctions = {
    setiscelsius: Dispatch<SetStateAction<boolean>>
    setiskm: Dispatch<SetStateAction<boolean>>
    setismili: Dispatch<SetStateAction<boolean>>
    switchUnitGroup: () => void
}

type settingsStructure = {
    parameters: SettingsParameters
    functions: SettingFunctions
}

export const SettingsButton = ({
    parameters: { iscelsius, isKm, isMili },
    functions: { setiscelsius, setiskm, setismili, switchUnitGroup } }
    : settingsStructure)
    : React.JSX.Element => {
    const [settingstab, setsettingstab] = useState<Boolean>(false)
    return (<>
        <div className="div-settingstab-fullcontext">
            <button onClick={() => setsettingstab(t => !t)} className="button-unitsettings button-default-style" type="button">
                <div className="div-unitsettings-background flex-row-style">
                    <img src={settingsIcon} alt="" />
                    <p className="p-unitsettings-title">Units</p>
                    <img src={arrowIcon} alt="" />
                </div>
            </button>
            {settingstab &&
                <div className="div-unitsettings-context flex-column-style">
                    <button className="button-unitsettings-switchmetric button-default-style" type="button">Switch to Imperial</button>
                    <div className="div-unitsettings-settingsection flex-column-style">
                        <h1 className="h1-settingsection-title">Temperature</h1>
                        <div className="div-settingsection-optionsblock flex-column-style">
                            <button onClick={() => setiscelsius(true)} className="button-optionsblock-optionbutton-style button-default-style" type="button">
                                <div className="div-optionbutton-background-style flex-row-style">
                                    <p className="p-optionbutton-style">Celsius (°C)</p>
                                    <img src={checkedIcon} alt="V" />
                                </div>
                            </button>
                        </div>
                        <div className="div-settingsection-optionsblock flex-column-style">
                            <button onClick={() => setiscelsius(false)} className="button-optionsblock-optionbutton-style button-default-style" type="button">
                                <div className="div-optionbutton-background-style flex-row-style">
                                    <p className="p-optionbutton-style">Fahrenheit(°F)</p>
                                    <img src={checkedIcon} alt="V" />
                                </div>
                            </button>
                        </div>
                    </div>
                    <hr className="hr-unitsettings-style" />
                    <div className="div-unitsettings-settingsection flex-column-style">
                        <h1 className="h1-settingsection-title">Wind Speed</h1>
                        <div className="div-settingsection-optionsblock flex-column-style">
                            <button onClick={() => setiskm(true)} className="button-optionsblock-optionbutton-style button-default-style" type="button">
                                <div className="div-optionbutton-background-style flex-row-style">
                                    <p className="p-optionbutton-style">km/h</p>
                                    <img src={checkedIcon} alt="V" />
                                </div>
                            </button>
                        </div>
                        <div className="div-settingsection-optionsblock flex-column-style">
                            <button onClick={() => setiskm(false)} className="button-optionsblock-optionbutton-style button-default-style" type="button">
                                <div className="div-optionbutton-background-style flex-row-style">
                                    <p className="p-optionbutton-style">mph</p>
                                    <img src={checkedIcon} alt="V" />
                                </div>
                            </button>
                        </div>
                    </div>
                    <hr className="hr-unitsettings-style" />
                    <div className="div-unitsettings-settingsection flex-column-style">
                        <h1 className="h1-settingsection-title">Precipitation</h1>
                        <div className="div-settingsection-optionsblock flex-column-style">
                            <button onClick={() => setismili(true)} className="button-optionsblock-optionbutton-style button-default-style" type="button">
                                <div className="div-optionbutton-background-style flex-row-style">
                                    <p className="p-optionbutton-style">Millimeters (mm)</p>
                                    <img src={checkedIcon} alt="V" />
                                </div>
                            </button>
                        </div>
                        <div className="div-settingsection-optionsblock flex-column-style">
                            <button onClick={() => setismili(false)} className="button-optionsblock-optionbutton-style button-default-style" type="button">
                                <div className="div-optionbutton-background-style flex-row-style">
                                    <p className="p-optionbutton-style">Inches (in)</p>
                                    <img src={checkedIcon} alt="V" />
                                </div>
                            </button>
                        </div>
                    </div>
                </div>
            }
        </div>
    </>)
}