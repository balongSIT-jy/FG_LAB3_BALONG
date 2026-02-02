import Header from './Header'
import Student from './Student'
import Footer from './Footer'
import Button from './Button'
import './App.css'

function App() {
  const handleSave = () => alert("Saved!")
  const handleCancel = () => alert("Cancelled!")
  return (
    <>
      <Header />
      <Student name = "Jyra Lhe B. Balong" course='BSIT-IDA4' />
      <Student name = "Ryza Francisco" course='BSIT-IDA2' />
      <Student name = "Jane Rose Romero" course='BSIT-IDA4' />
      <Student name = "Anjille Mae Uligan" course='NURSING-SAF' />
      <Student name = "Ivy Louise Ablao" course='NURSING-SAF' />
      <Button label="Save" onClick={handleSave} />
      <Button label='Cancel' onClick={handleCancel} />
      <Footer />
    </>
  )
}

export default App
