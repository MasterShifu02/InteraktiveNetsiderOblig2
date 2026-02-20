import { useState } from "react";

//props type og lokal state i Addform for lagring av input og deretter validere og sending til Added.
type Props = {
    Added: (name: string, antall: number) => void;
};

export default function AddForm({ Added }: Props) {
    const [name, setName] = useState("");
    const [antall, setAntall] = useState("");
    const [error, setError] = useState("");

    //etter litt research så er React sin "FormEvent" bedre å bruke, men jeg fikk problemer så ble "any" 
    // https://ulearn.no/courses/webapp-2024-react-forms/03-form-handling.
    const handleSubmit = (boom: any) => {

        //unngå at siden refresher
        boom.preventDefault();

        //validering av input
        if (name === "") {
            setError("mangler navn");
            return;
        }

        if (antall === "") {
            setError("mangler antall");
            return;
        }

        if (Number(antall) < 1) {
            setError("antall må være MINST 1");
            return;
        }

        Added(name, Number(antall));
        setName("");
        setAntall("");
        setError("");
    };

//for at knappen skal fungere, kobler vi handleSubmit til <form>
    return (
        <form className="add-form" onSubmit={handleSubmit}>

        {/*for at label skal være koblet til input, og value og onChange for at input skal kunne endres i UI (+handler funskjoner)*/}
            <label htmlFor="product-name">Produkt</label>

        {/*produkt input felt */}
            <input
                id="product-name" 
                type="text"
                value={name}
                onChange={(boom) => setName(boom.target.value)}
            />

        {/*antall input felt */}
            <label htmlFor="product-antall">Antall</label>
            <input
                id="product-antall"
                type="number"
                min={1}
                value={antall}
                onChange={(boom) => setAntall(boom.target.value)}
            />

            {/* selve knappen med feilmelding, koble til handleSubmit */}
            <button type="submit">Legg til vare</button>
            {error ? <p className="error">{error}</p> : null}

        </form>

    );
}




