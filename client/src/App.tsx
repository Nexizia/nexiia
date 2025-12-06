import Header from './components/layout/Header';
import Navigation from './components/layout/Navigation';
import TabContainer from './components/layout/TabContainer';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Navigation />
      <TabContainer />
    </div>
  );
}

export default App;
