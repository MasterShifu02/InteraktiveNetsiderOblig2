import { useState } from 'react'
import AddForm from './components/AddForm'
import ShoppingList from './components/ShoppingList'
import type {ShoppingItemData} from './components/ShoppingItem'
import './App.css'

const forhondsdefinerteProdukter: ShoppingItemData[] = [
  { id: 1, name: "Melk", antall: 3, bought: true },
  { id: 2, name: "Egg", antall: 4, bought: false },

  //ekstra for testing av UI
  { id: 3, name: "Biscuff-pålegg", antall: 10, bought: false },
]

export default function App() {
  const [items, setItems] = useState(forhondsdefinerteProdukter);

  const addItem = (name: string, antall: number) => {
    const newItem: ShoppingItemData = {
      id: Date.now(),
      name,
      antall,
      //ny vare alltid false om ikke ednret med "toggleForBought"
      bought: false,
    };

    // for å legge ny vare øverst
    setItems((prev) => [newItem, ...prev]);
  };

  // for å kunne endre om en vare er kjøpt eller ikke, bruker ID og går gjennom listen, hvis riktig endrer kopi sin boolean "bought"
  const toggleForBought = (id: number) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) 
          return item;
          return { ...item, bought: !item.bought };
      })
    );
  };

  // for å kunne endre antall av en vare, bruker ID og går gjennom listen, hvis riktig endrer kopi sin "antall"
  const bytteAntall = (id: number, antall: number) => {
    if (antall < 1) return;
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) 
        return item;
        return { ...item, antall };
      })
    );
  };

    // for å kunne fjerne item i liste, ikke nødvendig men nyttig hvis jeg får tid, 
    // loggik forståelse fra: https://ulearn.no/courses/webapp-2024-react-forms/05-fjerne-array-state
  const removeItem = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

//UI
  return (
    <main>

      <section className="card">
        
        <header className="title">
          <h1>Handleliste</h1>
        </header>

        <AddForm Added={addItem} />

        {/* "on" for konsistens */}
        <ShoppingList items={items} onToggler={toggleForBought} onBytteAntall={bytteAntall} onItemFjerner={removeItem} />

      </section>
      
    </main>
  );
}