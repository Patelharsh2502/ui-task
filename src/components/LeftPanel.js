import imgpath from '../assets/logo.png'
function LeftPanel() {
  return (
    <div className="left">
    <div className="logo"><img src={imgpath}/></div>
      <p className="tagline">
      Say hello to global <br/>
      food and beverage <br/>
      producers and <br/>
      suppliers, all in one <br/>
      place
    </p>
    </div>
  );
}

export default LeftPanel;