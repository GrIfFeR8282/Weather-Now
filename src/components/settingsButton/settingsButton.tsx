import "./settingsButton.css"

import settingsIcon from "../../assets/img/icon-units.svg"
import arrowIcon from "../../assets/img/icon-dropdown.svg"
import checkedIcon from "../../assets/img/icon-checkmark.svg"

import { type SetStateAction, type Dispatch, useState, useEffect } from "react"

type SettingsParameters = {
    iscelsius: boolean,
    isKm: boolean,
    isMili: boolean,
    ismetric: boolean
}

type SettingFunctions = {
    setiscelsius: Dispatch<SetStateAction<boolean>>
    setiskm: Dispatch<SetStateAction<boolean>>
    setismili: Dispatch<SetStateAction<boolean>>
    setismetric: Dispatch<SetStateAction<boolean>>
}

type settingsStructure = {
    parameters: SettingsParameters
    functions: SettingFunctions
}

type handleSettingsParameters = {
    setting: "iscelsius" | "iskm" | "ismili" | "all",
    status?: boolean
}

export const SettingsButton = ({
    parameters: { iscelsius, isKm, isMili, ismetric },
    functions: { setiscelsius, setiskm, setismili, setismetric } }
    : settingsStructure)
    : React.JSX.Element => {
    const [settingstab, setsettingstab] = useState<Boolean>(false)
    const [isupdatinsettings, setisupdatingsettings] = useState<Boolean>(false)
    const [isopenningtab, setisopenningtab] = useState<boolean>(false)
    useEffect(() => {
        if (isMili && iscelsius && isKm) setismetric(true)
        else if (!isMili && !iscelsius && !isKm) setismetric(false)
    }, [isMili, iscelsius, isKm])
    const handleSettings = ({ setting, status }: handleSettingsParameters): void => {
        const atualstatus = status !== undefined ? status : true
        if (!isupdatinsettings) {
            setisupdatingsettings(true)
            switch (setting) {
                case "iscelsius":
                    setiscelsius(atualstatus)
                    break;
                case "iskm":
                    setiskm(atualstatus)
                    break;
                case "ismili":
                    setismili(atualstatus);
                    break;
                case "all":
                    if (!ismetric) {
                        setiscelsius(true)
                        setiskm(true)
                        setismili(true)
                        setismetric(true)
                    }
                    else {
                        setiscelsius(false)
                        setiskm(false)
                        setismili(false)
                        setismetric(false)
                    }
                    break;
            }
            setTimeout(() => setisupdatingsettings(false), 1500);
        }
    }
    const handleOpenTab = (): void => {
        if (!isopenningtab) {
            setisopenningtab(true)
            setsettingstab(t => !t)
            setTimeout(() => {
                setisopenningtab(false)
            }, 1000);
        }
    }
    return (<>
        <div className="div-settingstab-fullcontext">
            <button onClick={() => handleOpenTab()} className="button-unitsettings button-default-style" type="button">
                <div className="div-unitsettings-background flex-row-style">
                    <img className={`img-unitsettings-settingsicon ${settingstab ? "rotate90-style" : ""}`} src={settingsIcon} alt="" />
                    <p className="p-unitsettings-title">Units</p>
                    <img src={arrowIcon} alt="" />
                </div>
            </button>
            <div className={`div-unitsettings-context ${settingstab ? "div-unitsettings-context-opened" : ""}`}>
                <button onClick={() => handleSettings({ setting: "all" })} className="button-unitsettings-switchmetric button-default-style" type="button">Switch to {!ismetric ? "Metric" : "Imperial"}</button>
                <div className="div-unitsettings-settingsection flex-column-style">
                    <h1 className="h1-settingsection-title">Temperature</h1>
                    <div className="div-settingsection-optionsblock flex-column-style">
                        <button onClick={() => handleSettings({ setting: "iscelsius", status: true })} className={`button-optionsblock-optionbutton-style button-default-style ${iscelsius ? "button-optionbutton-selected-style" : ""}`} type="button">
                            <div className={`div-optionbutton-background-style flex-row-style ${iscelsius ? "div-optionbutton-selected-style" : "div-optionbutton-notselected-style"}`}>
                                <p className="p-optionbutton-style no-margin-style">Celsius (°C)</p>
                                {iscelsius &&
                                    <img className="img-optionbutton-checked-style img-centered-style" src={checkedIcon} alt="V" />
                                }
                            </div>
                        </button>
                    </div>
                    <div className="div-settingsection-optionsblock flex-column-style">
                        <button onClick={() => handleSettings({ setting: "iscelsius", status: false })} className={`button-optionsblock-optionbutton-style button-default-style ${!iscelsius ? "button-optionbutton-selected-style" : ""}`} type="button">
                            <div className={`div-optionbutton-background-style flex-row-style ${!iscelsius ? "div-optionbutton-selected-style" : "div-optionbutton-notselected-style"}`}>
                                <p className="p-optionbutton-style no-margin-style">Fahrenheit(°F)</p>
                                {!iscelsius &&
                                    <img className="img-optionbutton-checked-style img-centered-style" src={checkedIcon} alt="V" />
                                }
                            </div>
                        </button>
                    </div>
                </div>
                <hr className="hr-unitsettings-style" />
                <div className="div-unitsettings-settingsection flex-column-style">
                    <h1 className="h1-settingsection-title">Wind Speed</h1>
                    <div className="div-settingsection-optionsblock flex-column-style">
                        <button onClick={() => handleSettings({ setting: "iskm", status: true })} className={`button-optionsblock-optionbutton-style button-default-style ${isKm ? "button-optionbutton-selected-style" : ""}`} type="button">
                            <div className={`div-optionbutton-background-style flex-row-style ${isKm ? "div-optionbutton-selected-style" : "div-optionbutton-notselected-style"}`}>
                                <p className="p-optionbutton-style no-margin-style">km/h</p>
                                {isKm &&
                                    <img className="img-optionbutton-checked-style img-centered-style" src={checkedIcon} alt="V" />
                                }
                            </div>
                        </button>
                    </div>
                    <div className="div-settingsection-optionsblock flex-column-style">
                        <button onClick={() => handleSettings({ setting: "iskm", status: false })} className={`button-optionsblock-optionbutton-style button-default-style ${!isKm ? "button-optionbutton-selected-style" : ""}`} type="button">
                            <div className={`div-optionbutton-background-style flex-row-style ${!isKm ? "div-optionbutton-selected-style" : "div-optionbutton-notselected-style"}`}>
                                <p className="p-optionbutton-style no-margin-style">mph</p>
                                {!isKm &&
                                    <img className="img-optionbutton-checked-style img-centered-style" src={checkedIcon} alt="V" />
                                }
                            </div>
                        </button>
                    </div>
                </div>
                <hr className="hr-unitsettings-style" />
                <div className="div-unitsettings-settingsection flex-column-style">
                    <h1 className="h1-settingsection-title">Precipitation</h1>
                    <div className="div-settingsection-optionsblock flex-column-style">
                        <button onClick={() => handleSettings({ setting: "ismili", status: true })} className={`button-optionsblock-optionbutton-style button-default-style ${isMili ? "button-optionbutton-selected-style" : ""}`} type="button">
                            <div className={`div-optionbutton-background-style flex-row-style ${isMili ? "div-optionbutton-selected-style" : "div-optionbutton-notselected-style"}`}>
                                <p className="p-optionbutton-style no-margin-style">Millimeters (mm)</p>
                                {isMili &&
                                    <img className="img-optionbutton-checked-style img-centered-style" src={checkedIcon} alt="V" />
                                }
                            </div>
                        </button>
                    </div>
                    <div className="div-settingsection-optionsblock flex-column-style">
                        <button onClick={() => handleSettings({ setting: "ismili", status: false })} className={`button-optionsblock-optionbutton-style button-default-style ${!isMili ? "button-optionbutton-selected-style" : ""}`} type="button">
                            <div className={`div-optionbutton-background-style flex-row-style ${!isMili ? "div-optionbutton-selected-style" : "div-optionbutton-notselected-style"}`}>
                                <p className="p-optionbutton-style no-margin-style">Inches (in)</p>
                                {!isMili &&
                                    <img className="img-optionbutton-checked-style img-centered-style" src={checkedIcon} alt="V" />
                                }
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </>)
}
