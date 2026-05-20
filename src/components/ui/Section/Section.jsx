// dengan ...props, kita bisa meneruskan semua properti yang diterima oleh komponen Section 
// ke elemen section di dalamnya.
//export default function Section({ title, id, children }) {
export default function Section({ title, children, ...props }) {
  return (
    // <section id={id}>
    <section {...props}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}