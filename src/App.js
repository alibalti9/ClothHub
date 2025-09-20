import logo from './logo.svg';
import './App.css';
import Header from './Header.js/header';
import Box from './Box/box';
import Item from './Items/items';
import Footer from './Footer/footer';

function App() {
  return (
    <div className="App">
      <Header webName="Cloth Hub" />
      <Box/>
      <div style={{display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', marginTop: '24px'}}>
        <Item/>
        <Item/>
        <Item/>
        <Item/>
        <Item/>
        <Item/>
        <Item/>
        <Item/>
        <Item/>
        <Item/>
        <Item/>
      </div>
      {/* <Footer id="contact"/> */}
      <Footer/>
    </div>
  );
}

export default App;
