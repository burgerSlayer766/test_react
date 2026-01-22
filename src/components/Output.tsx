import React from "react"

interface OutputProps {
    value: string;
}

const OutputElement = (props: OutputProps) => {
    return (
        <div>
            <output>{props.value}</output>
        </div>
    );
}

export default OutputElement;