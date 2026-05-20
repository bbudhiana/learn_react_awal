import componentsImg from './assets/components.png';
//import { CORE_CONCEPTS } from './data.js';
//import CoreConcept from './ui/CoreConcept/CoreConcept.jsx';
//import CoreConcept from "./components/ui/CoreConcept";
import CoreConcepts from './components/ui/CoreConcepts';
import Header from './components/ui/Header';
//import TabButton from './components/ui/TabButton';
import { useState, Fragment } from 'react';
//import { EXAMPLES } from './data.js';
import Example from './components/ui/Example';

// CoreConcept saya ganti dengan Custom Component yang diimport dari CoreConcept.jsx, 
// dan saya juga menambahkan CoreConceptAlternative sebagai alternatif untuk menampilkan konsep inti React. 
// function CoreConcept(props) { 
//   return (
//     <li>

//       <img src={props.image} alt="{props.title}" />
//       <h3>{props.title}</h3>
//       <p>{props.description}</p>
//     </li>
//   );
// }

// function handleSelect(selectedButton) {
//   //console.log(`Tab ${selectedButton} clicked!`);
//   tabContent = selectedButton;
// }

// function CoreConceptAlternative({ image, title, description }) {
//   return (
//     <li>
//       <img src={image} alt="{title}" />
//       <h3>{title}</h3>
//       <p>{description}</p>
//     </li>
//   );
// }

function App() {

  return (
    //<div>
    <Fragment> 
      <Header />
      <main>
        <CoreConcepts />
        <Example />
      </main>
    </Fragment>
    //</div>
  );
}

export default App;
