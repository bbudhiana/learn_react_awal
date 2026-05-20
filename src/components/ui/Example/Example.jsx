import { useState } from 'react';
import { EXAMPLES } from '../../../data.js';
import TabButton from '../../../components/ui/TabButton';
import Section from '../Section';
import Tabs from '../Tabs';

export default function Example() {
  //let tabContent = 'Please Click a button!';
 //const [tabContent, setTabContent] = useState('Please Click a button!');
 const [tabContent, setTabContent] = useState();

  function handleSelect(selectedButton) {
    console.log(`Tab ${selectedButton} clicked!`);
    //tabContent = selectedButton;
    setTabContent(selectedButton);
  }

  console.log('App component rendered!');

  let outputContent = <p>Please Select a topic</p>;

  if (tabContent) {
    outputContent = (
      <div id="tab-content">
        <h3>{EXAMPLES[tabContent]?.title}</h3>
        <p>{EXAMPLES[tabContent]?.description}</p>
        <pre>
          <code>
            {EXAMPLES[tabContent]?.code}
          </code>
        </pre>
      </div>
    );
  }

  return (
        //<section id="examples">
        <Section id="examples">
          <h2>Examples</h2>
          <Tabs 
            //buttonsContainer={"menu"}
            //karena diawali kapital maka  "menu" akan dianggap sebagai komponen, 
            //bukan string biasa, sehingga kita bisa langsung menggunakan menu tanpa tanda kutip
            //ButtonsContainer="menu" 
            //setelah dikasih default di Component Tabs.jsx, maka kita bisa langsung 
            // menggunakan menu tanpa harus mendefinisikan ButtonsContainer lagi, karena sudah ada defaultnya yaitu menu

            //jika isinya custom component, maka kita bisa langsung menggunakan JSX untuk mendefinisikan tombolnya :
            //ButtonsContainer={Section}
            buttons={
              <>
                <TabButton isSelected={tabContent==='components'}  onClick={()=>handleSelect('components')} label="Components">Components</TabButton>
                <TabButton isSelected={tabContent==='props'} onClick={()=>handleSelect('props')} label="Props">Props</TabButton>
                <TabButton isSelected={tabContent==='jsx'} onClick={()=>handleSelect('jsx')} label="JSX">JSX</TabButton>
                <TabButton isSelected={tabContent==='state'}   onClick={()=>handleSelect('state')} label="State">State</TabButton>
              </>
          }>
            {outputContent}
          </Tabs>
          {/* <menu>
            <TabButton isSelected={tabContent==='components'}  onClick={()=>handleSelect('components')} label="Components">Components</TabButton>
            <TabButton isSelected={tabContent==='props'} onClick={()=>handleSelect('props')} label="Props">Props</TabButton>
            <TabButton isSelected={tabContent==='jsx'} onClick={()=>handleSelect('jsx')} label="JSX">JSX</TabButton>
            <TabButton isSelected={tabContent==='state'}   onClick={()=>handleSelect('state')} label="State">State</TabButton> */}

            {/* <TabButton isSelected={tabContent==='components'}  onSelect={()=>handleSelect('components')} label="Components">Components</TabButton>
            <TabButton isSelected={tabContent==='props'} onSelect={()=>handleSelect('props')} label="Props">Props</TabButton>
            <TabButton isSelected={tabContent==='jsx'} onSelect={()=>handleSelect('jsx')} label="JSX">JSX</TabButton>
            <TabButton isSelected={tabContent==='state'}   onSelect={()=>handleSelect('state')} label="State">State</TabButton> */}

            {/* <TabButton onSelect={handleSelect} label="Components">Components</TabButton>
            <TabButton onSelect={handleSelect} label="Props">Props</TabButton>
            <TabButton onSelect={handleSelect} label="JSX">JSX</TabButton>
            <TabButton onSelect={handleSelect} label="State">State</TabButton> */}
          {/* </menu> */}
          {/* <p>{tabContent}</p> */}
          
          {/* {!tabContent ? <p>Please select a tab to view examples.</p> : 
          (
          <div id="tab-content">
            <h3>{EXAMPLES[tabContent]?.title}</h3>
            <p>{EXAMPLES[tabContent]?.description}</p>
            <pre>
              <code>
                {EXAMPLES[tabContent]?.code}
              </code>
            </pre>
          </div>
          )} */}
          {/* {outputContent} */}
        </Section>
        //</section>
  );
}

/*
export default function Input({richText, ...props}) {
  //if (richText) {
  //    return <textarea {...props}></textarea>
  //} else {
  //    return <input {...props} />
  //}
  return richText ? (<textarea {...props}></textarea>):(<input {...props}/>);
}
*/