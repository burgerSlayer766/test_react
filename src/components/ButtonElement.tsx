import React from "react"

interface ButtonElementProps {
    text: string;
    onClick: () => void; 
}

const ButtonElement = (props: ButtonElementProps) => {
return (
<div>
<button onClick={props.onClick}> { }
    {props.text}
</button>
</div>
);
}

export default ButtonElement;