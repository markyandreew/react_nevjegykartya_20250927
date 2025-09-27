import {Container} from "./Container";
import { NameCardList, users } from './NameCardList';

function App() {
  return (
    <>
    
      <NameCardList array={users}/>
    </>
  );
}

export default App;
