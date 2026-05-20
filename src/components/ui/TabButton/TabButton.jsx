//function TabButton({ children, onSelect, isSelected }) {
function TabButton({ children, isSelected, ...props }) {
//function TabButton(props) {
//   return (
//     <li>
//       <button>{props.children}</button>
//     </li>
//    );

   function handleClick() {
     //onSelect(children);
     console.log(`Tab ${children} clicked!`);
   }

   return (
    <li>
      {/* <button onClick={handleClick}>{children}</button> */}
      {/* <button className={isSelected ? 'active' : ''} onClick={onSelect}> */}
      <button className={isSelected ? 'active' : ''} {...props} >
        {children}
      </button>
    </li>
   );
}

export default TabButton;