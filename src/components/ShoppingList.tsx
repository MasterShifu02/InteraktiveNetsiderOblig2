import ShoppingItem, {type ShoppingItemData} from "./ShoppingItem";

//en ShoppingItem per vare, alle samlet i en <ul>
type Props = {
    items: ShoppingItemData[];

    onToggler: (id: number) => void;
    onBytteAntall: (id: number, quantity: number) => void;
    onItemFjerner: (id: number) => void;
};

//gjøre exporterbar og definere komponenten med props
export default function ShoppingList({ items, onToggler, onBytteAntall, onItemFjerner }: Props) {
    return (
        <ul className="selve-handleliste">
            {items.map(item => (
                <ShoppingItem
                    key={item.id}
                    item={item}
                    onToggler={onToggler}
                    onBytteAntall={onBytteAntall}
                    onItemFjerner={onItemFjerner}
                />
            ))}
        </ul>
    );
}

//
