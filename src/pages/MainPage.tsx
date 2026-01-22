import { useState } from 'react';
import ButtonElement from "../components/ButtonElement";
import OutputElement from "../components/Output";
const MainPage = () => {
    const [outputValue, setOutputValue] = useState('');
    const rezultButtonClick = (value: string) => {
        if (outputValue == '') {
            setOutputValue(value);
        } else {
            setOutputValue(outputValue + value);
        }
    };
    return (
        <div>
            <ButtonElement text="1" onClick={() => rezultButtonClick('1')} />
            <ButtonElement text="2" onClick={() => rezultButtonClick('2')} />
            <ButtonElement text="3" onClick={() => rezultButtonClick('3')} />
            <ButtonElement text="4" onClick={() => rezultButtonClick('4')} />
            <ButtonElement text="5" onClick={() => rezultButtonClick('5')} />
            <ButtonElement text="6" onClick={() => rezultButtonClick('6')} />
            <ButtonElement text="7" onClick={() => rezultButtonClick('7')} />
            <ButtonElement text="8" onClick={() => rezultButtonClick('8')} />
            <ButtonElement text="9" onClick={() => rezultButtonClick('9')} />
            <OutputElement value={outputValue} />
        </div>
    );
}
export default MainPage;