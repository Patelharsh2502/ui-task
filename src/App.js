import logo from './logo.svg';
import LeftPanel from './components/LeftPanel';
import RightPanel from './components/RightPanel';
import './task.css';
function App() {
  return (
    <>
    <div className="container">
    <LeftPanel/>
    <RightPanel/>
    </div>
    </>
  );
}

export default App;