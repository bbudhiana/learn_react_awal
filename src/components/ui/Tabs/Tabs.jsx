function Tabs({children, buttons, ButtonsContainer = 'menu'}) {
//function Tabs({children, buttons, ButtonsContainer}) {
//function Tabs({children, buttons, buttonsContainer}) {

  //karena string, buttonsContainer maka perlu diterjemahkan menjadi komponen dengan huruf kapital di awalnya, 
  //jika tidak maka akan dianggap sebagai tag HTML biasa
  //const ButtonsContainer = buttonsContainer || 'menu'; 

  return (
    <>
        <ButtonsContainer>
            {buttons}
        </ButtonsContainer>
        {children}
    </>
  )
}

export default Tabs