import "./startMenu.css"
import Link from "next/link"

export default function StartMenu () {

    return (
        <div id="start__menu">
            
            <div id="menu__form">
                <h1>
                    Welcome to quiz!!!
                </h1>
                <p>
                    click the start button below
                </p>
                <Link href={`/ui/questions`}>
                    <button id="start__btn">
                        <span>Start quiz</span>
                    </button>
                </Link>
            </div>

        </div>
    )
    
}
