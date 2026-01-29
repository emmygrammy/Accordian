import logo from "./logo.svg";
import "./App.css";
import { useState } from "react";

const faqs = [
  {
    title: "Where are these chairs assembled?",
    text: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Accusantium, quaerat temporibus quas dolore provident nisi ut aliquid ratione beatae sequi aspernatur veniam repellendus.",
  },
  {
    title: "How long do I have to return my chair?",
    text: "Pariatur recusandae dignissimos fuga voluptas unde optio nesciunt commodi beatae, explicabo natus.",
  },
  {
    title: "Do you ship to countries outside the EU?",
    text: "Excepturi velit laborum, perspiciatis nemo perferendis reiciendis aliquam possimus dolor sed! Dolore laborum ducimus veritatis facere molestias!",
  },
];

function App() {
  return (
    <div>
      <div>
        <Accordian data={faqs} />
      </div>
    </div>
  );

  function Accordian({ data }) {
    return (
      <div className="accordion">
        {data.map((data, index) => (
          <AccordianItem key={index} number={index + 1} {...data} />
        ))}
      </div>
    );
  }

  function AccordianItem({ number, title, text }) {
    const [isOpen, setIsOpen] = useState(false);

    function handleClick() {
      setIsOpen((prevIsOpen) => !prevIsOpen);
    }
    return (
      <div className="item" onClick={handleClick}>
        <p className="number">{number <= 9 ? `0${number}` : number}</p>
        <p className="title">{title}</p>
        <p className="icon">{isOpen ? "-" : "+"}</p>
       
        {isOpen && <div className={isOpen ? "content-box open" : "content-box"}>{text}</div>}
       

      </div>
    );
  }
}

export default App;
