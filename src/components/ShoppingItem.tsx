// Type for en vare i handlelista
export type ShoppingItemData = {
  id: number;
  name: string;
  antall: number;
  bought: boolean;
};

// koble ui til state, funksjoner som endrer state
type Props = {
  item: ShoppingItemData;
  onToggler: (id: number) => void;
  onBytteAntall: (id: number, antall: number) => void;
  onItemFjerner: (id: number) => void;
};

//gjøre exporterbar og definere komponenten med props som returnerer HTML 
export default function ShoppingItem({ item, onToggler, onBytteAntall, onItemFjerner }: Props) {
    return (
        <li className="list-items">

{/* checkboks for hver item i liste */}
            <label className="item-label">
                <input
                    type="checkbox"
                    checked={item.bought}
                    onChange={() => onToggler(item.id)}
                />
                <span>{item.name}</span>
            </label>

{/* for at antall skal kunne endres i UI */}
            <input
                className="item-antall"
                type="number"
                min={1}
                value={item.antall}
                onChange={(boom) => onBytteAntall(item.id, Number(boom.target.value))}
            />

{/* for å kunne fjerne bestemt item */}
            <button
                className="fjern-button"
                type="button"
                onClick={() => onItemFjerner(item.id)}>
                X
            </button>
        </li>
    );
}