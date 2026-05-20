//import './CoreConcept.css';
import { CORE_CONCEPTS } from '../../../data.js';
import CoreConcept from '../CoreConcept';
import Section from '../Section';


function CoreConceptAlternative({ image, title, description }) {
  return (
    <li>
      <img src={image} alt="{title}" />
      <h3>{title}</h3>
      <p>{description}</p>
    </li>
  );
}

export default function CoreConcepts() {
  return (
        // <section id="core-concepts">
        <Section title="Core Concepts" id="core-concepts">
          <ul>
            {/* using props */}
            {CORE_CONCEPTS.map((concept) => (
              <CoreConcept
                key={concept.title}
                image={concept.image}
                title={concept.title}
                description={concept.description}
              />
            ))}

            {/* using destructuring */}
            {/* key ditambahkan untuk memastikan setiap elemen memiliki ID unik dan tidak ada error */}
            {/* {CORE_CONCEPTS.map((concept) => (
              <CoreConceptAlternative key={concept.title} {...concept} />
            ))} */}

            {/* <CoreConceptAlternative {...CORE_CONCEPTS[0]} />
            <CoreConceptAlternative {...CORE_CONCEPTS[1]} />
            <CoreConceptAlternative {...CORE_CONCEPTS[2]} />
            <CoreConceptAlternative {...CORE_CONCEPTS[3]} /> */}
          </ul>
        </Section>
        //</section>}
  );
}
